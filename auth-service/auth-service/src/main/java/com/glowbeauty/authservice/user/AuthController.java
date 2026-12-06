package com.glowbeauty.authservice.user;

import static com.glowbeauty.authservice.user.AuthDtos.*;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.security.web.csrf.CsrfTokenRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AuthService authService;
    private final EmailCodeService emailCodes;
    private final AuthenticationManager authenticationManager;
    private final SecurityContextRepository securityContextRepository;
    private final CsrfTokenRepository csrfTokenRepository;

    public AuthController(AuthService authService,
                          EmailCodeService emailCodes,
                          AuthenticationManager authenticationManager,
                          SecurityContextRepository securityContextRepository,
                          CsrfTokenRepository csrfTokenRepository) {
        this.authService = authService;
        this.emailCodes = emailCodes;
        this.authenticationManager = authenticationManager;
        this.securityContextRepository = securityContextRepository;
        this.csrfTokenRepository = csrfTokenRepository;
    }

    @PostMapping("/register")
    public ResponseEntity<CodeResponse> register(@Valid @RequestBody RegisterRequest request) {
        authService.register(request.fullName(), request.email(), request.phone(), request.password());
        return ResponseEntity.accepted().body(new CodeResponse("A verification code has been sent to your email."));
    }

    @PostMapping("/register/verify")
    public AuthResponse verifyRegistration(@Valid @RequestBody RegisterVerifyRequest request,
                                           HttpServletRequest httpRequest,
                                           HttpServletResponse httpResponse) {
        requireValidCode(emailCodes.verifyRegistrationCode(request.email(), request.code()));
        Authentication authentication = authenticate(request.email(), request.password());
        saveLogin(authentication, httpRequest, httpResponse);
        User user = (User) authentication.getPrincipal();
        return new AuthResponse(user.getId(), user.getFullName(), user.getEmail(), "Email verified. You are signed in.");
    }

    @PostMapping("/register/resend")
    public CodeResponse resendRegistrationCode(@Valid @RequestBody ForgotPasswordRequest request) {
        emailCodes.resendRegistrationCode(request.email());
        return new CodeResponse("If the account is awaiting verification, a new code has been sent.");
    }

    @PostMapping("/login")
    public CodeResponse login(@Valid @RequestBody LoginRequest request) {
        Authentication authentication = authenticate(request.email(), request.password());
        User user = (User) authentication.getPrincipal();
        emailCodes.sendLoginCode(user);
        return new CodeResponse("A sign-in code has been sent to your email.");
    }

    @PostMapping("/login/verify")
    public AuthResponse verifyLogin(@Valid @RequestBody LoginVerifyRequest request,
                                    HttpServletRequest httpRequest,
                                    HttpServletResponse httpResponse) {
        EmailCodeService.VerificationResult result =
                emailCodes.verifyLoginCode(request.email(), request.code());
        requireValidCode(result);

        Authentication authentication = authenticate(request.email(), request.password());
        saveLogin(authentication, httpRequest, httpResponse);
        User user = (User) authentication.getPrincipal();
        return new AuthResponse(user.getId(), user.getFullName(), user.getEmail(), "Signed in.");
    }

    @PostMapping("/forgot-password")
    public CodeResponse forgotPassword(@Valid @RequestBody ForgotPasswordRequest request) {
        emailCodes.requestPasswordReset(request.email());
        return new CodeResponse("If that account exists, a reset code has been sent to its email.");
    }

    @PostMapping("/reset-password")
    public CodeResponse resetPassword(@Valid @RequestBody PasswordResetRequest request) {
        EmailCodeService.VerificationResult result = emailCodes.resetPassword(
                request.email(), request.code(), request.newPassword());
        requireValidCode(result);
        return new CodeResponse("Password reset. You can now sign in.");
    }

    @GetMapping("/me")
    public MeResponse me(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        return new MeResponse(user.getId(), user.getFullName(), user.getEmail());
    }

    @PostMapping("/logout")
    public Map<String, String> logout(HttpServletRequest request, HttpServletResponse response) {
        SecurityContext emptyContext = SecurityContextHolder.createEmptyContext();
        SecurityContextHolder.setContext(emptyContext);
        securityContextRepository.saveContext(emptyContext, request, response);
        HttpSession session = request.getSession(false);
        if (session != null) session.invalidate();
        return Map.of("message", "Signed out.");
    }

    private Authentication authenticate(String email, String password) {
        return authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(email.trim(), password));
    }

    private void requireValidCode(EmailCodeService.VerificationResult result) {
        if (result == EmailCodeService.VerificationResult.VERIFIED) return;
        if (result == EmailCodeService.VerificationResult.LOCKED) {
            throw new ResponseStatusException(
                    HttpStatus.TOO_MANY_REQUESTS, "Too many incorrect codes. Request a new code later.");
        }
        throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST, "The code is incorrect or has expired.");
    }

    private void saveLogin(Authentication authentication,
                           HttpServletRequest request,
                           HttpServletResponse response) {
        csrfTokenRepository.saveToken(null, request, response);
        if (request.getSession(false) != null) {
            request.changeSessionId();
        }
        SecurityContext context = SecurityContextHolder.createEmptyContext();
        context.setAuthentication(authentication);
        SecurityContextHolder.setContext(context);
        securityContextRepository.saveContext(context, request, response);
    }
}
