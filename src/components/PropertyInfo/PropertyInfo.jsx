function PropertyInfo({ property }) {
  return (
    <>
      <h2>About this place</h2>

      <p
        style={{
          fontSize: "18px",
          lineHeight: "1.8",
          color: "#555",
        }}
      >
        {property.description}
      </p>

      <hr style={{ margin: "40px 0" }} />

      <h2>Property Details</h2>

      <div className="property-details">
        <p>
          <strong>Property Type:</strong>{" "}
          {property.propertyType}
        </p>

        <p>
          <strong>Category:</strong>{" "}
          {property.category}
        </p>

        <p>
          <strong>Location:</strong>{" "}
          {property.location}
        </p>
      </div>
    </>
  );
}

export default PropertyInfo;