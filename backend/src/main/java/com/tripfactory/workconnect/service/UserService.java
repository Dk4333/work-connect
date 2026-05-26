package com.tripfactory.workconnect.service;

import com.tripfactory.workconnect.entity.User;
import com.tripfactory.workconnect.repository.UserRepository;

import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final com.tripfactory.workconnect.repository.TransactionRepository transactionRepository;

    public UserService(UserRepository userRepository,
            com.tripfactory.workconnect.repository.TransactionRepository transactionRepository) {
        this.userRepository = userRepository;
        this.transactionRepository = transactionRepository;
    }

    public User getUserById(@NonNull UUID id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + id));
    }

    public java.util.List<com.tripfactory.workconnect.dto.TransactionResponse> getUserTransactions(
            @NonNull UUID userId) {
        User user = getUserById(userId);
        java.util.List<com.tripfactory.workconnect.entity.Transaction> transactions = transactionRepository
                .findByUserOrderByCreatedAtDesc(user);

        return transactions.stream().map(t -> new com.tripfactory.workconnect.dto.TransactionResponse(
                t.getId(),
                t.getUser().getFullName(),
                t.getDescription(),
                t.getAmount(),
                t.getCreatedAt(),
                "Completed",
                t.getType().toString())).collect(java.util.stream.Collectors.toList());
    }
}
