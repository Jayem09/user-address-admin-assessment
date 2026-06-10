package com.assessment.users;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

import java.util.List;

public record UserProfile(
        Long id,
        @Email @NotBlank String email,
        @NotBlank String firstName,
        @NotBlank String lastName,
        @Valid List<Address> addresses
) {
    public UserProfile withProfile(UserProfileUpdate update) {
        return new UserProfile(id, update.email(), update.firstName(), update.lastName(), addresses);
    }

    public UserProfile withAddresses(List<Address> nextAddresses) {
        return new UserProfile(id, email, firstName, lastName, List.copyOf(nextAddresses));
    }
}
