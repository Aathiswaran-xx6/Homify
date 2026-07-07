"use client";

import AuthGuard from "@/components/AuthGuard";
import DashboardShell from "@/components/DashboardShell";
import { createProperty } from "@/lib/api";
import { getToken, resolveCurrentUser } from "@/lib/auth";
import { AuthUser } from "@/lib/types";
import { FormEvent, useEffect, useState } from "react";

export default function AddPropertyPage() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [searchText, setSearchText] = useState("");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [pricePerDay, setPricePerMonth] = useState("");
  const [available, setAvailable] = useState(true);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const load = async () => {
      const currentUser = await resolveCurrentUser();
      setUser(currentUser);
    };

    void load();
  }, []);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const token = getToken();
      if (!token) {
        throw new Error("Missing token");
      }

      await createProperty(
        {
          title,
          description,
          location,
          pricePerDay: Number(pricePerDay),
          available,
        },
        token
      );

      setSuccess("Property added successfully.");
      setTitle("");
      setDescription("");
      setLocation("");
      setPricePerMonth("");
      setAvailable(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create property");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthGuard allowedRoles={["OWNER"]}>
      <DashboardShell
        role="OWNER"
        user={user ?? { id: 0, name: "Owner", email: "", role: "OWNER" }}
        searchText={searchText}
        onSearchChange={setSearchText}
      >
        <div className="form-centered-container">
          <section className="form-card">
            <h2 className="section-title">Add Property</h2>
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
              <label htmlFor="price">price per day</label>
              <input
                id="price"
                type="number"
                value={pricePerDay}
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
              {loading ? "Saving..." : "Add Property"}
            </button>
          </form>
        </section>
        </div>
      </DashboardShell>
    </AuthGuard>
  );
}
