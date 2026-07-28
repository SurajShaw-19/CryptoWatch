package com.cryptowatch.controller;

import com.cryptowatch.dto.AuthResponse;
import com.cryptowatch.dto.LoginRequest;
import com.cryptowatch.dto.RegisterRequest;
import com.cryptowatch.dto.ResetPasswordRequest;
import com.cryptowatch.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;


@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public AuthResponse register(@Valid @RequestBody RegisterRequest request) {
        return authService.register(request);
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest request) {
        return authService.login(request);
    }

    @PostMapping("/reset-password")
    public String resetPassword(@RequestBody ResetPasswordRequest request) {

        return authService.resetPassword(
                request.getEmail(),
                request.getNewPassword()
        );
    }
}