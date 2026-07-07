"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getProperty, createBooking } from "@/lib/api";
import { Property } from "@/lib/types";
import BookingForm, { BookingFormData } from "@/components/BookingForm";

export default function BookPropertyPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProperty() {
      try {
        setLoading(true);
        const data = await getProperty(Number(id));
        if (!data.available) {
          setError("This property is no longer available.");
        }
        setProperty(data);
      } catch (err) {
        setError("Failed to load property details.");
      } finally {
        setLoading(false);
      }
    }
    if (id) {
      loadProperty();
    }
  }, [id]);

  const handleBookingSubmit = async (data: BookingFormData) => {
    try {
      setSubmitting(true);
      setError("");
      await createBooking({
        propertyId: Number(id),
        ...data
      });
      router.push("/bookings/upcoming");
    } catch (err: any) {
      setError(err.message || "Failed to create booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div style={{ padding: "40px", textAlign: "center" }}>Loading...</div>;
  if (!property) return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <p className="error" style={{ maxWidth: "400px", margin: "0 auto" }}>{error || "Property not found"}</p>
      <button onClick={() => router.push("/")} className="btn-secondary" style={{ marginTop: "16px" }}>Go Home</button>
    </div>
  );

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto", padding: "0 20px" }}>
      <button onClick={() => router.back()} className="btn-secondary" style={{ marginBottom: "20px" }}>? Back</button>
      
      <div className="card">
        <h1 className="section-title">Book {property.title}</h1>
        <p className="muted" style={{ margin: "0 0 16px" }}>{property.location} - ?{property.pricePerDay} / day</p>

        {error && <p className="error">{error}</p>}

        <BookingForm
          pricePerDay={property.pricePerDay}
          submitting={submitting}
          onSubmit={handleBookingSubmit}
        />
      </div>
    </div>
  );
}
