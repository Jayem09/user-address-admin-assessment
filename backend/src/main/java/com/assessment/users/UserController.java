package com.assessment.users;

import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(originPatterns = {"http://localhost:*", "http://127.0.0.1:*"})
public class UserController {
    private final UserRepository repository;

    public UserController(UserRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<UserProfile> listUsers() {
        return repository.findAll();
    }

    @GetMapping("/{userId}")
    public ResponseEntity<UserProfile> getUser(@PathVariable Long userId) {
        return repository.findById(userId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{userId}")
    public ResponseEntity<UserProfile> updateProfile(
            @PathVariable Long userId,
            @Valid @RequestBody UserProfileUpdate update
    ) {
        return repository.updateProfile(userId, update)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/{userId}/addresses")
    public ResponseEntity<UserProfile> addAddress(
            @PathVariable Long userId,
            @Valid @RequestBody Address address
    ) {
        return repository.addAddress(userId, address)
                .map(updated -> ResponseEntity.created(URI.create("/api/users/" + userId)).body(updated))
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{userId}/addresses/{addressId}")
    public ResponseEntity<UserProfile> updateAddress(
            @PathVariable Long userId,
            @PathVariable Long addressId,
            @Valid @RequestBody Address address
    ) {
        return repository.updateAddress(userId, addressId, address)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{userId}/addresses/{addressId}")
    public ResponseEntity<UserProfile> deleteAddress(
            @PathVariable Long userId,
            @PathVariable Long addressId
    ) {
        return repository.deleteAddress(userId, addressId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
