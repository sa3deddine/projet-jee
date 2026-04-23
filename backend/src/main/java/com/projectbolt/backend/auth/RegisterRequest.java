package com.projectbolt.backend.auth;

import com.projectbolt.backend.user.UserRole;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record RegisterRequest(
        @NotBlank String nom,
        @NotBlank String prenom,
        @Email @NotBlank String email,
        String telephone,
        UserRole role,
        @NotBlank @Size(min = 6) String password
) {
}
