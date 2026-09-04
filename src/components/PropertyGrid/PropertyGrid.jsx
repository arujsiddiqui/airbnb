import PropertyCard from "../PropertyCard/PropertyCard";

function PropertyGrid({ properties }) {
  if (properties.length === 0) {
    return (
      <div className="no-results">
        <h2>🔍 No stays found</h2>

        <p>
          Try changing your search or selecting another category.
        </p>
      </div>
    );
  }

  return (
    <div className="properties-container">
      {properties.map((property) => (
        <PropertyCard
          key={property.id}
          property={property}
        />
      ))}
    </div>
  );
}

export default PropertyGrid;