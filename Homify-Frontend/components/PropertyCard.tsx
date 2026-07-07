import { Property } from "@/lib/types";
import Link from "next/link";

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <div className="card" style={{ display: "flex", flexDirection: "column", gap: "8px", height: "100%" }}>
      <h3 style={{ margin: "0", fontSize: "18px" }}>{property.title}</h3>
      <p style={{ margin: "0", color: "#475569", fontSize: "14px" }}>{property.location}</p>
      <p style={{ margin: "0 0 8px", fontSize: "14px", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{property.description}</p>
      
      <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <p style={{ margin: 0, fontWeight: "600" }}>₹{property.pricePerDay} / day</p>
        <span style={{ fontSize: "14px", color: property.available ? "#166534" : "#b91c1c", fontWeight: "bold" }}>
            {property.available ? "Available" : "Booked"}
        </span>
      </div>

      <div className="row" style={{ marginTop: "12px" }}>
        <Link href={`/properties/${property.id}`} style={{ flex: 1, textDecoration: "none" }}>
          <button className="btn-secondary" style={{ width: "100%" }}>View Details</button>
        </Link>
        {property.available && (
          <Link href={`/properties/${property.id}/book`} style={{ flex: 1, textDecoration: "none" }}>
            <button className="btn" style={{ width: "100%" }}>Book Now</button>
          </Link>
        )}
      </div>
    </div>
  );
}