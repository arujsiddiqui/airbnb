import {
  FaWifi,
  FaCar,
  FaSwimmingPool,
  FaSnowflake,
  FaTv,
  FaFire,
  FaDog,
  FaUtensils,
  FaWater,
  FaMountain,
  FaTree,
  FaSpa,
  FaDumbbell,
  FaCoffee,
  FaHome,
} from "react-icons/fa";

import "./Amenities.css";

const amenityDetails = {
  "Free Wi-Fi": {
    icon: <FaWifi />,
    description: "High-speed internet available throughout the property.",
  },

  "Free Parking": {
    icon: <FaCar />,
    description: "Private parking space available at no extra cost.",
  },

  "Swimming Pool": {
    icon: <FaSwimmingPool />,
    description: "Take a refreshing swim whenever you like.",
  },

  "Infinity Pool": {
    icon: <FaSwimmingPool />,
    description: "Relax with breathtaking views from the infinity pool.",
  },

  Kitchen: {
    icon: <FaUtensils />,
    description: "Fully equipped kitchen with modern appliances.",
  },

  "Air Conditioning": {
    icon: <FaSnowflake />,
    description: "Stay cool and comfortable throughout your stay.",
  },

  "Smart TV": {
    icon: <FaTv />,
    description: "Enjoy Netflix and other entertainment services.",
  },

  Fireplace: {
    icon: <FaFire />,
    description: "Perfect for cozy evenings during colder nights.",
  },

  "Pet Friendly": {
    icon: <FaDog />,
    description: "Your furry friends are always welcome here.",
  },

  "Beach Access": {
    icon: <FaWater />,
    description: "Walk directly to the beach within minutes.",
  },

  "Ocean View": {
    icon: <FaWater />,
    description: "Wake up to stunning panoramic ocean views.",
  },

  "Mountain View": {
    icon: <FaMountain />,
    description: "Enjoy breathtaking mountain scenery from your room.",
  },

  "Backwater View": {
    icon: <FaWater />,
    description: "Relax while overlooking Kerala's beautiful backwaters.",
  },

  Garden: {
    icon: <FaTree />,
    description: "Peaceful garden with plenty of greenery.",
  },

  Spa: {
    icon: <FaSpa />,
    description: "Rejuvenate yourself with relaxing spa treatments.",
  },

  Gym: {
    icon: <FaDumbbell />,
    description: "Fully equipped fitness center available for guests.",
  },

  Breakfast: {
    icon: <FaCoffee />,
    description: "Fresh complimentary breakfast served every morning.",
  },

  "Boat Ride": {
    icon: <FaWater />,
    description: "Enjoy a scenic boat ride during your stay.",
  },

  Balcony: {
    icon: <FaHome />,
    description: "Private balcony with beautiful outdoor views.",
  },

  Heater: {
    icon: <FaFire />,
    description: "Keeps every room warm during chilly weather.",
  },

  "Hot Water": {
    icon: <FaFire />,
    description: "24/7 hot water available in all bathrooms.",
  },

  "BBQ Grill": {
    icon: <FaFire />,
    description: "Perfect for outdoor barbecue evenings with family.",
  },

  "Royal Dining": {
    icon: <FaUtensils />,
    description: "Experience authentic royal dining and local cuisine.",
  },

  "Heritage Palace": {
    icon: <FaHome />,
    description: "Stay in a beautifully restored historic palace.",
  },

  "Hiking Trails": {
    icon: <FaMountain />,
    description: "Easy access to nearby hiking and nature trails.",
  },

  "City View": {
    icon: <FaHome />,
    description: "Enjoy beautiful skyline views from the property.",
  },
};

function Amenities({ amenities }) {
  return (
    <div className="amenities">
      <h2>What this place offers</h2>

      <div className="amenities-grid">
        {amenities.map((item, index) => (
          <div className="amenity-card" key={index}>
            <div className="amenity-icon">
              {amenityDetails[item]?.icon || <FaHome />}
            </div>

            <div>
              <h3>{item}</h3>
              <p>
                {amenityDetails[item]?.description ||
                  "Enjoy this amenity during your stay."}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Amenities;