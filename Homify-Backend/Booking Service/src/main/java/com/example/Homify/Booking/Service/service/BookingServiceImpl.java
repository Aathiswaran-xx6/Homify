package com.example.Homify.Booking.Service.service;

import com.example.Homify.Booking.Service.client.PropertyClient;
import com.example.Homify.Booking.Service.client.UserClient;
import com.example.Homify.Booking.Service.dto.BookingRequestDTO;
import com.example.Homify.Booking.Service.dto.BookingResponseDTO;
import com.example.Homify.Booking.Service.dto.PropertyResponse;
import com.example.Homify.Booking.Service.dto.UserResponse;
import com.example.Homify.Booking.Service.entity.Booking;
import com.example.Homify.Booking.Service.entity.BookingStatus;
import com.example.Homify.Booking.Service.repository.BookingRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
public class BookingServiceImpl implements BookingService {

    private final BookingRepository bookingRepository;
    private final UserClient userClient;
    private final PropertyClient propertyClient;

    public BookingServiceImpl(BookingRepository bookingRepository,
                              UserClient userClient,
                              PropertyClient propertyClient) {
        this.bookingRepository = bookingRepository;
        this.userClient = userClient;
        this.propertyClient = propertyClient;
    }

    @Override
    public BookingResponseDTO createBooking(BookingRequestDTO request, Long userId){
        UserResponse user = userClient.getUser(userId);
        if (user == null) {
            throw new RuntimeException("User not found");
        }

        PropertyResponse property = propertyClient.getProperty(request.getPropertyId());
        if (property == null) {
            throw new RuntimeException("Property not found");
        }

        if (request.getCheckInDate().isAfter(request.getCheckOutDate())
                || request.getCheckInDate().isEqual(request.getCheckOutDate())) {
            throw new RuntimeException("Invalid booking dates");
        }

        List<Booking> overlaps = bookingRepository
                .findByPropertyIdAndStatusAndCheckInDateLessThanAndCheckOutDateGreaterThan(
                        request.getPropertyId(),
                        BookingStatus.CONFIRMED,
                        request.getCheckOutDate(),
                        request.getCheckInDate()
                );

        if (!overlaps.isEmpty()) {
            throw new RuntimeException("Property already booked for selected dates");
        }

        Booking booking = new Booking();
        booking.setUserId(userId);
        booking.setPropertyId(request.getPropertyId());
        booking.setCheckInDate(request.getCheckInDate());
        booking.setCheckOutDate(request.getCheckOutDate());
        booking.setStatus(BookingStatus.PENDING);
        booking.setGuestName(request.getGuestName());
        booking.setGuestPhone(request.getGuestPhone());
        long days = ChronoUnit.DAYS.between(request.getCheckInDate(), request.getCheckOutDate());
        double pricePerDay = property.getPricePerDay() != null ? property.getPricePerDay() : 500.0;
        booking.setTotalPrice(days * pricePerDay);
        booking.setCreatedAt(LocalDateTime.now());

        Booking saved = bookingRepository.save(booking);

        BookingResponseDTO response = new BookingResponseDTO();
        response.setBookingId(saved.getId());
        response.setUserId(saved.getUserId());
        response.setPropertyId(saved.getPropertyId());
        response.setCheckInDate(saved.getCheckInDate());
        response.setCheckOutDate(saved.getCheckOutDate());
        response.setStatus(saved.getStatus().name());
        response.setGuestName(saved.getGuestName());
        response.setGuestPhone(saved.getGuestPhone());
        response.setTotalPrice(saved.getTotalPrice());
        response.setCreatedAt(saved.getCreatedAt());

        return response;
    }

    public BookingResponseDTO approveBooking(Long bookingId) {

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        booking.setStatus(BookingStatus.CONFIRMED);
        
        propertyClient.markPropertyAsBooked(booking.getPropertyId());

        Booking saved = bookingRepository.save(booking);

        BookingResponseDTO response = new BookingResponseDTO();
        response.setBookingId(saved.getId());
        response.setUserId(saved.getUserId());
        response.setPropertyId(saved.getPropertyId());
        response.setCheckInDate(saved.getCheckInDate());
        response.setCheckOutDate(saved.getCheckOutDate());
        response.setStatus(saved.getStatus().name());
        response.setGuestName(saved.getGuestName());
        response.setGuestPhone(saved.getGuestPhone());
        response.setTotalPrice(saved.getTotalPrice());
        response.setCreatedAt(saved.getCreatedAt());

        return response;
    }

