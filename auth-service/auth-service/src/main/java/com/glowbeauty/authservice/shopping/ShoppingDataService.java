package com.glowbeauty.authservice.shopping;

import static com.glowbeauty.authservice.shopping.ShoppingDtos.*;

import com.glowbeauty.authservice.user.User;
import java.util.HashSet;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class ShoppingDataService {
    private final UserCartItemRepository cartItems;
    private final UserWishlistItemRepository wishlistItems;

    public ShoppingDataService(UserCartItemRepository cartItems,
                               UserWishlistItemRepository wishlistItems) {
        this.cartItems = cartItems;
        this.wishlistItems = wishlistItems;
    }

    @Transactional(readOnly = true)
    public ShoppingDataResponse get(User user) {
        List<CartItemResponse> cart = cartItems.findAllByUser_IdOrderByProductId(user.getId())
                .stream()
                .map(item -> new CartItemResponse(item.getProductId(), item.getQuantity()))
                .toList();
        List<String> wishlist = wishlistItems.findAllByUser_IdOrderByProductId(user.getId())
                .stream()
                .map(UserWishlistItem::getProductId)
                .toList();
        return new ShoppingDataResponse(cart, wishlist);
    }

    @Transactional
    public ShoppingDataResponse replace(User user, ShoppingDataRequest request) {
        ensureUnique(request.cartItems().stream().map(CartItemRequest::productId).toList());
        ensureUnique(request.wishlistProductIds());

        cartItems.deleteAllByUser_Id(user.getId());
        wishlistItems.deleteAllByUser_Id(user.getId());
        cartItems.flush();
        wishlistItems.flush();
        cartItems.saveAll(request.cartItems().stream()
                .map(item -> new UserCartItem(user, item.productId(), item.quantity()))
                .toList());
        wishlistItems.saveAll(request.wishlistProductIds().stream()
                .map(productId -> new UserWishlistItem(user, productId))
                .toList());
        return get(user);
    }

    private void ensureUnique(List<String> productIds) {
        if (new HashSet<>(productIds).size() != productIds.size()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "A product may appear only once in each shopping list.");
        }
    }
}
