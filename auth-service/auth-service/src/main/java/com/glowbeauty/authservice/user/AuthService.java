package com.glowbeauty.authservice.user;

import java.util.Locale;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AuthService {
    private final UserRepository users;
    private final PasswordEncoder passwordEncoder;
    private final EmailCodeService emailCodes;

    public AuthService(UserRepository users, PasswordEncoder passwordEncoder, EmailCodeService emailCodes) {
        this.users = users;
        this.passwordEncoder = passwordEncoder;
        this.emailCodes = emailCodes;
    }

    @Transactional
    public User register(String fullName, String email, String phone, String rawPassword) {
        String normalizedEmail = email.trim().toLowerCase(Locale.ROOT);
        if (users.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "An account with this email already exists.");
        }

        String normalizedPhone = phone == null || phone.isBlank() ? null : phone.trim();
        String normalizedName = fullName.trim();
        // Store only a one-way BCrypt hash, never the original password.
        User pendingUser = users.save(new User(normalizedName, normalizedEmail, normalizedPhone,
                passwordEncoder.encode(rawPassword), false));
        emailCodes.sendRegistrationCode(pendingUser);
        return pendingUser;
    }
}
