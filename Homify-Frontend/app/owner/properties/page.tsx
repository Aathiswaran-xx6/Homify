"use client";

import AuthGuard from "@/components/AuthGuard";
import DashboardShell from "@/components/DashboardShell";
import PropertyGrid from "@/components/PropertyGrid";
import { getOwnerProperties } from "@/lib/api";
import { getToken, resolveCurrentUser } from "@/lib/auth";
import { AuthUser, Property } from "@/lib/types";
import { useEffect, useMemo, useState } from "react";

export default function OwnerPropertiesPage() {
  const [searchText, setSearchText] = useState("");
  const [owner, setOwner] = useState<AuthUser | null>(null);
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const token = getToken();
        if (!token) {
          throw new Error("Missing token");
        }

        const user = await resolveCurrentUser();
        if (!user) {
          throw new Error("Unable to load owner profile");
        }

        setOwner(user);
        const data = await getOwnerProperties(user.id, token);
        setProperties(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load owner properties");
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, []);

  const filtered = useMemo(() => {
    const query = searchText.toLowerCase().trim();
    if (!query) {
      return properties;
    }

    return properties.filter(
      (item) =>
        item.title.toLowerCase().includes(query) || item.location.toLowerCase().includes(query)
    );
  }, [properties, searchText]);

  return (
    <AuthGuard allowedRoles={["OWNER"]}>
      <DashboardShell
        role="OWNER"
        user={owner ?? { id: 0, name: "Owner", email: "", role: "OWNER" }}
        searchText={searchText}
        onSearchChange={setSearchText}
      >
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">My Properties</h1>
          <p className="mt-2 text-sm text-gray-500">
            View and manage your property listings.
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
            <span className="ml-3 text-lg font-medium text-gray-600">Loading your properties...</span>
          </div>
        ) : (
          !error && <PropertyGrid title="" properties={filtered} />
        )}
      </DashboardShell>
    </AuthGuard>
  );
}
