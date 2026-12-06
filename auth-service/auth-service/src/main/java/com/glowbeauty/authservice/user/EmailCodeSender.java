package com.glowbeauty.authservice.user;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.List;
import java.util.Map;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;

@Component
public class EmailCodeSender {
    private static final URI RESEND_EMAILS_URI = URI.create("https://api.resend.com/emails");
    private static final HttpClient HTTP_CLIENT = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(10))
            .build();

    private final JavaMailSender mailSender;
    private final ObjectMapper objectMapper;
    private final String host;
    private final String username;
    private final String password;
    private final String from;
    private final String resendApiKey;

    public EmailCodeSender(
            JavaMailSender mailSender,
            ObjectMapper objectMapper,
            @Value("${spring.mail.host:}") String host,
            @Value("${spring.mail.username:}") String username,
            @Value("${spring.mail.password:}") String password,
            @Value("${app.mail.from:}") String from,
            @Value("${RESEND_API_KEY:}") String resendApiKey) {
        this.mailSender = mailSender;
        this.objectMapper = objectMapper;
        this.host = host;
        this.username = username;
        this.password = password;
        this.from = from;
        this.resendApiKey = resendApiKey;
    }

    public void send(String recipient, String code, EmailCodePurpose purpose) {
        ensureConfigured();

        String subject = switch (purpose) {
            case REGISTRATION -> "Verify your Glow Beauty email";
            case LOGIN -> "Your Glow Beauty sign-in code";
            case PASSWORD_RESET -> "Your Glow Beauty password reset code";
        };
        String body = "Your verification code is " + code
                + ". It expires in 10 minutes and can be used once. Do not share this code.";

        if (!resendApiKey.isBlank()) {
            sendWithResend(recipient, subject, body);
            return;
        }

        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(from);
        message.setTo(recipient);
        message.setSubject(subject);
        message.setText(body);

        try {
            mailSender.send(message);
        } catch (MailException exception) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,
                    "Email could not be sent. Check the MAIL_* settings and try again.");
        }
    }

    public void ensureConfigured() {
        if (from.isBlank() || (resendApiKey.isBlank()
                && (host.isBlank() || username.isBlank() || password.isBlank()))) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,
                    "Email is not configured. Set RESEND_API_KEY and MAIL_FROM, or complete the MAIL_* SMTP settings.");
        }
    }

    private void sendWithResend(String recipient, String subject, String body) {
        String payload;
        try {
            payload = objectMapper.writeValueAsString(Map.of(
                    "from", from,
                    "to", List.of(recipient),
                    "subject", subject,
                    "text", body));
        } catch (JacksonException exception) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,
                    "Email could not be prepared. Please try again.");
        }

        HttpRequest request = HttpRequest.newBuilder(RESEND_EMAILS_URI)
                .timeout(Duration.ofSeconds(20))
                .header("Authorization", "Bearer " + resendApiKey)
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(payload, StandardCharsets.UTF_8))
                .build();
        try {
            HttpResponse<Void> response = HTTP_CLIENT.send(request, HttpResponse.BodyHandlers.discarding());
            if (response.statusCode() < 200 || response.statusCode() >= 300) {
                throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,
                        "Email provider rejected the message. Check the email provider settings.");
            }
        } catch (IOException exception) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,
                    "Email provider could not be reached. Please try again.");
        } catch (InterruptedException exception) {
            Thread.currentThread().interrupt();
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,
                    "Email sending was interrupted. Please try again.");
        }
    }
}
