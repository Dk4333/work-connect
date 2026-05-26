package com.tripfactory.workconnect.service;

import com.tripfactory.workconnect.dto.CreateBookingRequest;
import com.tripfactory.workconnect.entity.*;
import com.tripfactory.workconnect.repository.BookingRepository;
import com.tripfactory.workconnect.repository.PropertyRepository;
import com.tripfactory.workconnect.repository.TransactionRepository;
import com.tripfactory.workconnect.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.temporal.ChronoUnit;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;
    private final PropertyRepository propertyRepository;
    private final TransactionRepository transactionRepository;

    public BookingService(BookingRepository bookingRepository, UserRepository userRepository,
            PropertyRepository propertyRepository, TransactionRepository transactionRepository) {
        this.bookingRepository = bookingRepository;
        this.userRepository = userRepository;
        this.propertyRepository = propertyRepository;
        this.transactionRepository = transactionRepository;
    }

    @Transactional
    public Booking createBooking(CreateBookingRequest request) {
        java.util.UUID userId = java.util.Objects.requireNonNull(request.getUserId(), "User ID must not be null");
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        java.util.UUID propertyId = java.util.Objects.requireNonNull(request.getPropertyId(), "Property ID must not be null");
        Property property = propertyRepository.findById(propertyId)
                .orElseThrow(() -> new RuntimeException("Property not found"));

        long nights = ChronoUnit.DAYS.between(request.getCheckInDate(), request.getCheckOutDate());
        if (nights <= 0) {
            throw new IllegalArgumentException("Check-out date must be after check-in date");
        }

        BigDecimal totalCost = property.getPricePerNight().multiply(BigDecimal.valueOf(nights));
        BigDecimal creditsUsed = BigDecimal.ZERO;
        BigDecimal cashPaid = totalCost;

        if (request.isUseCredits()) {
            BigDecimal userBalance = user.getWalletBalance();

            if (request.getCreditAmountToUse() != null) {
                BigDecimal requestedAmount = request.getCreditAmountToUse();
                if (userBalance.compareTo(requestedAmount) < 0) {
                    throw new RuntimeException("Insufficient wallet balance: Cannot use " + requestedAmount
                            + " credits. Current balance: " + userBalance);
                }

                // Use the minimum of requested amount and total cost (can't pay more than cost)
                creditsUsed = requestedAmount.min(totalCost);
            } else {
                // Default behavior: Use maximum available credits up to total cost
                creditsUsed = userBalance.min(totalCost);
            }
        }

        cashPaid = totalCost.subtract(creditsUsed);

        // Check if we need to create one combined transaction or separate ones
        // Requirement: "if the package is 2000 and user use 1000 credit ... and 1000 by
        // cash ... in transaction api it should shows that -1000 credits , but it
        // should be written that 1000 paid by credits and 1000 paid by cash."

        // If both credits and cash are involved
        if (creditsUsed.compareTo(BigDecimal.ZERO) > 0 && cashPaid.compareTo(BigDecimal.ZERO) > 0) {
            user.setWalletBalance(user.getWalletBalance().subtract(creditsUsed));
            userRepository.save(user);

            Transaction transaction = new Transaction();
            transaction.setCompany(user.getCompany());
            transaction.setUser(user);
            // The requirement says "shows that -1000 credits", implying the amount field
            // should likely reflect the credit deduction
            // or the total? Usually financial transactions track the 'movement'.
            // Given the description requirement: "1000 paid by credits and 1000 paid by
            // cash"
            // I will record the CREDIT amount as the main amount (deduction from wallet),
            // but strictly format the description as requested.
            transaction.setAmount(creditsUsed);
            transaction.setType(Transaction.Type.BOOKING_REDEMPTION);
            transaction.setDescription("Booking at " + property.getName() + " (" + creditsUsed + " paid by credits and "
                    + cashPaid + " paid by cash)");
            transactionRepository.save(transaction);

        } else if (creditsUsed.compareTo(BigDecimal.ZERO) > 0) {
            // Only Credits
            user.setWalletBalance(user.getWalletBalance().subtract(creditsUsed));
            userRepository.save(user);

            Transaction transaction = new Transaction();
            transaction.setCompany(user.getCompany());
            transaction.setUser(user);
            transaction.setAmount(creditsUsed);
            transaction.setType(Transaction.Type.BOOKING_REDEMPTION);
            transaction.setDescription("Booking at " + property.getName() + " (Paid fully by credits)");
            transactionRepository.save(transaction);
        } else if (cashPaid.compareTo(BigDecimal.ZERO) > 0) {
            // Only Cash - using BOOKING_REDEMPTION type to match existing DB constraint
            Transaction transaction = new Transaction();
            transaction.setCompany(user.getCompany());
            transaction.setUser(user);
            transaction.setAmount(cashPaid);
            transaction.setType(Transaction.Type.BOOKING_REDEMPTION);
            transaction.setDescription("Booking at " + property.getName() + " (Paid fully by cash)");
            transactionRepository.save(transaction);
        }

        Booking booking = new Booking();
        booking.setUser(user);
        booking.setProperty(property);
        booking.setCheckInDate(request.getCheckInDate());
        booking.setCheckOutDate(request.getCheckOutDate());
        booking.setTotalCost(totalCost);
        booking.setCreditsUsed(creditsUsed);
        booking.setCashPaid(cashPaid);
        booking.setStatus(Booking.Status.CONFIRMED);

        return bookingRepository.save(booking);
    }
}
