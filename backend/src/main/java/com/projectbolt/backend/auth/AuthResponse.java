package com.projectbolt.backend.auth;

import com.projectbolt.backend.user.User;

public record AuthResponse(
        String token,
        User user
) {
}
