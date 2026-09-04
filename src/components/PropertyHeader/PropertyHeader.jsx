import Gallery from "../Gallery/Gallery";
import {
  FaStar,
  FaUserFriends,
  FaBed,
  FaBath,
} from "react-icons/fa";

function PropertyHeader({ property }) {
  return (
    <>
      <h1>{property.place}</h1>

      {property.images?.length ? (
        <Gallery key={property.id} property={property} />
      ) : (
        <img
          src={property.image}
          alt={property.place}
          style={{
            width: "100%",
            borderRadius: "20px",
            maxHeight: "500px",
            objectFit: "cover",
          }}
        />
      )}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "15px",
          marginTop: "20px",
          flexWrap: "wrap",
        }}
      >
        <h2
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            margin: 0,
          }}
        >
          <FaStar color="gold" />

          {property.rating}

          {property.reviews && (
            <span
              style={{
                fontSize: "18px",
                color: "#666",
              }}
            >
              ({property.reviews} reviews)
            </span>
          )}
        </h2>

        {property.guestFavorite && (
          <span className="guest-badge">
            🏆 Guest Favourite
          </span>
        )}
      </div>

      <p
        style={{
          color: "gray",
          fontSize: "18px",
        }}
      >
        {property.distance}
      </p>

      <div
        style={{
          display: "flex",
          gap: "30px",
          margin: "20px 0",
          fontSize: "18px",
        }}
      >
        <span>
          <FaUserFriends /> {property.guests} Guests
        </span>

        <span>
          <FaBed /> {property.bedrooms} Bedrooms
        </span>

        <span>
          <FaBath /> {property.bathrooms} Bathrooms
        </span>
      </div>

      <h2>
        ₹{property.price.toLocaleString()} / night
      </h2>

      <hr style={{ margin: "30px 0" }} />
    </>
  );
}

export default PropertyHeader;