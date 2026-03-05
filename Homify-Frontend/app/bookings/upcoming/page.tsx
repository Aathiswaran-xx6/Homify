"use client";

import AuthGuard from "@/components/AuthGuard";
import BookingGrid from "@/components/BookingGrid";
import DashboardShell from "@/components/DashboardShell";
import { getUserBookings } from "@/lib/api";
import { getToken, resolveCurrentUser } from "@/lib/auth";
import { AuthUser, Booking } from "@/lib/types";
import { useEffect, useMemo, useState } from "react";

export default function UpcomingBookingsPage() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [searchText, setSearchText] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const token = getToken();
        if (!token) {
          throw new Error("Missing token");
        }

        const currentUser = await resolveCurrentUser();
        if (!currentUser) {
          throw new Error("Unable to load user");
        }

        setUser(currentUser);
        const data = await getUserBookings(token);
        setBookings(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load bookings");
      }
    };

    void load();
  }, []);

  const filtered = useMemo(() => {
    const today = new Date();
    const upcoming = bookings.filter((item) => {
      const checkIn = new Date(item.checkInDate);
      const status = item.status.toUpperCase();
      return checkIn >= today && status !== "CANCELLED" && status !== "COMPLETED";
    });

    const query = searchText.trim().toLowerCase();
    if (!query) {
      return upcoming;
    }

    return upcoming.filter(
      (item) =>
        String(item.bookingId).includes(query) ||
        String(item.propertyId).includes(query) ||
        item.status.toLowerCase().includes(query)
    );
  }, [bookings, searchText]);

  return (
    <AuthGuard allowedRoles={["USER"]}>
      <DashboardShell
        role="USER"
        user={user ?? { id: 0, name: "User", email: "", role: "USER" }}
        searchText={searchText}
        onSearchChange={setSearchText}
      >
        {error ? <p className="error">{error}</p> : null}
        <BookingGrid title="Upcoming Bookings" bookings={filtered} />
      </DashboardShell>
    </AuthGuard>
  );
}
