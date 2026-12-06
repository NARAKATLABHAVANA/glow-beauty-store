package com.glowbeauty.authservice.payment;

import static com.glowbeauty.authservice.payment.PaymentDtos.*;

import tools.jackson.core.JacksonException;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;
import java.io.IOException;
import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Base64;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class PaymentService {
    private static final String CURRENCY = "INR";
    private static final String RAZORPAY_API = "https://api.razorpay.com/v1";
    private static final HttpClient HTTP_CLIENT = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(10))
            .build();

    private final PaymentOrderRepository orders;
    private final ObjectMapper objectMapper;
    private final String keyId;
    private final String keySecret;

    public PaymentService(PaymentOrderRepository orders,
                          ObjectMapper objectMapper,
                          @Value("${razorpay.key-id:}") String keyId,
                          @Value("${razorpay.key-secret:}") String keySecret) {
        this.orders = orders;
        this.objectMapper = objectMapper;
        this.keyId = keyId;
        this.keySecret = keySecret;
    }

    public CreateOrderResponse createOrder(CreateOrderRequest request) {
        requireTestCredentials();
        CalculatedCart cart = calculateCart(request.items());
        long amountPaise = cart.amountPaise();

        String receipt = "GB-" + UUID.randomUUID().toString().replace("-", "");
        String itemsJson = serializeLines(cart.lines());
        PaymentOrder order = new PaymentOrder(
                receipt,
                amountPaise,
                CURRENCY,
                "PENDING",
                itemsJson,
                request.customerName().trim(),
                request.phone().trim(),
                request.address().trim(),
                Instant.now());
        orders.save(order);

        JsonNode gatewayOrder;
        try {
            gatewayOrder = createRazorpayOrder(receipt, amountPaise);
        } catch (PaymentGatewayException exception) {
            order.setStatus("CREATE_FAILED");
            orders.save(order);
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY,
                    "Razorpay could not create a test order. Check the test keys and try again.");
        }

        String razorpayOrderId = textValue(gatewayOrder, "id");
        long gatewayAmount = longValue(gatewayOrder, "amount");
        String gatewayCurrency = textValue(gatewayOrder, "currency");
        if (razorpayOrderId == null || !razorpayOrderId.startsWith("order_")
                || gatewayAmount != amountPaise || !CURRENCY.equals(gatewayCurrency)) {
            order.setStatus("CREATE_FAILED");
            orders.save(order);
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY,
                    "Razorpay returned an unexpected test order.");
        }

        order.setRazorpayOrderId(razorpayOrderId);
        orders.save(order);
        return new CreateOrderResponse(order.getId(), razorpayOrderId, amountPaise,
                CURRENCY, keyId, receipt);
    }

    public CreateCodOrderResponse createCodOrder(CreateOrderRequest request) {
        CalculatedCart cart = calculateCart(request.items());
        String receipt = "GB-" + UUID.randomUUID().toString().replace("-", "");
        PaymentOrder order = new PaymentOrder(
                receipt,
                cart.amountPaise(),
                CURRENCY,
                "COD_PENDING",
                serializeLines(cart.lines()),
                request.customerName().trim(),
                request.phone().trim(),
                request.address().trim(),
                Instant.now());
        orders.save(order);
        return new CreateCodOrderResponse(order.getId(), receipt, cart.amountPaise(),
                CURRENCY, "COD_PENDING");
    }

    @Transactional
    public VerifyPaymentResponse verifyPayment(VerifyPaymentRequest request) {
        TestCredentials credentials = requireTestCredentials();
        PaymentOrder order = orders.findByIdForUpdate(request.orderId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Order not found."));

        if ("COD_PENDING".equals(order.getStatus())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Cash on Delivery orders cannot be marked paid through Razorpay verification.");
        }
        if ("PAID".equals(order.getStatus())) {
            if (request.razorpayOrderId().equals(order.getRazorpayOrderId())
                    && request.razorpayPaymentId().equals(order.getRazorpayPaymentId())) {
                return verificationResponse(order);
            }
            throw new ResponseStatusException(HttpStatus.CONFLICT, "This order has already been paid.");
        }

        if (!"PENDING".equals(order.getStatus()) && !"AUTHORIZED".equals(order.getStatus())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "This order is not awaiting payment.");
        }
        if (!request.razorpayOrderId().equals(order.getRazorpayOrderId())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "The Razorpay order does not match.");
        }
        if (!RazorpaySignatureVerifier.isValid(request.razorpayOrderId(),
                request.razorpayPaymentId(), request.razorpaySignature(), credentials.keySecret())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Payment signature verification failed.");
        }

        JsonNode payment = fetchRazorpayPayment(request.razorpayPaymentId(), credentials);
        if (!request.razorpayOrderId().equals(textValue(payment, "order_id"))
                || longValue(payment, "amount") != order.getAmountPaise()
                || !order.getCurrency().equals(textValue(payment, "currency"))) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Razorpay payment details do not match this order.");
        }

        String providerStatus = textValue(payment, "status");
        order.setRazorpayPaymentId(request.razorpayPaymentId());
        if ("captured".equals(providerStatus)) {
            order.setStatus("PAID");
        } else if ("authorized".equals(providerStatus)) {
            order.setStatus("AUTHORIZED");
        } else {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Razorpay has not captured this test payment.");
        }
        orders.save(order);
        return verificationResponse(order);
    }

    private CalculatedCart calculateCart(List<CartItemRequest> items) {
        if (items == null || items.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Your cart is empty.");
        }

        List<OrderLine> lines = new ArrayList<>();
        Set<String> productIds = new HashSet<>();
        long amountPaise = 0;
        try {
            for (CartItemRequest item : items) {
                if (!productIds.add(item.productId())) {
                    throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                            "A product may appear only once in the cart.");
                }
                long priceRupees = TrustedProductPrices.priceFor(item.productId());
                long lineAmount = Math.multiplyExact(Math.multiplyExact(priceRupees, item.quantity()), 100L);
                amountPaise = Math.addExact(amountPaise, lineAmount);
                lines.add(new OrderLine(item.productId(), priceRupees, item.quantity(), lineAmount));
            }
        } catch (IllegalArgumentException exception) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "The cart contains an unknown product.");
        } catch (ArithmeticException exception) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "The cart amount is too large.");
        }
        return new CalculatedCart(lines, amountPaise);
    }

    private JsonNode createRazorpayOrder(String receipt, long amountPaise) {
        return razorpayRequest("POST", "/orders",
                Map.of("amount", amountPaise, "currency", CURRENCY, "receipt", receipt),
                requireTestCredentials());
    }

    private JsonNode fetchRazorpayPayment(String paymentId, TestCredentials credentials) {
        if (!paymentId.matches("pay_[A-Za-z0-9]+")) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid Razorpay payment ID.");
        }
        String encodedId = URLEncoder.encode(paymentId, StandardCharsets.UTF_8);
        try {
            return razorpayRequest("GET", "/payments/" + encodedId, null, credentials);
        } catch (PaymentGatewayException exception) {
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY,
                    "Could not confirm the Razorpay test payment.");
        }
    }

    private JsonNode razorpayRequest(String method, String path, Map<String, Object> body,
                                     TestCredentials credentials) {
        HttpRequest.Builder requestBuilder = HttpRequest.newBuilder(URI.create(RAZORPAY_API + path))
                .timeout(Duration.ofSeconds(20))
                .header("Authorization", "Basic " + Base64.getEncoder().encodeToString(
                        (credentials.keyId() + ":" + credentials.keySecret())
                                .getBytes(StandardCharsets.UTF_8)))
                .header("Accept", "application/json");

        if ("POST".equals(method)) {
            try {
                requestBuilder.header("Content-Type", "application/json")
                        .POST(HttpRequest.BodyPublishers.ofString(objectMapper.writeValueAsString(body)));
            } catch (JacksonException exception) {
                throw new PaymentGatewayException();
            }
        } else {
            requestBuilder.GET();
        }

        try {
            HttpResponse<String> response = HTTP_CLIENT.send(requestBuilder.build(),
                    HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() < 200 || response.statusCode() >= 300) {
                throw new PaymentGatewayException();
            }
            JsonNode parsed;
            try {
                parsed = objectMapper.readTree(response.body());
            } catch (JacksonException exception) {
                throw new PaymentGatewayException();
            }
            if (parsed == null || parsed.isNull()) throw new PaymentGatewayException();
            return parsed;
        } catch (IOException exception) {
            throw new PaymentGatewayException();
        } catch (InterruptedException exception) {
            Thread.currentThread().interrupt();
            throw new PaymentGatewayException();
        }
    }

    private String serializeLines(List<OrderLine> lines) {
        try {
            return objectMapper.writeValueAsString(lines);
        } catch (JacksonException exception) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR,
                    "Could not save the order items.");
        }
    }

    private TestCredentials requireTestCredentials() {
        if (keyId == null || !keyId.startsWith("rzp_test_")
                || keySecret == null || keySecret.isBlank()) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,
                    "Razorpay TEST keys are not configured on the backend.");
        }
        return new TestCredentials(keyId, keySecret);
    }

    private static String textValue(JsonNode node, String field) {
        JsonNode value = node.get(field);
        return value != null && value.isTextual() ? value.textValue() : null;
    }

    private static long longValue(JsonNode node, String field) {
        JsonNode value = node.get(field);
        return value != null && value.canConvertToLong() ? value.longValue() : -1;
    }

    private static VerifyPaymentResponse verificationResponse(PaymentOrder order) {
        return new VerifyPaymentResponse(order.getId(), order.getStatus(),
                order.getAmountPaise(), order.getCurrency());
    }

    private record TestCredentials(String keyId, String keySecret) {}
    private record CalculatedCart(List<OrderLine> lines, long amountPaise) {}

    private static final class PaymentGatewayException extends RuntimeException {
        private static final long serialVersionUID = 1L;
    }
}
