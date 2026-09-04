import PropertyCard from "../PropertyCard/PropertyCard";
import "./SimilarProperties.css";

function SimilarProperties({ properties, currentId }) {
  const similar = properties
    .filter((property) => property.id !== currentId)
    .slice(0, 3);

  return (
    <div className="similar-properties">
      <h2>More places you'll love</h2>

      <div className="similar-grid">
        {similar.map((property) => (
          <PropertyCard
            key={property.id}
            property={property}
          />
        ))}
      </div>
    </div>
  );
}

export default SimilarProperties;