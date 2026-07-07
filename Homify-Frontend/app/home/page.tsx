"use client";

//temp temp temp
//temp temp temp

import AuthGuard from "@/components/AuthGuard";
import DashboardShell from "@/components/DashboardShell";
import PropertyGrid from "@/components/PropertyGrid";
import { getAllProperties } from "@/lib/api";
import { getToken, resolveCurrentUser } from "@/lib/auth";
import { Property } from "@/lib/types";
import { useEffect, useMemo, useState } from "react";

export default function HomePage() {
  const [searchText, setSearchText] = useState("");
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [userName, setUserName] = useState("User");
  const [userEmail, setUserEmail] = useState("");
  const [userId, setUserId] = useState<number>(0);

  useEffect(() => {
    const load = async () => {
      try {
        const token = getToken();
        if (!token) {
          throw new Error("Missing token");
        }

        const user = await resolveCurrentUser();
        if (!user) {
          throw new Error("Unable to load user");
        }

        setUserName(user.name);
        setUserEmail(user.email);
        setUserId(user.id);

        const data = await getAllProperties(token);
        setProperties(data.filter((item) => item.available));
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load properties");
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, []);

  const filtered = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    if (!query) {
      return properties;
    }

    return properties.filter(
      (item) =>
        item.title.toLowerCase().includes(query) || item.location.toLowerCase().includes(query)
    );
  }, [properties, searchText]);

  return (
    <AuthGuard allowedRoles={["USER"]}>
      <DashboardShell
        role="USER"
        user={{ id: userId, name: userName, email: userEmail, role: "USER" }}
        searchText={searchText}
        onSearchChange={setSearchText}
      >
        {loading ? <p className="muted">Loading properties...</p> : null}
        {error ? <p className="error">{error}</p> : null}
        {!loading && !error ? <PropertyGrid title="Available Properties" properties={filtered} /> : null}
      </DashboardShell>
    </AuthGuard>
  );
}
