package com.glowbeauty.authservice.user;

import java.security.SecureRandom;
import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.util.Locale;
import java.util.Optional;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;
import org.springframework.web.server.ResponseStatusException;

@Service
public class EmailCodeService {
    private static final int MAX_ATTEMPTS = 5;
    private static final int MAX_REQUESTS_PER_HOUR = 5;
    private static final Duration RESEND_COOLDOWN = Duration.ofSeconds(60);
    private static final Duration REQUEST_WINDOW = Duration.ofHours(1);
    private static final SecureRandom RANDOM = new SecureRandom();

    private final EmailCodeChallengeRepository challenges;
    private final UserRepository users;
    private final PasswordEncoder passwordEncoder;
    private final EmailCodeSender sender;
    private final Clock clock;

    public EmailCodeService(EmailCodeChallengeRepository challenges,
                            UserRepository users,
                            PasswordEncoder passwordEncoder,
                            EmailCodeSender sender,
                            Clock clock) {
        this.challenges = challenges;
        this.users = users;
        this.passwordEncoder = passwordEncoder;
        this.sender = sender;
        this.clock = clock;
    }

    @Transactional
    public void sendRegistrationCode(User user) {
        issue(user, EmailCodePurpose.REGISTRATION);
    }

    @Transactional
    public void resendRegistrationCode(String email) {
        users.findByEmailIgnoreCase(email.trim())
                .filter(user -> !user.isEnabled())
                .ifPresent(user -> issue(user, EmailCodePurpose.REGISTRATION));
    }

    @Transactional
    public void sendLoginCode(User user) {
        issue(user, EmailCodePurpose.LOGIN);
    }

    @Transactional
    public void requestPasswordReset(String email) {
        sender.ensureConfigured();
        users.findByEmailIgnoreCase(email.trim())
                .ifPresent(user -> issue(user, EmailCodePurpose.PASSWORD_RESET));
    }

    @Transactional
    public VerificationResult verifyLoginCode(String email, String code) {
        Optional<User> user = users.findByEmailIgnoreCase(email.trim());
        return user.map(value -> verify(value, EmailCodePurpose.LOGIN, code))
                .orElse(VerificationResult.INVALID);
    }

    @Transactional
    public VerificationResult verifyRegistrationCode(String email, String code) {
        Optional<User> user = users.findByEmailIgnoreCase(email.trim());
        if (user.isEmpty() || user.get().isEnabled()) return VerificationResult.INVALID;
        VerificationResult result = verify(user.get(), EmailCodePurpose.REGISTRATION, code);
        if (result == VerificationResult.VERIFIED) {
            user.get().markEmailVerified();
            users.save(user.get());
        }
        return result;
    }

    @Transactional
    public VerificationResult resetPassword(String email, String code, String newPassword) {
        Optional<User> user = users.findByEmailIgnoreCase(email.trim());
        if (user.isEmpty()) return VerificationResult.INVALID;

        User account = user.get();
        VerificationResult result = verify(account, EmailCodePurpose.PASSWORD_RESET, code);
        if (result == VerificationResult.VERIFIED) {
            account.updatePasswordHash(passwordEncoder.encode(newPassword));
            users.save(account);
        }
        return result;
    }

    private void issue(User user, EmailCodePurpose purpose) {
        Instant now = clock.instant();
        EmailCodeChallenge challenge = challenges.findForUpdate(user.getId(), purpose).orElse(null);
        String code = String.format(Locale.ROOT, "%06d", RANDOM.nextInt(1_000_000));

        if (challenge == null) {
            challenge = new EmailCodeChallenge(user, purpose, passwordEncoder.encode(code), now);
        } else {
            if (now.isBefore(challenge.getLastSentAt().plus(RESEND_COOLDOWN))) {
                throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS,
                        "Please wait before requesting another code.");
            }
            if (!now.isBefore(challenge.getRequestWindowStartedAt().plus(REQUEST_WINDOW))) {
                challenge.startRequestWindow(now);
            } else if (challenge.getRequestCount() >= MAX_REQUESTS_PER_HOUR) {
                throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS,
                        "Too many code requests. Try again later.");
            }
            challenge.issue(passwordEncoder.encode(code), now);
        }

        challenges.save(challenge);
        sendAfterCommit(user.getEmail(), code, purpose);
    }

    private void sendAfterCommit(String email, String code, EmailCodePurpose purpose) {
        if (!TransactionSynchronizationManager.isSynchronizationActive()) {
            sender.send(email, code, purpose);
            return;
        }

        TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
            @Override
            public void afterCommit() {
                sender.send(email, code, purpose);
            }
        });
    }

    private VerificationResult verify(User user, EmailCodePurpose purpose, String code) {
        EmailCodeChallenge challenge = challenges.findForUpdate(user.getId(), purpose).orElse(null);
        if (challenge == null || challenge.isConsumed()) return VerificationResult.INVALID;

        Instant now = clock.instant();
        if (!now.isBefore(challenge.getExpiresAt())) {
            challenge.consume();
            challenges.save(challenge);
            return VerificationResult.EXPIRED;
        }
        if (challenge.getAttemptCount() >= MAX_ATTEMPTS) {
            challenge.consume();
            challenges.save(challenge);
            return VerificationResult.LOCKED;
        }
        if (!passwordEncoder.matches(code, challenge.getCodeHash())) {
            challenge.recordFailedAttempt(MAX_ATTEMPTS);
            challenges.save(challenge);
            return challenge.getAttemptCount() >= MAX_ATTEMPTS
                    ? VerificationResult.LOCKED
                    : VerificationResult.INVALID;
        }

        challenge.consume();
        challenges.save(challenge);
        return VerificationResult.VERIFIED;
    }

    public enum VerificationResult {
        VERIFIED,
        INVALID,
        EXPIRED,
        LOCKED
    }
}
