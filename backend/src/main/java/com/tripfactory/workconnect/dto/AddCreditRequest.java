package com.tripfactory.workconnect.dto;

import java.math.BigDecimal;
import java.util.UUID;

public class AddCreditRequest {
    private UUID userId;
    private BigDecimal amount;
    private String description;

    public AddCreditRequest() {
    }

    public AddCreditRequest(UUID userId, BigDecimal amount, String description) {
        this.userId = userId;
        this.amount = amount;
        this.description = description;
    }

    public UUID getUserId() {
        return userId;
    }

    public void setUserId(UUID userId) {
        this.userId = userId;
    }

    public BigDecimal getAmount() {
        return amount;
    }

    public void setAmount(BigDecimal amount) {
        this.amount = amount;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
