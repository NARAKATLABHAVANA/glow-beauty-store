package com.glowbeauty.authservice.user;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import java.time.Instant;

@Entity
@Table(name = "email_code_challenges",
        uniqueConstraints = @UniqueConstraint(columnNames = {"user_id", "purpose"}))
public class EmailCodeChallenge {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private EmailCodePurpose purpose;

    @Column(name = "code_hash", nullable = false, length = 100)
    private String codeHash;

    @Column(name = "expires_at", nullable = false)
    private Instant expiresAt;

    @Column(name = "last_sent_at", nullable = false)
    private Instant lastSentAt;

    @Column(name = "request_window_started_at", nullable = false)
    private Instant requestWindowStartedAt;

    @Column(name = "request_count", nullable = false)
    private int requestCount;

    @Column(name = "attempt_count", nullable = false)
    private int attemptCount;

    @Column(nullable = false)
    private boolean consumed;

    protected EmailCodeChallenge() {}

    public EmailCodeChallenge(User user, EmailCodePurpose purpose, String codeHash, Instant now) {
        this.user = user;
        this.purpose = purpose;
        this.codeHash = codeHash;
        this.lastSentAt = now;
        this.requestWindowStartedAt = now;
        this.requestCount = 1;
        this.expiresAt = now.plusSeconds(600);
    }

    public void startRequestWindow(Instant now) {
        requestWindowStartedAt = now;
        requestCount = 0;
    }

    public void issue(String nextCodeHash, Instant now) {
        codeHash = nextCodeHash;
        lastSentAt = now;
        expiresAt = now.plusSeconds(600);
        requestCount++;
        attemptCount = 0;
        consumed = false;
    }

    public void recordFailedAttempt(int maximumAttempts) {
        attemptCount++;
        if (attemptCount >= maximumAttempts) consumed = true;
    }

    public void consume() { consumed = true; }
    public String getCodeHash() { return codeHash; }
    public EmailCodePurpose getPurpose() { return purpose; }
    public Instant getExpiresAt() { return expiresAt; }
    public Instant getLastSentAt() { return lastSentAt; }
    public Instant getRequestWindowStartedAt() { return requestWindowStartedAt; }
    public int getRequestCount() { return requestCount; }
    public int getAttemptCount() { return attemptCount; }
    public boolean isConsumed() { return consumed; }
}
