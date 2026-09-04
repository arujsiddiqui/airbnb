import ThingsToKnow from "../../components/ThingsToKnow/ThingsToKnow";
import NearbyPlaces from "../../components/NearbyPlaces/NearbyPlaces";
import CancellationPolicy from "../../components/CancellationPolicy/CancellationPolicy";
import HouseRules from "../../components/HouseRules/HouseRules";
import PropertyInfo from "../../components/PropertyInfo/PropertyInfo";
import BookingCard from "../../components/BookingCard/BookingCard";
import PropertyHeader from "../../components/PropertyHeader/PropertyHeader";
import ReviewForm from "../../components/ReviewForm/ReviewForm";
import ReviewList from "../../components/ReviewList/ReviewList";
import Map from "../../components/Map/Map";
import SimilarProperties from "../../components/SimilarProperties/SimilarProperties";
import Amenities from "../../components/Amenities/Amenities";
import HostCard from "../../components/HostCard/HostCard";
import hosts from "../../data/hosts";
import {
  useContext,
  useMemo,
  useState,
  useEffect,
} from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getAllProperties } from "../../services/propertyService";
import "./Property.css";
import { AuthContext } from "../../context/AuthContext";
import { toast } from "react-toastify";
import { CLEANING_FEE, SERVICE_FEE } from "../../config/pricing";

function Property() {
  const { id } = useParams();
  const { currentUser } = useContext(AuthContext);
  const navigate = useNavigate();

const [property, setProperty] = useState(null);
const [allProperties, setAllProperties] = useState([]);
const [host, setHost] = useState(null);
const [loading, setLoading] = useState(true);


 
  const [checkIn, setCheckIn] = useState("");
const [checkOut, setCheckOut] = useState("");
const [guests, setGuests] = useState(1);
const [refreshReviews, setRefreshReviews] = useState(false);

useEffect(() => {
  const loadProperty = async () => {
    try {
      const data = await getAllProperties();

      setAllProperties(data);

      const found = data.find(
        (item) => item.id === id
      );

      if (!found) return;

      setProperty(found);

      const foundHost = hosts.find(
        (item) => item.id === found.hostId
      );

      setHost(foundHost);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  loadProperty();
}, [id]);

 const nights = useMemo(() => {
  if (!checkIn || !checkOut) return 0;

  const start = new Date(checkIn);
  const end = new Date(checkOut);

  const diff =
    (end.getTime() - start.getTime()) /
    (1000 * 60 * 60 * 24);

  return diff > 0 ? diff : 0;
}, [checkIn, checkOut]);



  if (loading) {
  return <h1>Loading...</h1>;
}

if (!property) {
  return <h1>Property Not Found</h1>;
}

const total =
  property.price * nights +
  CLEANING_FEE +
  SERVICE_FEE;

 
const handleReserve = () => {
  if (!currentUser) {
    toast.error("Please login first.");
    return;
  }

  if (!checkIn || !checkOut) {
    toast.error("Please select dates.");
    return;
  }

  if (nights <= 0) {
    toast.error("Check-out must be after check-in.");
    return;
  }

  
  navigate("/checkout", {
  state: {
    property,
    host,
    checkIn,
    checkOut,
    guests,
    nights,
    total,
    cleaningFee: CLEANING_FEE,
    serviceFee: SERVICE_FEE,
  },
});
 
};
 

  return (
    <div className="property-page">
      {/* LEFT SIDE */}
      <div className="property-main">
        <PropertyHeader property={property} />

       <PropertyInfo property={property} />

<hr style={{ margin: "40px 0" }} />
       {property.superHost && (
<div className="superhost-banner">
⭐ Superhost
</div>
)}

<HostCard host={host}/>
       <Amenities amenities={property.amenities} />
       <hr style={{ margin: "40px 0" }} />

<HouseRules houseRules={property.houseRules} />

<hr style={{ margin: "40px 0" }} />

<CancellationPolicy
  cancellation={property.cancellation}
/>

<NearbyPlaces nearby={property.nearby} />

<ThingsToKnow
  thingsToKnow={property.thingsToKnow}
/>


       <ReviewForm
  propertyId={property.id}
  onReviewAdded={() =>
    setRefreshReviews((prev) => !prev)
  }
/>

<ReviewList
  propertyId={property.id}
  refresh={refreshReviews}
/>

     <SimilarProperties
  properties={allProperties}
  currentId={property.id}
/>  

       {property.latitude && property.longitude && (
  <Map property={property} />
)}
        
      </div>

<BookingCard
  property={property}
  checkIn={checkIn}
  setCheckIn={setCheckIn}
  checkOut={checkOut}
  setCheckOut={setCheckOut}
  guests={guests}
  setGuests={setGuests}
  nights={nights}
  total={total}
  handleReserve={handleReserve}
/>
         
      
    </div>
  );
}

export default Property; 