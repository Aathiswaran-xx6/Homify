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

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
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
      } finally {
        setLoading(false);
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
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Upcoming Bookings</h1>
          <p className="mt-2 text-sm text-gray-500">
            View your upcoming and current booking details.
          </p>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-md shadow-sm">
            <div className="flex items-center">
              <p className="text-sm font-medium text-red-800">{error}</p>
            </div>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            <span className="ml-3 text-lg font-medium text-gray-600">Loading bookings...</span>
          </div>
        ) : (
          <BookingGrid title="" bookings={filtered} />
        )}
      </DashboardShell>
    </AuthGuard>
  );
}
