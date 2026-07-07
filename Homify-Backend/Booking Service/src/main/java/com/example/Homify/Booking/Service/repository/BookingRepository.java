package com.example.Homify.Booking.Service.repository;

import com.example.Homify.Booking.Service.entity.Booking;
import com.example.Homify.Booking.Service.entity.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByUserId(Long userId);

    List<Booking> findByPropertyIdIn(List<Long> propertyIds);

    List<Booking> findByPropertyIdAndStatusAndCheckInDateLessThanAndCheckOutDateGreaterThan(
            Long propertyId,
            BookingStatus status,
            LocalDate checkOutDate,
            LocalDate checkInDate
    );
}
