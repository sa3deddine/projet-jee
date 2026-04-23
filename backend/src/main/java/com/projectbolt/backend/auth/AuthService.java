package com.projectbolt.backend.auth;

import com.projectbolt.backend.security.JwtService;
import com.projectbolt.backend.user.User;
import com.projectbolt.backend.user.UserRepository;
import com.projectbolt.backend.user.UserRole;
import com.projectbolt.backend.user.UserStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.Instant;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public AuthResponse register(RegisterRequest request) {
        userRepository.findByEmailIgnoreCase(request.email()).ifPresent(existing -> {
            throw new IllegalArgumentException("Cet email existe deja");
        });

        Instant now = Instant.now();
        User user = User.builder()
                .nom(request.nom())
                .prenom(request.prenom())
                .email(request.email().toLowerCase())
                .telephone(request.telephone())
                .role(request.role() == null ? UserRole.JOUEUR : request.role())
                .statut(UserStatus.ACTIF)
                .passwordHash(passwordEncoder.encode(request.password()))
                .dateCreation(now)
                .createdAt(now)
                .updatedAt(now)
                .build();

        User saved = userRepository.save(user);
        String token = jwtService.generateToken(saved.getId(), saved.getEmail(), saved.getRole().name());
        return new AuthResponse(token, saved);
    }

    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmailIgnoreCase(request.email().toLowerCase())
                .orElseThrow(() -> new IllegalArgumentException("Email ou mot de passe incorrect"));

        if (!passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            throw new IllegalArgumentException("Email ou mot de passe incorrect");
        }

        String token = jwtService.generateToken(user.getId(), user.getEmail(), user.getRole().name());
        return new AuthResponse(token, user);
    }
}
