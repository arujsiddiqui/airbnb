import { FaCheckCircle } from "react-icons/fa";
import {
  useNavigate,
  useLocation,
  Navigate,
} from "react-router-dom";
import "./BookingSuccess.css";

function BookingSuccess() {
  const navigate = useNavigate();
  const location = useLocation();

  if (!location.state) {
    return <Navigate to="/" replace />;
  }

  const {
    id,
    property,
    checkIn,
    checkOut,
    guests,
    nights,
    total,
  } = location.state;

  return (
    <div className="booking-success">
      <div className="success-card">
        <FaCheckCircle className="success-icon" />

        <h1>Booking Confirmed!</h1>

        <p className="success-message">
          Your reservation has been confirmed successfully.
        </p>

        {/* Property Details */}
        <div className="success-property">
          <img
            src={property.image}
            alt={property.place}
          />

          <div className="success-property-info">
            <h3>{property.place}</h3>

            <p>⭐ {property.rating}</p>

            <p>
              📅 {checkIn} → {checkOut}
            </p>

            <p>
              🌙 {nights} Night{nights > 1 ? "s" : ""}
            </p>

            <p>
              👤 {guests} Guest{guests > 1 ? "s" : ""}
            </p>

            <p>
              💰 Total Paid: ₹{total.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Booking ID */}
        <div className="booking-id">
          <span>Booking ID</span>
          <strong>{id}</strong>
        </div>

        {/* Email */}
        <div className="email-box">
          📧 A confirmation email has been sent to your registered email address.
        </div>

        {/* Buttons */}
        <div className="success-buttons">
          <button
            className="trip-btn"
            onClick={() => navigate("/mytrips")}
          >
            Go to My Trips
          </button>

          <button
            className="home-btn"
            onClick={() => navigate("/")}
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookingSuccess;