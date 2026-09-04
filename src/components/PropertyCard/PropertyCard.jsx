import { Link } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import "./PropertyCard.css";
import { FaHeart, FaStar } from "react-icons/fa";
import { toast } from "react-toastify";
import { AuthContext } from "../../context/AuthContext";

import {
  addToWishlist,
  removeFromWishlist,
  getWishlist,
} from "../../services/wishlistService";

function PropertyCard({ property, onRemove }) {
  const { currentUser } = useContext(AuthContext);

  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const loadWishlist = async () => {
      if (!currentUser) return;

      try {
        const wishlist = await getWishlist(currentUser.uid);

        const exists = wishlist.some(
          (item) => item.id === property.id
        );

        setLiked(exists);
      } catch (error) {
        console.log(error);
      }
    };

    loadWishlist();
  }, [currentUser, property.id]);

  const handleWishlist = async (e) => {
    e.preventDefault();

    if (!currentUser) {
      toast.error("Please login first.");
      return;
    }

    try {
      if (liked) {
        await removeFromWishlist(
          currentUser.uid,
          property.id
        );

        setLiked(false);

        if (onRemove) {
          onRemove(property.id);
        }
      } else {
        await addToWishlist(
          currentUser.uid,
          property
        );

        setLiked(true);
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong.");
    }
  };

  const propertyImage =
    property.images?.[0] || property.image;

  const rating = property.rating || "New";

  const isGuestFavorite =
    property.guestFavorite;

  const categoryIcons = {
    Beach: "🏖 Beach",
    Mountains: "🏔 Mountains",
    City: "🏙 City",
    Lake: "🌊 Lake",
    Heritage: "🏰 Heritage",
    Snow: "❄ Snow",
    Forest: "🌲 Forest",
    Camping: "🏕 Camping",
    Island: "🏝 Island",
    Countryside: "🏡 Countryside",
  };

  return (
    <Link
      to={`/property/${property.id}`}
      style={{
        textDecoration: "none",
        color: "inherit",
      }}
    >
      <div className="property-card">
        <div className="image-container">
          <img
            src={propertyImage}
            alt={property.place}
          />

          {property.category && (
            <div className="category-badge">
              {categoryIcons[property.category] ||
                property.category}
            </div>
          )}

          {isGuestFavorite && (
            <div className="favorite-badge">
              🏆 Guest Favourite
            </div>
          )}

          <button
            className="heart-btn"
            onClick={handleWishlist}
          >
            <FaHeart
              color={liked ? "#ff385c" : "#444"}
            />
          </button>
        </div>

        <div className="property-info">
          <div className="top">
            <h3>{property.place}</h3>

            <span className="rating">
              <FaStar color="gold" />
              {rating}

              {property.reviews && (
                <small>
                  {" "}
                  ({property.reviews})
                </small>
              )}
            </span>
          </div>

          <p>
            {property.location ||
              property.distance ||
              "Beautiful stay"}
          </p>

          {property.superHost && (
            <p className="super-host">
              ⭐ Superhost
            </p>
          )}

          <p className="property-type">
            {property.propertyType ||
              "Entire Place"}
          </p>

          <h4>
            ₹
            {Number(
              property.price || 0
            ).toLocaleString()}
            <span> / night</span>
          </h4>
        </div>
      </div>
    </Link>
  );
}

export default PropertyCard;