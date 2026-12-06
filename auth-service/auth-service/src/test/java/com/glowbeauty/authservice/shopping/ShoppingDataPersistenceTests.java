package com.glowbeauty.authservice.shopping;

import static com.glowbeauty.authservice.shopping.ShoppingDtos.*;
import static org.junit.jupiter.api.Assertions.assertEquals;

import com.glowbeauty.authservice.user.User;
import com.glowbeauty.authservice.user.UserRepository;
import java.util.List;
import java.util.UUID;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

@SpringBootTest
@Transactional
class ShoppingDataPersistenceTests {
    @Autowired
    private ShoppingDataService shoppingData;

    @Autowired
    private UserRepository users;

    @Test
    void cartAndWishlistAreStoredSeparatelyForEachUser() {
        String suffix = UUID.randomUUID().toString();
        User firstUser = users.save(new User("First User", "first-" + suffix + "@example.test",
                null, "encoded-password"));
        User secondUser = users.save(new User("Second User", "second-" + suffix + "@example.test",
                null, "encoded-password"));

        shoppingData.replace(firstUser, new ShoppingDataRequest(
                List.of(new CartItemRequest("prod-1", 2)), List.of("prod-2")));
        shoppingData.replace(secondUser, new ShoppingDataRequest(
                List.of(new CartItemRequest("prod-3", 1)), List.of("prod-4")));
        shoppingData.replace(firstUser, new ShoppingDataRequest(
                List.of(new CartItemRequest("prod-1", 3)), List.of("prod-2")));

        assertEquals(List.of(new CartItemResponse("prod-1", 3)), shoppingData.get(firstUser).cartItems());
        assertEquals(List.of("prod-2"), shoppingData.get(firstUser).wishlistProductIds());
        assertEquals(List.of(new CartItemResponse("prod-3", 1)), shoppingData.get(secondUser).cartItems());
        assertEquals(List.of("prod-4"), shoppingData.get(secondUser).wishlistProductIds());
    }
}
