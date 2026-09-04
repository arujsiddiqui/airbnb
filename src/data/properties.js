import goa1 from "../assets/goa1.jpg";
import goa2 from "../assets/goa2.jpg";
import goa3 from "../assets/goa3.jpg";
import goa4 from "../assets/goa4.jpg";
import goa5 from "../assets/goa5.jpg";

import manali1 from "../assets/manali1.jpg";
import manali2 from "../assets/manali2.jpg";
import manali3 from "../assets/manali3.jpg";
import manali4 from "../assets/manali4.jpg";
import manali5 from "../assets/manali5.jpg";

import mumbai1 from "../assets/mumbai1.jpg";
import mumbai2 from "../assets/mumbai2.jpg";
import mumbai3 from "../assets/mumbai3.jpg";
import mumbai4 from "../assets/mumbai4.jpg";
import mumbai5 from "../assets/mumbai5.jpg";

import kerala1 from "../assets/kerala1.jpg";
import kerala2 from "../assets/kerala2.jpg";
import kerala3 from "../assets/kerala3.jpg";
import kerala4 from "../assets/kerala4.jpg";
import kerala5 from "../assets/kerala5.jpg";

import jaipur1 from "../assets/jaipur1.jpg";
import jaipur2 from "../assets/jaipur2.jpg";
import jaipur3 from "../assets/jaipur3.jpg";
import jaipur4 from "../assets/jaipur4.jpg";
import jaipur5 from "../assets/jaipur5.jpg";

import kashmir1 from "../assets/kashmir1.jpg";
import kashmir2 from "../assets/kashmir2.jpg";
import kashmir3 from "../assets/kashmir3.jpg";
import kashmir4 from "../assets/kashmir4.jpg";
import kashmir5 from "../assets/kashmir5.jpg";

const properties = [
  {
    id: 1,
    place: "Goa",
    category: "Beach",
    distance: "500 km away",
    price: 1350,
    rating: 4.9,
    image: goa1,
    images: [goa1, goa2, goa3, goa4, goa5],
    guests: 4,
    bedrooms: 2,
    bathrooms: 2,
    description:
      "Relax in this luxurious beachside villa featuring a private pool, breathtaking ocean views, modern interiors, high-speed Wi-Fi, and easy access to Goa's famous beaches.",
      amenities: [
        "Beach Access",
        "Infinity Pool",
        "Ocean View",
        "Free Wi-Fi",
        "Kitchen",
        "BBQ Grill",
        "Free Parking",
        "Air Conditioning",
      ],

    hostId: 1,
    location: {
  lat: 15.2993,
  lng: 74.1240,
},
  },

  {
    id: 2,
    place: "Manali",
    category: "Mountains",
    distance: "850 km away",
    price: 1150,
    rating: 4.8,
    image: manali1,
    images: [manali1, manali2, manali3, manali4, manali5],
    guests: 5,
    bedrooms: 3,
    bathrooms: 2,
    description:
          "Enjoy a peaceful mountain getaway surrounded by snow-capped peaks, cozy wooden interiors, a fireplace, and spectacular valley views.",
          amenities: [
      "Mountain View",
      "Fireplace",
      "Free Wi-Fi",
      "Kitchen",
      "Free Parking",
      "Hot Water",
      "Balcony",
      "Heater",
    ],
      hostId: 2,
      location: {
  lat: 32.2396,
  lng: 77.1887,
},
  },

  {
    id: 3,
    place: "Mumbai",
    category: "City",
    distance: "200 km away",
    price: 1850,
    rating: 4.7,
    image: mumbai1,
    images: [mumbai1, mumbai2, mumbai3, mumbai4, mumbai5],
    guests: 3,
    bedrooms: 2,
    bathrooms: 2,
    description:
      "Experience luxury in the heart of Mumbai with a rooftop pool, elegant rooms, city skyline views, premium dining, and quick access to popular attractions.",
      amenities: [
  "City View",
  "Gym",
  "Swimming Pool",
  "Free Wi-Fi",
  "Smart TV",
  "Kitchen",
  "Air Conditioning",
  "Free Parking",
],
      hostId: 3,
      location: {
  lat: 19.0760,
  lng: 72.8777,
},
  },

  {
    id: 4,
    place: "Kerala",
    category: "Lake",
    distance: "700 km away",
    price: 1650,
    rating: 4.9,
    image: kerala1,
    images: [kerala1, kerala2, kerala3, kerala4, kerala5],
    guests: 4,
    bedrooms: 2,
    bathrooms: 2,
    description:
      "Stay beside Kerala's beautiful backwaters in a peaceful resort offering lush greenery, boating experiences, spa treatments, and authentic local cuisine.",
      amenities: [
  "Backwater View",
  "Boat Ride",
  "Spa",
  "Garden",
  "Kitchen",
  "Free Wi-Fi",
  "Breakfast",
  "Air Conditioning",
],
      hostId: 4,
      location: {
  lat: 10.8505,
  lng: 76.2711,
},
  },

  {
    id: 5,
    place: "Jaipur",
    category: "Heritage",
    distance: "1200 km away",
    price: 1300,
    rating: 4.8,
    image: jaipur1,
    images: [jaipur1, jaipur2, jaipur3, jaipur4, jaipur5],
    guests: 6,
    bedrooms: 3,
    bathrooms: 3,
    description:
      "Live like royalty in this heritage palace hotel with traditional Rajasthani architecture, cultural performances, spacious rooms, and royal hospitality.",
      amenities: [
  "Heritage Palace",
  "Royal Dining",
  "Swimming Pool",
  "Free Wi-Fi",
  "Garden",
  "Free Parking",
  "Air Conditioning",
  "Breakfast",
],
      hostId: 5,
      location: {
  lat: 26.9124,
  lng: 75.7873,
},
  },

  {
    id: 6,
    place: "Kashmir",
    category: "Snow",
    distance: "900 km away",
    price: 1400,
    rating: 4.9,
    image: kashmir1,
    images: [kashmir1, kashmir2, kashmir3, kashmir4, kashmir5],
    guests: 4,
    bedrooms: 2,
    bathrooms: 2,
    description:
      "Wake up to breathtaking Himalayan views in this charming cottage surrounded by snow-covered mountains, pine forests, and peaceful lakes.",
      amenities: [
  "Mountain View",
  "Fireplace",
  "Heater",
  "Hot Water",
  "Free Wi-Fi",
  "Kitchen",
  "Hiking Trails",
  "Free Parking",
],
      hostId: 6,
      location: {
  lat: 34.0837,
  lng: 74.7973,
},
  }
];

export default properties;