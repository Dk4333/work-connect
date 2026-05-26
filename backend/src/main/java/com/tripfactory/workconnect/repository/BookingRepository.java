package com.tripfactory.workconnect.repository;

import com.tripfactory.workconnect.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface BookingRepository extends JpaRepository<Booking, UUID> {
    @org.springframework.data.jpa.repository.Query("SELECT COUNT(DISTINCT b.user.id) FROM Booking b WHERE b.user.company = :company AND b.status = 'CONFIRMED' AND b.checkInDate <= :currentDate AND b.checkOutDate >= :currentDate")
    long countActiveTravellers(
            @org.springframework.data.repository.query.Param("company") com.tripfactory.workconnect.entity.Company company,
            @org.springframework.data.repository.query.Param("currentDate") java.time.LocalDate currentDate);
}
