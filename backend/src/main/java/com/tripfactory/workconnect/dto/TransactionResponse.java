package com.tripfactory.workconnect.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

public class TransactionResponse {
    private UUID id;
    private String userFullName;
    private String description;
    private BigDecimal amount;
    private LocalDateTime date;
    private String status;
    private String type;

    public TransactionResponse(UUID id, String userFullName, String description, BigDecimal amount, LocalDateTime date,
            String status, String type) {
        this.id = id;
        this.userFullName = userFullName;
        this.description = description;
        this.amount = amount;
        this.date = date;
        this.status = status;
        this.type = type;
    }

    // Getters
    public UUID getId() {
        return id;
    }

    public String getUserFullName() {
        return userFullName;
    }

    public String getDescription() {
        return description;
    }

    public BigDecimal getAmount() {
        return amount;
    }

    public LocalDateTime getDate() {
        return date;
    }

    public String getStatus() {
        return status;
    }

    public String getType() {
        return type;
    }
}
