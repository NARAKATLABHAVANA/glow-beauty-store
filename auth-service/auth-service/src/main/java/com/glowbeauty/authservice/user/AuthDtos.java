package com.glowbeauty.authservice.user;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public final class AuthDtos {
    private AuthDtos() {}

    public record RegisterRequest(
            @NotBlank @Size(max = 100) String fullName,
            @NotBlank @Email @Size(max = 254) String email,
            @Size(max = 20) String phone,
            @NotBlank @Size(min = 8, max = 72) String password) {}

    public record LoginRequest(
            @NotBlank @Email @Size(max = 254) String email,
            @NotBlank @Size(max = 72) String password) {}

    public record LoginVerifyRequest(
            @NotBlank @Email @Size(max = 254) String email,
            @NotBlank @Size(max = 72) String password,
            @NotBlank @Pattern(regexp = "[0-9]{6}") String code) {}

    public record RegisterVerifyRequest(
            @NotBlank @Email @Size(max = 254) String email,
            @NotBlank @Size(max = 72) String password,
            @NotBlank @Pattern(regexp = "[0-9]{6}") String code) {}

    public record ForgotPasswordRequest(
            @NotBlank @Email @Size(max = 254) String email) {}

    public record PasswordResetRequest(
            @NotBlank @Email @Size(max = 254) String email,
            @NotBlank @Pattern(regexp = "[0-9]{6}") String code,
            @NotBlank @Size(min = 8, max = 72) String newPassword) {}

    public record CodeResponse(String message) {}

    public record AuthResponse(Long id, String fullName, String email, String message) {}

    public record MeResponse(Long id, String fullName, String email) {}
}
