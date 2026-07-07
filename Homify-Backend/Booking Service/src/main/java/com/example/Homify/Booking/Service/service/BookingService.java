package com.example.Homify.Booking.Service.service;

import com.example.Homify.Booking.Service.dto.BookingRequestDTO;
import com.example.Homify.Booking.Service.dto.BookingResponseDTO;

import java.util.List;

public interface BookingService {
    BookingResponseDTO createBooking(BookingRequestDTO request, Long userId);
    BookingResponseDTO approveBooking(Long bookingId);
    BookingResponseDTO rejectBooking(Long bookingId);
    BookingResponseDTO cancelBooking(Long bookingId, Long userId);
    List<BookingResponseDTO> getBookingsForOwner(Long ownerId);
    List<BookingResponseDTO> getBookingsByUser(Long userId);


}
