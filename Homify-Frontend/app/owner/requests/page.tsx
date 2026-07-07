"use client";

import AuthGuard from "@/components/AuthGuard";
import BookingGrid from "@/components/BookingGrid";
import DashboardShell from "@/components/DashboardShell";
import { getOwnerBookings, approveBooking } from "@/lib/api";
import { getToken, resolveCurrentUser } from "@/lib/auth";
import { AuthUser, Booking } from "@/lib/types";
import { useEffect, useMemo, useState } from "react";

export default function OwnerBookRequestsPage() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [searchText, setSearchText] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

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
      const data = await getOwnerBookings(token);
      // We generally want to see pending on top
      setBookings(data.sort((a, b) => {
        if (a.status === "PENDING" && b.status !== "PENDING") return -1;
        if (a.status !== "PENDING" && b.status === "PENDING") return 1;
        return 0;
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const handleApprove = async (bookingId: number) => {
    try {
      const token = getToken();
      if (!token) return;
      await approveBooking(bookingId, token);
      // reload after success
      await load();
      alert("Booking confirmed and property marked as booked!");
    } catch (err) {
      alert("Failed to confirm booking: " + (err instanceof Error ? err.message : String(err)));
    }
  };

  const filtered = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    if (!query) {
      return bookings;
    }
    return bookings.filter(
      (item) =>
        String(item.bookingId).includes(query) ||
        String(item.propertyId).includes(query) ||
        item.status.toLowerCase().includes(query)
    );
  }, [bookings, searchText]);

  return (
    <AuthGuard allowedRoles={["OWNER"]}>
      <DashboardShell
        role="OWNER"
        user={user ?? { id: 0, name: "Owner", email: "", role: "OWNER" }}
        searchText={searchText}
        onSearchChange={setSearchText}
      >
        <div className="mb-4">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Booking Requests</h1>
          <p className="mt-2 text-sm text-gray-500">
            Manage and approve booking requests from users for your properties.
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
            <span className="ml-3 text-lg font-medium text-gray-600">Loading requests...</span>
          </div>
        ) : (
          <BookingGrid 
            title="" 
            bookings={filtered} 
            onApprove={handleApprove} 
          />
        )}
      </DashboardShell>
    </AuthGuard>
  );
}