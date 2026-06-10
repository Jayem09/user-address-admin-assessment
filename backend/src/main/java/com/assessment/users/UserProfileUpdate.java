package com.assessment.users;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record UserProfileUpdate(
        @Email @NotBlank String email,
        @NotBlank String firstName,
        @NotBlank String lastName
) {
}
