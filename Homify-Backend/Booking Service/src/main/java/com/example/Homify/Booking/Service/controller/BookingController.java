package com.example.Homify.Booking.Service.controller;

import com.example.Homify.Booking.Service.dto.BookingRequestDTO;
import com.example.Homify.Booking.Service.dto.BookingResponseDTO;
import com.example.Homify.Booking.Service.service.BookingService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/bookings")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @PostMapping("/create")
    public BookingResponseDTO createBooking(
            @RequestHeader("X-User-Id") Long userId,
            @RequestBody BookingRequestDTO request) {
        System.out.println("createBooking");
        return bookingService.createBooking(request, userId);
    }


    @PatchMapping("/{id}/approve")
    public BookingResponseDTO approve(@PathVariable Long id) {
        return bookingService.approveBooking(id);
    }

    @PatchMapping("/{id}/reject")
    public BookingResponseDTO reject(@PathVariable Long id) {
        return bookingService.rejectBooking(id);
    }

    @PatchMapping("/{id}/cancel")
    public BookingResponseDTO cancel(@PathVariable Long id,
                                     @RequestParam Long userId) {
        return bookingService.cancelBooking(id, userId);
    }

    @GetMapping("/owner")
    public List<BookingResponseDTO> getOwnerBookings(
            @RequestHeader("X-User-Id") Long ownerId) {

        return bookingService.getBookingsForOwner(ownerId);
    }

    @GetMapping("/user")
    public List<BookingResponseDTO> getUserBookings(
            @RequestHeader("X-User-Id") Long userId) {
        return bookingService.getBookingsByUser(userId);
    }

}
