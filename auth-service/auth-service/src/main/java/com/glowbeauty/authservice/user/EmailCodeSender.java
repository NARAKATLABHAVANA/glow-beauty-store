package com.glowbeauty.authservice.user;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;

@Component
public class EmailCodeSender {
    private final JavaMailSender mailSender;
    private final String host;
    private final String username;
    private final String password;
    private final String from;

    public EmailCodeSender(
            JavaMailSender mailSender,
            @Value("${spring.mail.host:}") String host,
            @Value("${spring.mail.username:}") String username,
            @Value("${spring.mail.password:}") String password,
            @Value("${app.mail.from:}") String from) {
        this.mailSender = mailSender;
        this.host = host;
        this.username = username;
        this.password = password;
        this.from = from;
    }

    public void send(String recipient, String code, EmailCodePurpose purpose) {
        ensureConfigured();

        String subject = purpose == EmailCodePurpose.LOGIN
                ? "Your Glow Beauty sign-in code"
                : "Your Glow Beauty password reset code";
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(from);
        message.setTo(recipient);
        message.setSubject(subject);
        message.setText("Your verification code is " + code
                + ". It expires in 10 minutes and can be used once. Do not share this code.");

        try {
            mailSender.send(message);
        } catch (MailException exception) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,
                    "Email could not be sent. Check the MAIL_* settings and try again.");
        }
    }

    public void ensureConfigured() {
        if (host.isBlank() || username.isBlank() || password.isBlank() || from.isBlank()) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,
                    "Email is not configured. Set MAIL_HOST, MAIL_PORT, MAIL_USERNAME, MAIL_PASSWORD, and MAIL_FROM.");
        }
    }
}
