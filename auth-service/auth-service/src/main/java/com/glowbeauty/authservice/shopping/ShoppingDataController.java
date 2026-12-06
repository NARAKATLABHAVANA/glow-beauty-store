package com.glowbeauty.authservice.shopping;

import static com.glowbeauty.authservice.shopping.ShoppingDtos.*;

import com.glowbeauty.authservice.user.User;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/account/shopping-data")
public class ShoppingDataController {
    private final ShoppingDataService shoppingData;

    public ShoppingDataController(ShoppingDataService shoppingData) {
        this.shoppingData = shoppingData;
    }

    @GetMapping
    public ShoppingDataResponse get(@AuthenticationPrincipal User user) {
        return shoppingData.get(user);
    }

    @PutMapping
    public ShoppingDataResponse replace(@AuthenticationPrincipal User user,
                                        @Valid @RequestBody ShoppingDataRequest request) {
        return shoppingData.replace(user, request);
    }
}
