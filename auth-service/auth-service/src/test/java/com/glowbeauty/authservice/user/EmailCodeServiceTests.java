package com.glowbeauty.authservice.user;

import static com.glowbeauty.authservice.user.EmailCodeService.VerificationResult.*;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.doAnswer;
import static org.mockito.Mockito.doReturn;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.spy;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.mockito.Mockito.times;

import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.time.ZoneId;
import java.time.ZoneOffset;
import java.util.EnumMap;
import java.util.Map;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.server.ResponseStatusException;

class EmailCodeServiceTests {
    private static final Instant NOW = Instant.parse("2026-12-05T00:00:00Z");

    private final EmailCodeChallengeRepository challenges =
            org.mockito.Mockito.mock(EmailCodeChallengeRepository.class);
    private final UserRepository users = org.mockito.Mockito.mock(UserRepository.class);
    private final PasswordEncoder passwordEncoder = org.mockito.Mockito.mock(PasswordEncoder.class);
    private final EmailCodeSender sender = org.mockito.Mockito.mock(EmailCodeSender.class);
    private final Map<EmailCodePurpose, EmailCodeChallenge> storedChallenges =
            new EnumMap<>(EmailCodePurpose.class);
    private final User user = spy(new User("Test User", "person@example.test", null, "old-password-hash"));
    private String deliveredCode;
    private MutableClock clock;
    private EmailCodeService service;

    @BeforeEach
    void setUp() {
        doReturn(7L).when(user).getId();
        clock = new MutableClock(NOW);
        service = new EmailCodeService(
                challenges, users, passwordEncoder, sender, clock);
        when(users.findByEmailIgnoreCase(anyString())).thenReturn(Optional.of(user));
        when(challenges.findForUpdate(any(), any())).thenAnswer(invocation ->
                Optional.ofNullable(storedChallenges.get(invocation.getArgument(1))));
        when(challenges.save(any(EmailCodeChallenge.class))).thenAnswer(invocation -> {
            EmailCodeChallenge challenge = invocation.getArgument(0);
            storedChallenges.put(challenge.getPurpose(), challenge);
            return challenge;
        });
        when(passwordEncoder.encode(anyString())).thenAnswer(invocation ->
                "encoded:" + invocation.getArgument(0));
        when(passwordEncoder.matches(anyString(), anyString())).thenAnswer(invocation ->
                ("encoded:" + invocation.getArgument(0)).equals(invocation.getArgument(1)));
        doAnswer(invocation -> {
            deliveredCode = invocation.getArgument(1);
            return null;
        }).when(sender).send(anyString(), anyString(), any());
    }

    @Test
    void resendLimitResetsAfterTheHourlyWindow() {
        service.sendLoginCode(user);
        for (int request = 1; request < 5; request++) {
            clock.advance(Duration.ofSeconds(61));
            service.sendLoginCode(user);
        }

        clock.advance(Duration.ofSeconds(61));
        ResponseStatusException rateLimitError = assertThrows(ResponseStatusException.class,
                () -> service.sendLoginCode(user));
        assertEquals(HttpStatus.TOO_MANY_REQUESTS, rateLimitError.getStatusCode());

        clock.advance(Duration.ofHours(1));
        service.sendLoginCode(user);
        verify(sender, times(6)).send(anyString(), anyString(), any());
    }

    @Test
    void loginCodeIsHashedAndCanBeUsedOnlyOnce() {
        service.sendLoginCode(user);
        EmailCodeChallenge challenge = storedChallenges.get(EmailCodePurpose.LOGIN);

        assertTrue(deliveredCode.matches("[0-9]{6}"));
        assertNotEquals(deliveredCode, challenge.getCodeHash());
        assertEquals(NOW.plusSeconds(600), challenge.getExpiresAt());
        assertEquals(VERIFIED, service.verifyLoginCode(user.getEmail(), deliveredCode));
        assertEquals(INVALID, service.verifyLoginCode(user.getEmail(), deliveredCode));
    }

    @Test
    void incorrectCodesAreLockedAfterFiveAttempts() {
        service.sendLoginCode(user);
        String wrongCode = deliveredCode.equals("000000") ? "000001" : "000000";

        for (int attempt = 1; attempt < 5; attempt++) {
            assertEquals(INVALID, service.verifyLoginCode(user.getEmail(), wrongCode));
        }
        assertEquals(LOCKED, service.verifyLoginCode(user.getEmail(), wrongCode));
        assertEquals(INVALID, service.verifyLoginCode(user.getEmail(), deliveredCode));
    }

    @Test
    void resendIsThrottledAndExpiredCodesCannotBeUsed() {
        service.sendLoginCode(user);
        ResponseStatusException resendError = assertThrows(ResponseStatusException.class,
                () -> service.sendLoginCode(user));
        assertEquals(HttpStatus.TOO_MANY_REQUESTS, resendError.getStatusCode());

        EmailCodeChallenge expired = new EmailCodeChallenge(
                user, EmailCodePurpose.PASSWORD_RESET, "encoded:123456", NOW.minusSeconds(601));
        storedChallenges.put(EmailCodePurpose.PASSWORD_RESET, expired);
        assertEquals(EXPIRED, service.resetPassword(user.getEmail(), "123456", "new-password"));
        assertEquals("old-password-hash", user.getPassword());
        verify(sender, never()).send(anyString(), anyString(), org.mockito.ArgumentMatchers.eq(
                EmailCodePurpose.PASSWORD_RESET));
    }

    @Test
    void passwordChangesOnlyAfterValidResetCode() {
        service.requestPasswordReset(user.getEmail());

        assertEquals(VERIFIED, service.resetPassword(user.getEmail(), deliveredCode, "new-password"));
        assertEquals("encoded:new-password", user.getPassword());
        assertEquals(INVALID, service.resetPassword(user.getEmail(), deliveredCode, "another-password"));
    }

    private static final class MutableClock extends Clock {
        private Instant current;

        private MutableClock(Instant current) {
            this.current = current;
        }

        void advance(Duration duration) {
            current = current.plus(duration);
        }

        @Override
        public ZoneId getZone() {
            return ZoneOffset.UTC;
        }

        @Override
        public Clock withZone(ZoneId zone) {
            return this;
        }

        @Override
        public Instant instant() {
            return current;
        }
    }
}
