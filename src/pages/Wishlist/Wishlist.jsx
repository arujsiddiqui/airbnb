import { useContext, useEffect, useState } from "react";
import "./Wishlist.css";

import { AuthContext } from "../../context/AuthContext";
import { getWishlist } from "../../services/wishlistService";
import PropertyCard from "../../components/PropertyCard/PropertyCard";

function Wishlist() {
  const { currentUser } = useContext(AuthContext);

  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const loadWishlist = async () => {
      if (!currentUser) return;

      const data = await getWishlist(currentUser.uid);

      setWishlist(data);
    };

    loadWishlist();
  }, [currentUser]);

  // Remove card from screen instantly
  const handleRemove = (propertyId) => {
    setWishlist((prevWishlist) =>
      prevWishlist.filter(
        (property) => property.id !== propertyId
      )
    );
  };

  return (
    <div className="wishlist-container">
      <h1>❤️ My Wishlist</h1>

      {wishlist.length === 0 ? (
        <h2>No properties in your wishlist.</h2>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onRemove={handleRemove}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;