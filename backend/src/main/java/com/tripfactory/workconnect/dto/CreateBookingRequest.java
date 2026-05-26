package com.tripfactory.workconnect.dto;

import java.time.LocalDate;
import java.util.UUID;

public class CreateBookingRequest {
    private UUID userId;
    private UUID propertyId;
    private LocalDate checkInDate;
    private LocalDate checkOutDate;
    private boolean useCredits;

    public CreateBookingRequest() {
    }

    public CreateBookingRequest(UUID userId, UUID propertyId, LocalDate checkInDate, LocalDate checkOutDate,
            boolean useCredits) {
        this.userId = userId;
        this.propertyId = propertyId;
        this.checkInDate = checkInDate;
        this.checkOutDate = checkOutDate;
        this.useCredits = useCredits;
    }

    public UUID getUserId() {
        return userId;
    }

    public void setUserId(UUID userId) {
        this.userId = userId;
    }

    public UUID getPropertyId() {
        return propertyId;
    }

    public void setPropertyId(UUID propertyId) {
        this.propertyId = propertyId;
    }

    public LocalDate getCheckInDate() {
        return checkInDate;
    }

    public void setCheckInDate(LocalDate checkInDate) {
        this.checkInDate = checkInDate;
    }

    public LocalDate getCheckOutDate() {
        return checkOutDate;
    }

    public void setCheckOutDate(LocalDate checkOutDate) {
        this.checkOutDate = checkOutDate;
    }

    public boolean isUseCredits() {
        return useCredits;
    }

    public void setUseCredits(boolean useCredits) {
        this.useCredits = useCredits;
    }

    private java.math.BigDecimal creditAmountToUse;

    public java.math.BigDecimal getCreditAmountToUse() {
        return creditAmountToUse;
    }

    public void setCreditAmountToUse(java.math.BigDecimal creditAmountToUse) {
        this.creditAmountToUse = creditAmountToUse;
    }
}
