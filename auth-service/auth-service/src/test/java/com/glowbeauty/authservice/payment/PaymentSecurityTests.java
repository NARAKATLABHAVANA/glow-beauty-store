package com.glowbeauty.authservice.payment;

import static com.glowbeauty.authservice.payment.PaymentDtos.*;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.time.Instant;
import java.nio.charset.StandardCharsets;
import java.util.HexFormat;
import java.util.List;
import java.util.Optional;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import org.junit.jupiter.api.Test;
import tools.jackson.databind.ObjectMapper;

class PaymentSecurityTests {
    @Test
    void catalogProvidesServerOwnedPricesAndRejectsUnknownProducts() {
        assertEquals(1850L, TrustedProductPrices.priceFor("prod-1"));
        assertThrows(IllegalArgumentException.class,
                () -> TrustedProductPrices.priceFor("prod-999"));
    }

    @Test
    void verifiesOnlyTheCorrectRazorpaySignature() throws Exception {
        String secret = "test-secret";
        String message = "order_test123|pay_test456";
        Mac mac = Mac.getInstance("HmacSHA256");
        mac.init(new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256"));
        String signature = HexFormat.of().formatHex(mac.doFinal(message.getBytes(StandardCharsets.UTF_8)));

        assertTrue(RazorpaySignatureVerifier.isValid(
                "order_test123", "pay_test456", signature, secret));
        assertFalse(RazorpaySignatureVerifier.isValid(
                "order_test123", "pay_test456", signature, "wrong-secret"));
    }

    @Test
    void cashOnDeliveryCreatesAnUnpaidOrderWithoutRazorpayCredentials() {
        PaymentOrderRepository orders = mock(PaymentOrderRepository.class);
        when(orders.save(any(PaymentOrder.class))).thenAnswer(invocation -> invocation.getArgument(0));
        PaymentService service = new PaymentService(orders, new ObjectMapper(), "", "");
        CreateOrderRequest request = new CreateOrderRequest(
                List.of(new CartItemRequest("prod-1", 2)),
                "Demo Customer",
                "1234567890",
                "Demo address");

        CreateCodOrderResponse response = service.createCodOrder(request);

        assertEquals(370000L, response.amount());
        assertEquals("COD_PENDING", response.status());
        org.mockito.ArgumentCaptor<PaymentOrder> orderCaptor =
                org.mockito.ArgumentCaptor.forClass(PaymentOrder.class);
        verify(orders).save(orderCaptor.capture());
        assertEquals("COD_PENDING", orderCaptor.getValue().getStatus());
    }

    @Test
    void razorpayVerificationCannotMarkCashOnDeliveryOrderPaid() {
        PaymentOrderRepository orders = mock(PaymentOrderRepository.class);
        PaymentOrder order = new PaymentOrder("GB-demo", 185000L, "INR", "COD_PENDING",
                "[]", "Demo Customer", "1234567890", "Demo address", Instant.now());
        when(orders.findByIdForUpdate(1L)).thenReturn(Optional.of(order));
        PaymentService service = new PaymentService(orders, new ObjectMapper(), "rzp_test_demo", "secret");

        ResponseStatusException error = assertThrows(ResponseStatusException.class,
                () -> service.verifyPayment(new VerifyPaymentRequest(
                        1L, "order_demo", "pay_demo", "0".repeat(64))));

        assertEquals(HttpStatus.CONFLICT, error.getStatusCode());
        assertEquals("COD_PENDING", order.getStatus());
        verify(orders, never()).save(any(PaymentOrder.class));
    }
}
