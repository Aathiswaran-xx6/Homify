import { Booking } from "@/lib/types";

interface BookingGridProps {
  title: string;
  bookings: Booking[];
}

export default function BookingGrid({ title, bookings }: BookingGridProps) {
  return (
    <section>
      <h2 className="section-title">{title}</h2>
      {bookings.length === 0 ? (
        <p className="muted">No bookings found.</p>
      ) : (
        <div className="grid">
          {bookings.map((booking) => (
            <article className="card" key={booking.bookingId}>
              <p>
                <strong>Booking ID:</strong> {booking.bookingId}
              </p>
              <p>
                <strong>Property ID:</strong> {booking.propertyId}
              </p>
              <p>
                <strong>Check-in:</strong> {booking.checkInDate}
              </p>
              <p>
                <strong>Check-out:</strong> {booking.checkOutDate}
              </p>
              <p>
                <strong>Status:</strong> {booking.status}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
