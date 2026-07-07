"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getProperty } from "@/lib/api";
import { Property, Role } from "@/lib/types";
import { getClaims } from "@/lib/auth";

export default function PropertyDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [userRole, setUserRole] = useState<Role | null>(null);

  const id = params.id as string;

  useEffect(() => {
    const claims = getClaims();
    if (claims) {
      setUserRole(claims.role as Role);
    }
  }, []);

  useEffect(() => {
    async function loadProperty() {
      try {
        setLoading(true);
        const data = await getProperty(Number(id));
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

  if (loading) return <div style={{ padding: "40px", textAlign: "center" }}>Loading...</div>;
  if (error || !property) return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <p className="error" style={{ maxWidth: "400px", margin: "0 auto" }}>{error || "Property not found"}</p>
      <button onClick={() => router.push("/")} className="btn-secondary" style={{ marginTop: "16px" }}>Go Home</button>
    </div>
  );

  return (
    <div style={{ maxWidth: "800px", margin: "40px auto", padding: "0 20px" }}>
      <button onClick={() => router.back()} className="btn-secondary" style={{ marginBottom: "20px" }}>? Back</button>
      
      <div className="card">
        <h1 style={{ margin: "0 0 8px", fontSize: "24px" }}>{property.title}</h1>
        <p className="muted" style={{ margin: "0 0 16px" }}>{property.location}</p>
        
        <div style={{ marginBottom: "24px", display: "grid", gap: "8px" }}>
          <div><strong>Price:</strong> ?{property.pricePerDay} / day</div>
          <div><strong>Status:</strong> {property.available ? "Available" : "Booked"}</div>
          <div><strong>Property ID:</strong> #{property.id}</div>
          <div><strong>Owner ID:</strong> #{property.ownerId}</div>
        </div>

        <div style={{ marginBottom: "24px" }}>
          <h2 className="section-title" style={{ fontSize: "18px" }}>Description</h2>
          <p style={{ lineHeight: "1.6", margin: 0 }}>{property.description}</p>
        </div>

        <div className="row">
          {userRole === "OWNER" ? (
            <button 
              onClick={() => router.push("/owner/properties/update?id=" + property.id)}
              className="btn"
            >
              Manage Property
            </button>
          ) : property.available ? (
            <button 
              onClick={() => router.push("/properties/" + property.id + "/book")}
              className="btn"
            >
              Book / Contact
            </button>
          ) : (
            <button disabled className="btn">
              Not Available
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