    public BookingResponseDTO rejectBooking(Long bookingId) {

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        booking.setStatus(BookingStatus.CANCELLED);

        Booking saved = bookingRepository.save(booking);

        BookingResponseDTO response = new BookingResponseDTO();
        response.setBookingId(saved.getId());
        response.setUserId(saved.getUserId());
        response.setPropertyId(saved.getPropertyId());
        response.setCheckInDate(saved.getCheckInDate());
        response.setCheckOutDate(saved.getCheckOutDate());
        response.setStatus(saved.getStatus().name());
        response.setGuestName(saved.getGuestName());
        response.setGuestPhone(saved.getGuestPhone());
        response.setTotalPrice(saved.getTotalPrice());
        response.setCreatedAt(saved.getCreatedAt());

        return response;
    }

    @Override
    public BookingResponseDTO cancelBooking(Long bookingId, Long userId) {

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        if (!booking.getUserId().equals(userId)) {
            throw new RuntimeException("You can cancel only your own booking");
        }

        if (booking.getStatus() == BookingStatus.CANCELLED
                || booking.getStatus() == BookingStatus.COMPLETED) {
            throw new RuntimeException("Booking cannot be cancelled");
        }

        booking.setStatus(BookingStatus.CANCELLED);

        Booking saved = bookingRepository.save(booking);

        BookingResponseDTO response = new BookingResponseDTO();
        response.setBookingId(saved.getId());
        response.setUserId(saved.getUserId());
        response.setPropertyId(saved.getPropertyId());
        response.setCheckInDate(saved.getCheckInDate());
        response.setCheckOutDate(saved.getCheckOutDate());
        response.setStatus(saved.getStatus().name());
        response.setGuestName(saved.getGuestName());
        response.setGuestPhone(saved.getGuestPhone());
        response.setTotalPrice(saved.getTotalPrice());
        response.setCreatedAt(saved.getCreatedAt());

        return response;
    }

    @Override
    public List<BookingResponseDTO> getBookingsForOwner(Long ownerId) {

        List<PropertyResponse> properties =
                propertyClient.getPropertiesByOwner(ownerId);

        List<Long> propertyIds = properties.stream()
                .map(PropertyResponse::getId)
                .toList();

        List<Booking> bookings =
                bookingRepository.findByPropertyIdIn(propertyIds);

        updateCompletedStatus(bookings);

        return bookings.stream().map(b -> {
            BookingResponseDTO dto = new BookingResponseDTO();
            dto.setBookingId(b.getId());
            dto.setUserId(b.getUserId());
            dto.setPropertyId(b.getPropertyId());
            dto.setCheckInDate(b.getCheckInDate());
            dto.setCheckOutDate(b.getCheckOutDate());
            dto.setStatus(b.getStatus().name());
            dto.setCreatedAt(b.getCreatedAt());
            return dto;
        }).toList();
    }

    private void updateCompletedStatus(List<Booking> bookings) {

        LocalDate today = LocalDate.now();

        for (Booking booking : bookings) {
            if (booking.getStatus() == BookingStatus.CONFIRMED
                    && today.isAfter(booking.getCheckOutDate())) {

                booking.setStatus(BookingStatus.COMPLETED);
                bookingRepository.save(booking);
            }
        }
    }

    @Override
    public List<BookingResponseDTO> getBookingsByUser(Long userId) {

        List<Booking> bookings = bookingRepository.findByUserId(userId);

        updateCompletedStatus(bookings);

        return bookings.stream().map(b -> {
            BookingResponseDTO dto = new BookingResponseDTO();
            dto.setBookingId(b.getId());
            dto.setUserId(b.getUserId());
            dto.setPropertyId(b.getPropertyId());
            dto.setCheckInDate(b.getCheckInDate());
            dto.setCheckOutDate(b.getCheckOutDate());
            dto.setStatus(b.getStatus().name());
            dto.setCreatedAt(b.getCreatedAt());
            return dto;
        }).toList();
    }


}



