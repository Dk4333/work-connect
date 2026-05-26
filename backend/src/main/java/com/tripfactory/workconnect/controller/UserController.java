package com.tripfactory.workconnect.controller;

import com.tripfactory.workconnect.entity.User;
import com.tripfactory.workconnect.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // Since we don't have full auth context, we ask the client to send their ID in
    // a header.
    // In a real app, this would be extracted from the JWT token.
    @GetMapping("/me")
    public ResponseEntity<User> getCurrentUser(@RequestHeader(value = "X-User-Id", required = false) UUID userId) {
        if (userId == null) {
            return ResponseEntity.badRequest().build();
        }
        return ResponseEntity.ok(userService.getUserById(userId));
    }

    @GetMapping("/me/transactions")
    public ResponseEntity<java.util.List<com.tripfactory.workconnect.dto.TransactionResponse>> getMyTransactions(
            @RequestHeader(value = "X-User-Id", required = false) UUID userId) {
        if (userId == null) {
            return ResponseEntity.badRequest().build();
        }
        return ResponseEntity.ok(userService.getUserTransactions(userId));
    }
}
