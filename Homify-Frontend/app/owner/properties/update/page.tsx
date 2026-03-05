"use client";

import AuthGuard from "@/components/AuthGuard";
import DashboardShell from "@/components/DashboardShell";
import { getOwnerProperties, patchProperty } from "@/lib/api";
import { getToken, resolveCurrentUser } from "@/lib/auth";
import { AuthUser, Property } from "@/lib/types";
import { FormEvent, useEffect, useMemo, useState } from "react";

export default function UpdatePropertyPage() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [properties, setProperties] = useState<Property[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [searchText, setSearchText] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [pricePerMonth, setPricePerMonth] = useState("");
  const [available, setAvailable] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const token = getToken();
        if (!token) {
          throw new Error("Missing token");
        }

        const currentUser = await resolveCurrentUser();
        if (!currentUser) {
          throw new Error("Unable to load owner profile");
        }

        setUser(currentUser);
        const ownerProperties = await getOwnerProperties(currentUser.id, token);
        setProperties(ownerProperties);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load properties");
      }
    };

    void load();
  }, []);

  const selectedProperty = useMemo(
    () => properties.find((item) => item.id === selectedId) ?? null,
    [properties, selectedId]
  );

  useEffect(() => {
    if (!selectedProperty) {
      return;
    }

    setTitle(selectedProperty.title);
    setDescription(selectedProperty.description);
    setLocation(selectedProperty.location);
    setPricePerMonth(String(selectedProperty.pricePerMonth));
    setAvailable(selectedProperty.available);
  }, [selectedProperty]);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!selectedId) {
      setError("Please select a property first.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const token = getToken();
      if (!token) {
        throw new Error("Missing token");
      }

      const updated = await patchProperty(
        selectedId,
        {
          title,
          description,
          location,
          pricePerMonth: Number(pricePerMonth),
          available,
        },
        token
      );

      setProperties((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
      setSuccess("Property updated successfully.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update property");
    } finally {
      setLoading(false);
    }
  };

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
    <AuthGuard allowedRoles={["OWNER"]}>
      <DashboardShell
        role="OWNER"
        user={user ?? { id: 0, name: "Owner", email: "", role: "OWNER" }}
        searchText={searchText}
        onSearchChange={setSearchText}
      >
        <section className="card" style={{ marginBottom: 14 }}>
          <h2 className="section-title">Update Property</h2>
          <div className="field">
            <label htmlFor="property-select">Select Property</label>
            <select
              id="property-select"
              value={selectedId ?? ""}
              onChange={(event) => setSelectedId(Number(event.target.value))}
            >
              <option value="" disabled>
                Choose your property
              </option>
              {filtered.map((property) => (
                <option key={property.id} value={property.id}>
                  {property.title} - {property.location}
                </option>
              ))}
            </select>
          </div>

          {error ? <p className="error">{error}</p> : null}
          {success ? <p className="success">{success}</p> : null}

          <form onSubmit={onSubmit} className="inline-form">
            <div className="field">
              <label htmlFor="title">Title</label>
              <input id="title" value={title} onChange={(event) => setTitle(event.target.value)} required />
            </div>

            <div className="field">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="location">Location</label>
              <input
                id="location"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="price">Price Per Month</label>
              <input
                id="price"
                type="number"
                value={pricePerMonth}
                onChange={(event) => setPricePerMonth(event.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="available">Availability</label>
              <select
                id="available"
                value={available ? "true" : "false"}
                onChange={(event) => setAvailable(event.target.value === "true")}
              >
                <option value="true">Available</option>
                <option value="false">Booked</option>
              </select>
            </div>

            <button type="submit" className="btn" disabled={loading}>
              {loading ? "Updating..." : "Update Property"}
            </button>
          </form>
        </section>
      </DashboardShell>
    </AuthGuard>
  );
}
