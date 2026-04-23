package com.projectbolt.backend.user;

import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
public class UserService {
    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public List<User> findAll() {
        return userRepository.findAll();
    }

    public User findById(String id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Utilisateur introuvable"));
    }

    public User create(User user) {
        userRepository.findByEmailIgnoreCase(user.getEmail()).ifPresent(existing -> {
            throw new IllegalArgumentException("Cet email existe deja");
        });
        user.setEmail(user.getEmail().toLowerCase());
        Instant now = Instant.now();
        user.setDateCreation(now);
        user.setCreatedAt(now);
        user.setUpdatedAt(now);
        return userRepository.save(user);
    }

    public User update(String id, User payload) {
        User existing = findById(id);
        existing.setNom(payload.getNom());
        existing.setPrenom(payload.getPrenom());
        existing.setEmail(payload.getEmail().toLowerCase());
        existing.setTelephone(payload.getTelephone());
        existing.setAvatar(payload.getAvatar());
        existing.setRole(payload.getRole());
        existing.setStatut(payload.getStatut());
        existing.setUpdatedAt(Instant.now());
        return userRepository.save(existing);
    }

    public void delete(String id) {
        if (!userRepository.existsById(id)) {
            throw new IllegalArgumentException("Utilisateur introuvable");
        }
        userRepository.deleteById(id);
    }
}
