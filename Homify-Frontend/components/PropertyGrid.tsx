import { Property } from "@/lib/types";
import PropertyCard from "./PropertyCard";

interface PropertyGridProps {
  title: string;
  properties: Property[];
}

export default function PropertyGrid({ title, properties }: PropertyGridProps) {
  return (
    <section>
      {title && <h2 className="section-title">{title}</h2>}
      {properties.length === 0 ? (
        <div className="card" style={{ textAlign: "center", color: "#475569" }}>
          No properties found.
        </div>
      ) : (
        <div className="grid">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      )}
    </section>
  );
}