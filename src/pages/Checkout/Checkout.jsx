import {
  useLocation,
  Navigate,
  useNavigate,
} from "react-router-dom";

import {
  FaStar,
  FaMapMarkerAlt,
  FaBed,
  FaUserFriends,
  FaBath,
  FaArrowLeft,
  FaCheckCircle,
  FaRegCircle,
} from "react-icons/fa";

import "./Checkout.css";

function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();

  if (!location.state) {
    return <Navigate to="/" replace />;
  }

  const {
    property,
    host,
    checkIn,
    checkOut,
    guests,
    nights,
    total,
    cleaningFee,
    serviceFee,
  } = location.state;

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

    const handleContinuePayment = () => {
  navigate("/payment", {
    state: {
      property,
      host,
      checkIn,
      checkOut,
      guests,
      nights,
      total,
      cleaningFee,
      serviceFee,
    },
  });
};

  return (
    <div className="checkout">
      <div className="checkout-left">

        {/* Back Button */}
        <button
          className="back-btn"
          onClick={() => navigate(-1)}
        >
          <FaArrowLeft />
          Back to Property
        </button>

        <h1>Review and Pay</h1>

        {/* Progress */}
        <div className="checkout-progress">

          <div className="step active">
            <FaCheckCircle />
            <span>Booking</span>
          </div>

          <div className="progress-line"></div>

          <div className="step">
            <FaRegCircle />
            <span>Payment</span>
          </div>

          <div className="progress-line"></div>

          <div className="step">
            <FaRegCircle />
            <span>Confirmation</span>
          </div>

        </div>

        {/* Property Card */}
        <div className="checkout-card">

          <img
            src={property.image}
            alt={property.place}
          />

          <div className="checkout-content">

            <h2>{property.place}</h2>

            <p className="checkout-type">
              Entire home hosted by {host?.name || "Superhost"}
            </p>

            <p>
              <FaStar
                style={{
                  color: "#ffb400",
                  marginRight: "6px",
                }}
              />
              {property.rating}
            </p>

            <p>
              <FaMapMarkerAlt
                style={{
                  color: "#ff385c",
                  marginRight: "6px",
                }}
              />
              {property.place}, India
            </p>

            <p>
              📅 {formatDate(checkIn)} – {formatDate(checkOut)}
            </p>

            <p>
              <FaBed style={{ marginRight: "6px" }} />
              {nights} Night{nights > 1 ? "s" : ""}

              <span style={{ margin: "0 10px" }}>•</span>

              <FaUserFriends style={{ marginRight: "6px" }} />
              {guests} Guest{guests > 1 ? "s" : ""}
            </p>

            <p className="checkout-room">
              <FaBed style={{ marginRight: "6px" }} />
              {property.bedrooms} Bedrooms

              <span style={{ margin: "0 10px" }}>•</span>

              <FaBath style={{ marginRight: "6px" }} />
              {property.bathrooms} Bathrooms
            </p>

          </div>

        </div>

        {/* Price Details */}
        <div className="price-details">

          <h2>Price Details</h2>

          <div className="price-row">
            <span>
              ₹{property.price.toLocaleString()} × {nights} Night
              {nights > 1 ? "s" : ""}
            </span>

            <span>
              ₹{(property.price * nights).toLocaleString()}
            </span>
          </div>

          <div className="price-row">
            <span>Cleaning fee</span>

            <span>
              ₹{cleaningFee.toLocaleString()}
            </span>
          </div>

          <div className="price-row">
            <span>Service fee</span>

            <span>
              ₹{serviceFee.toLocaleString()}
            </span>
          </div>

          <hr />

          <div className="price-row total">

            <span>Total</span>

            <span>
              ₹{total.toLocaleString()}
            </span>

          </div>

        </div>

      </div>

      {/* Right Side */}
      <div className="checkout-right">

        <button
  className="pay-btn"
  onClick={handleContinuePayment}
>
  Pay ₹{total.toLocaleString()}
</button>

        <p>
          You won't be charged until payment.
        </p>

        <div className="checkout-info">

          <div>
            🛡️ Secure payment powered by Airbnb
          </div>

          <div>
            ✅ Free cancellation within 48 hours
          </div>

          <div>
            🔒 Your payment information is encrypted
          </div>

        </div>

      </div>
    </div>
  );
}

export default Checkout;