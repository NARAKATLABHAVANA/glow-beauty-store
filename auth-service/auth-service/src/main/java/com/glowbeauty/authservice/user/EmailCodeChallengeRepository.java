package com.glowbeauty.authservice.user;

import jakarta.persistence.LockModeType;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface EmailCodeChallengeRepository extends JpaRepository<EmailCodeChallenge, Long> {
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("""
            select challenge from EmailCodeChallenge challenge
            where challenge.user.id = :userId and challenge.purpose = :purpose
            """)
    Optional<EmailCodeChallenge> findForUpdate(
            @Param("userId") Long userId,
            @Param("purpose") EmailCodePurpose purpose);
}
