import React, { useState } from "react";
import { differenceInDays } from "date-fns";

export interface BookingFormData {
  guestName: string;
  guestPhone: string;
  checkInDate: string;
  checkOutDate: string;
}

interface BookingFormProps {
  pricePerDay: number;
  submitting: boolean;
  onSubmit: (data: BookingFormData) => void;
}

export default function BookingForm({ pricePerDay, submitting, onSubmit }: BookingFormProps) {
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [checkInDate, setCheckInDate] = useState("");
  const [checkOutDate, setCheckOutDate] = useState("");

  const days = (checkInDate && checkOutDate)
    ? Math.max(0, differenceInDays(new Date(checkOutDate), new Date(checkInDate)))
    : 0;

  const totalPrice = days * pricePerDay;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (days > 0) {
      onSubmit({ guestName, guestPhone, checkInDate, checkOutDate });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="inline-form">
      <h3 className="section-title">Your Information</h3>
      
      <div className="field">
        <label htmlFor="guestName">Full Name</label>
        <input
          id="guestName"
          placeholder="John Doe"
          required
          value={guestName}
          onChange={(e) => setGuestName(e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="guestPhone">Phone Number</label>
        <input
          id="guestPhone"
          type="tel"
          placeholder="+1 (555) 000-0000"
          required
          value={guestPhone}
          onChange={(e) => setGuestPhone(e.target.value)}
        />
      </div>

      <hr style={{ margin: "16px 0", border: "none", borderBottom: "1px solid #e2e8f0" }} />

      <h3 className="section-title">Trip Details</h3>  

      <div className="field">
        <label htmlFor="checkInDate">Check-in Date</label>
        <input
          id="checkInDate"
          type="date"
          required
          value={checkInDate}
          onChange={(e) => setCheckInDate(e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="checkOutDate">Check-out Date</label>
        <input
          id="checkOutDate"
          type="date"
          required
          value={checkOutDate}
          onChange={(e) => setCheckOutDate(e.target.value)}
        />
      </div>

      <div style={{ marginTop: "20px", padding: "16px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e2e8f0" }}>   
        <h3 className="section-title" style={{ fontSize: "16px" }}>Price Details</h3> 
        <div style={{ marginBottom: "12px", paddingBottom: "12px", borderBottom: "1px solid #cbd5e1" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>₹{pricePerDay} x {days} nights</span>
            <span>₹{totalPrice}</span>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold", fontSize: "18px" }}>       
          <span>Total (INR)</span>
          <span>₹{totalPrice}</span>      
        </div>
      </div>

      <button
        type="submit"
        className="btn"
        disabled={submitting || days <= 0}
        style={{ marginTop: "16px" }}
      >
        {submitting ? "Confirming..." : "Confirm Booking"}
      </button>
    </form>
  );
}