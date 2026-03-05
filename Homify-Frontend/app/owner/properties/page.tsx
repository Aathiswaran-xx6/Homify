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
        {loading ? <p className="muted">Loading your properties...</p> : null}
        {error ? <p className="error">{error}</p> : null}
        {!loading && !error ? <PropertyGrid title="My Properties" properties={filtered} /> : null}
      </DashboardShell>
    </AuthGuard>
  );
}
