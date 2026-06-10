package com.assessment.users;

import jakarta.validation.constraints.NotBlank;

public record Address(
        Long id,
        @NotBlank String line1,
        String line2,
        @NotBlank String city,
        @NotBlank String state,
        @NotBlank String postalCode,
        @NotBlank String country
) {
    public Address withId(Long nextId) {
        return new Address(nextId, line1, line2, city, state, postalCode, country);
    }
}
