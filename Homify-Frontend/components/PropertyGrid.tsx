import { Property } from "@/lib/types";

interface PropertyGridProps {
  title: string;
  properties: Property[];
}

export default function PropertyGrid({ title, properties }: PropertyGridProps) {
  return (
    <section>
      <h2 className="section-title">{title}</h2>
      {properties.length === 0 ? (
        <p className="muted">No properties found.</p>
      ) : (
        <div className="grid">
          {properties.map((property) => (
            <article key={property.id} className="card">
              <h3>{property.title}</h3>
              <p className="muted">{property.description}</p>
              <p>
                <strong>Location:</strong> {property.location}
              </p>
              <p>
                <strong>Price:</strong> ₹{property.pricePerMonth}/month
              </p>
              <p>
                <strong>Status:</strong> {property.available ? "Available" : "Booked"}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
