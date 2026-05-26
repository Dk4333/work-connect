package com.tripfactory.workconnect.dto;

import java.math.BigDecimal;

public class DashboardStatsResponse {
    private long totalEmployees;
    private long activeTravelers;
    private BigDecimal creditsDistributed;
    private BigDecimal corporateBalance;

    public DashboardStatsResponse(long totalEmployees, long activeTravelers, BigDecimal creditsDistributed,
            BigDecimal corporateBalance) {
        this.totalEmployees = totalEmployees;
        this.activeTravelers = activeTravelers;
        this.creditsDistributed = creditsDistributed;
        this.corporateBalance = corporateBalance;
    }

    // Getters and Setters
    public long getTotalEmployees() {
        return totalEmployees;
    }

    public void setTotalEmployees(long totalEmployees) {
        this.totalEmployees = totalEmployees;
    }

    public long getActiveTravelers() {
        return activeTravelers;
    }

    public void setActiveTravelers(long activeTravelers) {
        this.activeTravelers = activeTravelers;
    }

    public BigDecimal getCreditsDistributed() {
        return creditsDistributed;
    }

    public void setCreditsDistributed(BigDecimal creditsDistributed) {
        this.creditsDistributed = creditsDistributed;
    }

    public BigDecimal getCorporateBalance() {
        return corporateBalance;
    }

    public void setCorporateBalance(BigDecimal corporateBalance) {
        this.corporateBalance = corporateBalance;
    }
}
