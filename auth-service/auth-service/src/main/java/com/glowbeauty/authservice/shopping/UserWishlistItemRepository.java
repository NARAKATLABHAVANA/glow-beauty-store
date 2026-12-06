package com.glowbeauty.authservice.shopping;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserWishlistItemRepository extends JpaRepository<UserWishlistItem, Long> {
    List<UserWishlistItem> findAllByUser_IdOrderByProductId(Long userId);
    void deleteAllByUser_Id(Long userId);
}
