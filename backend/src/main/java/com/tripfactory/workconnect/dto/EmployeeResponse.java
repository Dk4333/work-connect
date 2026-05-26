package com.tripfactory.workconnect.dto;

import java.math.BigDecimal;
import java.util.UUID;

public class EmployeeResponse {
    private UUID id;
    private String fullName;
    private String email;
    private String department;
    private int kpiScore;
    private BigDecimal walletBalance;
    private String role;

    public EmployeeResponse(UUID id, String fullName, String email, String department, int kpiScore,
            BigDecimal walletBalance, String role) {
        this.id = id;
        this.fullName = fullName;
        this.email = email;
        this.department = department;
        this.kpiScore = kpiScore;
        this.walletBalance = walletBalance;
        this.role = role;
    }

    // Getters
    public UUID getId() {
        return id;
    }

    public String getFullName() {
        return fullName;
    }

    public String getEmail() {
        return email;
    }

    public String getDepartment() {
        return department;
    }

    public int getKpiScore() {
        return kpiScore;
    }

    public BigDecimal getWalletBalance() {
        return walletBalance;
    }

    public String getRole() {
        return role;
    }
}
