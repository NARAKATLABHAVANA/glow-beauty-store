package com.glowbeauty.authservice.payment;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import java.util.List;

public final class PaymentDtos {
    private PaymentDtos() {}

    public record CartItemRequest(
            @NotBlank @Size(max = 60) String productId,
            @Min(1) @Max(100) int quantity) {}

    public record CreateOrderRequest(
            @NotEmpty @Size(max = 80) List<@Valid CartItemRequest> items,
            @NotBlank @Size(max = 100) String customerName,
            @NotBlank @Pattern(regexp = "[0-9+() -]{7,20}") String phone,
            @NotBlank @Size(max = 500) String address) {}

    public record VerifyPaymentRequest(
            @NotNull @Positive Long orderId,
            @NotBlank @Size(max = 40) String razorpayOrderId,
            @NotBlank @Size(max = 40) String razorpayPaymentId,
            @NotBlank @Pattern(regexp = "[a-fA-F0-9]{64}") String razorpaySignature) {}

    public record CreateOrderResponse(
            Long orderId,
            String razorpayOrderId,
            long amount,
            String currency,
            String keyId,
            String receipt) {}

    public record CreateCodOrderResponse(
            Long orderId,
            String receipt,
            long amount,
            String currency,
            String status) {}

    public record VerifyPaymentResponse(
            Long orderId,
            String status,
            long amountPaise,
            String currency) {}

    public record OrderLine(
            String productId,
            long unitPriceRupees,
            int quantity,
            long lineAmountPaise) {}
}
