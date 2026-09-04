import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { AuthContext } from "../../context/AuthContext";
import { addProperty } from "../../services/propertyService";
import { isAdminUser } from "../../config/admin";
import { MAX_NIGHTLY_PRICE } from "../../config/pricing";

import "./AddProperty.css";

function AddProperty() {
  const { currentUser } = useContext(AuthContext);
  const navigate = useNavigate();

 const [formData, setFormData] = useState({
  place: "",
  location: "",
  category: "",

  price: "",

  image1: "",
  image2: "",
  image3: "",
  image4: "",
  image5: "",

  guests: "",
  bedrooms: "",
  bathrooms: "",

  distance: "",
  rating: "4.8",

  amenities: [],

  description: "",

reviews: 0,

latitude: "",

longitude: "",
});

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleAmenity = (amenity) => {
  setFormData((prev) => ({
    ...prev,
    amenities: prev.amenities.includes(amenity)
      ? prev.amenities.filter((item) => item !== amenity)
      : [...prev.amenities, amenity],
  }));
};

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!currentUser) {
      toast.error("Please login first.");
      return;
    }

    if (!isAdminUser(currentUser)) {
      toast.error("Host access is restricted to the site owner.");
      return;
    }

    const enteredPrice = Number(formData.price);

if (!enteredPrice || enteredPrice <= 0 || enteredPrice > MAX_NIGHTLY_PRICE) {
  toast.error(`Price must be between ₹1 and ₹${MAX_NIGHTLY_PRICE.toLocaleString()} per night.`);
  return;
}

if (!formData.image1.trim()) {
  toast.error("Main property image is required.");
  return;
}

if (formData.amenities.length === 0) {
  toast.error("Please select at least one amenity.");
  return;
}

    try {
      setLoading(true);

      await addProperty({
  place: formData.place,
  location: formData.location,
  category: formData.category,

  price: Math.min(MAX_NIGHTLY_PRICE, enteredPrice),

  image: formData.image1,

  images: [
    formData.image1,
    formData.image2,
    formData.image3,
    formData.image4,
    formData.image5,
  ].filter(Boolean),

  guests: Number(formData.guests),
  bedrooms: Number(formData.bedrooms),
  bathrooms: Number(formData.bathrooms),

  distance: formData.distance,
  rating: Number(formData.rating),

  amenities: formData.amenities,

 description: formData.description,

reviews: Math.floor(Math.random() * 300) + 20,

guestFavorite: Number(formData.rating) >= 4.8,

superHost: true,

propertyType:
  formData.category === "Beach"
    ? "Entire Villa"
    : formData.category === "Mountains"
    ? "Cabin"
    : formData.category === "City"
    ? "Apartment"
    : formData.category === "Heritage"
    ? "Heritage Home"
    : "Entire Place",

houseRules: [
  "Check-in after 2 PM",
  "Checkout before 11 AM",
  "No smoking",
  "No parties",
],

nearby: [],

thingsToKnow: [],

cancellation:
  "Free cancellation within 48 hours.",

latitude: formData.latitude,

longitude: formData.longitude,

hostId: currentUser.uid,
  hostName: currentUser.displayName || "Host",
  createdAt: new Date(),
});

      toast.success("Property added successfully!");

setFormData({
  place: "",
  location: "",
  category: "",
  price: "",
  image1: "",
  image2: "",
  image3: "",
  image4: "",
  image5: "",
  guests: "",
  bedrooms: "",
  bathrooms: "",
  distance: "",
  rating: "4.8",
  amenities: [],
 description: "",

reviews: Math.floor(Math.random() * 300) + 20,

latitude: "",

longitude: "",
});

navigate("/host");
    } catch (error) {
      console.log(error);
      toast.error("Failed to add property.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-property-page">
      <div className="add-property-card">
        <h1>Add Property</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="place"
            placeholder="Property Name"
            value={formData.place}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            required
          />

         <select
  name="category"
  value={formData.category}
  onChange={handleChange}
  required
>
  <option value="">Choose Category</option>
<option value="Beach">🏖 Beach</option>
<option value="Mountains">🏔 Mountains</option>
<option value="City">🏙 City</option>
<option value="Lake">🌊 Lake</option>
<option value="Camping">🏕 Camping</option>
<option value="Forest">🌲 Forest</option>
<option value="Heritage">🏰 Heritage</option>
<option value="Snow">❄ Snow</option>
<option value="Island">🏝 Island</option>
<option value="Countryside">🏡 Countryside</option>
</select>

          <input
            type="number"
            name="price"
            placeholder="Price per Night (max ₹3,000)"
            min="1"
            max={MAX_NIGHTLY_PRICE}
            value={formData.price}
            onChange={handleChange}
            required
          />

         <input
  type="text"
  name="image1"
 placeholder="🏡 Main Property Photo URL"
  value={formData.image1}
  onChange={handleChange}
  required
/>

<input
  type="text"
  name="image2"
  placeholder="🛏 Bedroom Photo URL"
  value={formData.image2}
  onChange={handleChange}
/>

<input
  type="text"
  name="image3"
  placeholder="🛋 Living Room Photo URL"
  value={formData.image3}
  onChange={handleChange}
/>

<input
  type="text"
  name="image4"
  placeholder="🍽 Kitchen Photo URL"
  value={formData.image4}
  onChange={handleChange}
/>

<input
  type="text"
  name="image5"
  placeholder="🌅 Balcony / View Photo URL"
  value={formData.image5}
  onChange={handleChange}
/>

          <input
            type="number"
            name="guests"
            placeholder="Guests"
            value={formData.guests}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="bedrooms"
            placeholder="Bedrooms"
            value={formData.bedrooms}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="bathrooms"
            placeholder="Bathrooms"
            value={formData.bathrooms}
            onChange={handleChange}
            required
          />

          <input
  type="text"
  name="distance"
  placeholder="Distance (e.g. 200m from beach)"
  value={formData.distance}
  onChange={handleChange}
/>

<input
  type="number"
  step="0.1"
  min="1"
  max="5"
  name="rating"
  value={formData.rating}
  onChange={handleChange}
/>

<h3>Choose Amenities</h3>

<div className="amenities-grid">
  {[
"WiFi",
"Pool",
"Kitchen",
"Parking",
"TV",
"Air Conditioning",
"Washing Machine",
"Workspace",
"Balcony",
"Fireplace",
"Hot Tub",
"Gym",
"BBQ Grill",
"Breakfast",
"Beach View",
"Mountain View",
"Garden",
"Pet Friendly",
"Elevator",
"EV Charger"
]
    
    
  .map((item) => (
    <label key={item}>
      <input
        type="checkbox"
        checked={formData.amenities.includes(item)}
        onChange={() => handleAmenity(item)}
      />
      {item}
    </label>
  ))}
</div>

          <textarea
            rows="5"
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <div className="form-buttons">
            <button
              type="button"
              className="cancel-btn"
              onClick={() => navigate("/host")}
              disabled={loading}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-btn"
              disabled={loading}
            >
              {loading ? "Saving..." : "Save Property"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddProperty;