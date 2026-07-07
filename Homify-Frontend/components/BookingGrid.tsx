import { Booking } from "@/lib/types";

interface BookingGridProps {
  title: string;
  bookings: Booking[];
  onApprove?: (bookingId: number) => void;
}

export default function BookingGrid({ title, bookings, onApprove }: BookingGridProps) {
  return (
    <section>
      {title && <h2 className="section-title">{title}</h2>}
      
      {bookings.length === 0 ? (
        <div className="card" style={{ textAlign: "center", color: "#475569" }}>
          No bookings found.
        </div>
      ) : (
        <div className="grid">
          {bookings.map((booking) => (
            <div className="card" style={{ display: "flex", flexDirection: "column", gap: "8px", height: "100%" }} key={booking.bookingId}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "16px", fontWeight: "600", color: "#1e293b" }}>Booking ID#{booking.bookingId}</span>
                <span style={{ fontSize: "14px", fontWeight: "600", color: booking.status === "PENDING" ? "#b45309" : booking.status === "CONFIRMED" ? "#15803d" : "#334155" }}>
                  {booking.status}
                </span>
              </div>

              <div style={{ fontSize: "15px", color: "#334155", margin: "4px 0" }}>
                Property ID#{booking.propertyId}
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", color: "#475569", marginTop: "8px" }}>
                <span>Check-in <strong>{new Date(booking.checkInDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</strong></span>
                <span>Check-out <strong>{new Date(booking.checkOutDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</strong></span>
              </div>

              {onApprove && booking.status === "PENDING" && (
                <div style={{ marginTop: "16px" }}>
                  <button
                    onClick={() => onApprove(booking.bookingId)}
                    className="btn"
                    style={{ width: "100%" }}
                  >
                    Confirm Booking
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
