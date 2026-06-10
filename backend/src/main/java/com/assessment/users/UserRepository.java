package com.assessment.users;

import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicLong;

@Repository
public class UserRepository {
    private final Map<Long, UserProfile> users = new LinkedHashMap<>();
    private final AtomicLong addressIds = new AtomicLong(100);

    public UserRepository() {
        users.put(1L, new UserProfile(1L, "alex.rivera@example.com", "Alex", "Rivera", List.of(
                new Address(1L, "185 Market Street", "Suite 1200", "San Francisco", "CA", "94105", "USA"),
                new Address(2L, "42 Pine Avenue", "", "Oakland", "CA", "94607", "USA")
        )));
        users.put(2L, new UserProfile(2L, "mina.chen@example.com", "Mina", "Chen", List.of(
                new Address(3L, "700 5th Avenue", "Floor 8", "Seattle", "WA", "98104", "USA")
        )));
        users.put(3L, new UserProfile(3L, "jordan.blake@example.com", "Jordan", "Blake", List.of(
                new Address(4L, "12 King Street", "", "Austin", "TX", "78701", "USA"),
                new Address(5L, "88 Lake Road", "Unit 4B", "Chicago", "IL", "60601", "USA")
        )));
    }

    public synchronized List<UserProfile> findAll() {
        return users.values().stream()
                .sorted(Comparator.comparing(UserProfile::id))
                .toList();
    }

    public synchronized Optional<UserProfile> findById(Long userId) {
        return Optional.ofNullable(users.get(userId));
    }

    public synchronized Optional<UserProfile> updateProfile(Long userId, UserProfileUpdate update) {
        return findById(userId).map(existing -> {
            UserProfile updated = existing.withProfile(update);
            users.put(userId, updated);
            return updated;
        });
    }

    public synchronized Optional<UserProfile> addAddress(Long userId, Address address) {
        return findById(userId).map(existing -> {
            List<Address> next = new ArrayList<>(existing.addresses());
            next.add(address.withId(addressIds.incrementAndGet()));
            UserProfile updated = existing.withAddresses(next);
            users.put(userId, updated);
            return updated;
        });
    }

    public synchronized Optional<UserProfile> updateAddress(Long userId, Long addressId, Address address) {
        return findById(userId).flatMap(existing -> {
            List<Address> next = existing.addresses().stream()
                    .map(item -> item.id().equals(addressId) ? address.withId(addressId) : item)
                    .toList();
            boolean exists = existing.addresses().stream().anyMatch(item -> item.id().equals(addressId));
            if (!exists) {
                return Optional.empty();
            }
            UserProfile updated = existing.withAddresses(next);
            users.put(userId, updated);
            return Optional.of(updated);
        });
    }

    public synchronized Optional<UserProfile> deleteAddress(Long userId, Long addressId) {
        return findById(userId).flatMap(existing -> {
            List<Address> next = existing.addresses().stream()
                    .filter(item -> !item.id().equals(addressId))
                    .toList();
            if (next.size() == existing.addresses().size()) {
                return Optional.empty();
            }
            UserProfile updated = existing.withAddresses(next);
            users.put(userId, updated);
            return Optional.of(updated);
        });
    }
}
