package com.glowbeauty.authservice.shopping;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserCartItemRepository extends JpaRepository<UserCartItem, Long> {
    List<UserCartItem> findAllByUser_IdOrderByProductId(Long userId);
    void deleteAllByUser_Id(Long userId);
}
