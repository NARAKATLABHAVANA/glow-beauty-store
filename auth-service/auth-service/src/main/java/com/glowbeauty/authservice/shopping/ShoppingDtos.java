package com.glowbeauty.authservice.shopping;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.util.List;

public final class ShoppingDtos {
    private ShoppingDtos() {}

    public record CartItemRequest(
            @NotBlank @Size(max = 60) @Pattern(regexp = "prod-[A-Za-z0-9_-]{1,55}") String productId,
            @Min(1) @Max(100) int quantity) {}

    public record ShoppingDataRequest(
            @NotNull @Size(max = 200) List<@Valid CartItemRequest> cartItems,
            @NotNull @Size(max = 200) List<@NotBlank @Size(max = 60)
                    @Pattern(regexp = "prod-[A-Za-z0-9_-]{1,55}") String> wishlistProductIds) {}

    public record CartItemResponse(String productId, int quantity) {}

    public record ShoppingDataResponse(
            List<CartItemResponse> cartItems,
            List<String> wishlistProductIds) {}
}
