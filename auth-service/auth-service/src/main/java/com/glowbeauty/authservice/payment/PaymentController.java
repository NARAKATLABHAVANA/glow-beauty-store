package com.glowbeauty.authservice.payment;

import static com.glowbeauty.authservice.payment.PaymentDtos.*;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {
    private final PaymentService payments;

    public PaymentController(PaymentService payments) {
        this.payments = payments;
    }

    @PostMapping("/create-order")
    public CreateOrderResponse createOrder(@Valid @RequestBody CreateOrderRequest request) {
        return payments.createOrder(request);
    }

    @PostMapping("/cod")
    public CreateCodOrderResponse createCodOrder(@Valid @RequestBody CreateOrderRequest request) {
        return payments.createCodOrder(request);
    }

    @PostMapping("/verify")
    public ResponseEntity<VerifyPaymentResponse> verifyPayment(
            @Valid @RequestBody VerifyPaymentRequest request) {
        VerifyPaymentResponse response = payments.verifyPayment(request);
        HttpStatus status = "PAID".equals(response.status())
                ? HttpStatus.OK
                : HttpStatus.ACCEPTED;
        return ResponseEntity.status(status).body(response);
    }
}
