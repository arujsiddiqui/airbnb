import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { addBooking } from "../../services/bookingService";
import {
  useLocation,
  Navigate,
  useNavigate,
} from "react-router-dom";
import { useState } from "react";
import { toast } from "react-toastify";
import { FaSpinner } from "react-icons/fa";
import "./Payment.css";

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();

  // Hooks
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [loading, setLoading] = useState(false);
  const { currentUser } = useContext(AuthContext);
  if (!currentUser) {
  toast.error("Please login first.");
  return <Navigate to="/login" replace />;
}
  if (!location.state) {
    return <Navigate to="/" replace />;
  }

  const {
    property,
    checkIn,
    checkOut,
    guests,
    nights,
    total,
    cleaningFee,
    serviceFee,
  } = location.state;

  const handlePayment = async () => {
    if (loading) return;

    setLoading(true);

    // Demo payment only: no real money or payment credentials are processed.
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const booking = {
    id: "AB" + Date.now().toString().slice(-6),

    propertyId: property.id,
    paymentMethod,
    property,

    checkIn,
    checkOut,

    guests,
    nights,

    total,
    cleaningFee,
    serviceFee,

    status: "Confirmed",

    bookedAt: new Date().toISOString(),
  };

  

    try {
      await addBooking(currentUser.uid, booking);
      setLoading(false);
      toast.success("Demo payment successful!");

      navigate("/booking-success", {
        state: booking,
      });
    } catch (error) {
      console.log(error);
      setLoading(false);
      toast.error("Payment failed. Please try again.");
    }
  };

  return (
    <div className="payment">
      {loading && (
        <div className="payment-processing-overlay" role="status" aria-live="polite">
          <div className="payment-processing-card">
            <FaSpinner className="payment-spinner" />
            <h2>Processing payment...</h2>
            <p>This is a demo transaction. Please wait.</p>
          </div>
        </div>
      )}

      {/* LEFT SIDE */}
      <div className="payment-left">
        <h1>Payment</h1>

        <p className="payment-subtitle">
          Choose how you'd like to pay
        </p>

        {/* Payment Methods */}
        <div className="payment-methods">

          <label className="payment-option">
            <input
              type="radio"
              value="card"
              checked={paymentMethod === "card"}
              onChange={(e) =>
                setPaymentMethod(e.target.value)
              }
            />

            <div className="payment-text">
              <span>💳 Credit / Debit Card</span>
              <small>Visa • Mastercard • RuPay</small>
            </div>
          </label>

          <label className="payment-option">
            <input
              type="radio"
              value="upi"
              checked={paymentMethod === "upi"}
              onChange={(e) =>
                setPaymentMethod(e.target.value)
              }
            />

            <div className="payment-text">
              <span>📱 UPI</span>
              <small>Google Pay • PhonePe • Paytm</small>
            </div>
          </label>

          <label className="payment-option">
            <input
              type="radio"
              value="bank"
              checked={paymentMethod === "bank"}
              onChange={(e) =>
                setPaymentMethod(e.target.value)
              }
            />

            <div className="payment-text">
              <span>🏦 Net Banking</span>
              <small>All Major Banks</small>
            </div>
          </label>

          <label className="payment-option">
            <input
              type="radio"
              value="wallet"
              checked={paymentMethod === "wallet"}
              onChange={(e) =>
                setPaymentMethod(e.target.value)
              }
            />

            <div className="payment-text">
              <span>👛 Wallet</span>
              <small>Paytm • Amazon Pay</small>
            </div>
          </label>

        </div>

        {/* Forms */}

      {paymentMethod === "card" && (
  <div className="payment-form">

    <div className="input-group">
      <span>💳</span>

      <input
        type="text"
        placeholder="Card Number"
      />
    </div>

    <div className="input-group">
      <span>👤</span>

      <input
        type="text"
        placeholder="Name on Card"
      />
    </div>

    <div className="row">

      <div className="input-group">
        <span>📅</span>

        <input
          type="text"
          placeholder="MM / YY"
        />
      </div>

      <div className="input-group">
        <span>🔒</span>

        <input
          type="password"
          placeholder="CVV"
        />
      </div>

    </div>

  </div>
)}

       {paymentMethod === "upi" && (
  <div className="payment-form">

    <div className="input-group">
      <span>📱</span>

      <input
        type="text"
        placeholder="example@upi"
      />
    </div>

    <p
      style={{
        color: "#666",
        marginTop: "10px",
        fontSize: "15px",
      }}
    >
      Supported apps: Google Pay, PhonePe, Paytm, BHIM
    </p>

  </div>
)} 

        {paymentMethod === "bank" && (
          <div className="payment-form">
            <select>
              <option>SBI</option>
              <option>HDFC</option>
              <option>ICICI</option>
              <option>Axis Bank</option>
            </select>
          </div>
        )}

        {paymentMethod === "wallet" && (
          <div className="payment-form">
            <select>
              <option>PhonePe</option>
              <option>Google Pay</option>
              <option>Paytm</option>
            </select>
          </div>
        )}

       <div className="security-card">
  <h3>🔒 Secure Payment</h3>

  <p>
    Your payment is protected using
    <strong> 256-bit SSL encryption.</strong>
  </p>

  <div className="security-list">
    <div>✅ PCI DSS Compliant</div>
    <div>🛡️ Safe & Secure Checkout</div>
    <div>💳 Trusted Payment Gateway</div>
    <div>🔐 Your card details are never stored</div>
  </div>
</div>

      </div>

      {/* RIGHT SIDE */}
      <div className="payment-right">
        <div className="summary-card">
         
         <h2>{property.place}</h2>

<div className="summary-info">

  <p>⭐ {property.rating}</p>

  <p>📅 {checkIn} → {checkOut}</p>

  <p>👤 {guests} Guest{guests > 1 ? "s" : ""}</p>

  <p>🛏 {property.bedrooms} Bedroom{property.bedrooms > 1 ? "s" : ""}</p>

  <p>🛁 {property.bathrooms} Bathroom{property.bathrooms > 1 ? "s" : ""}</p>

</div>

<hr />

          <div className="summary-row">
            <span>
              ₹{property.price.toLocaleString()} × {nights} Night
              {nights > 1 ? "s" : ""}
            </span>

            <span>
              ₹{(property.price * nights).toLocaleString()}
            </span>
          </div>

          <div className="summary-row">
            <span>Cleaning Fee</span>

            <span>
              ₹{cleaningFee.toLocaleString()}
            </span>
          </div>

          <div className="summary-row">
            <span>Service Fee</span>

            <span>
              ₹{serviceFee.toLocaleString()}
            </span>
          </div>

          <hr />

          <div className="summary-row total-row">
            <span>Total</span>

            <span>
              ₹{total.toLocaleString()}
            </span>
          </div>

          <h4 className="cards-title">
  Accepted Cards
</h4>

<div className="accepted-cards">

  <div className="card-logo">💳 Visa</div>

  <div className="card-logo">💳 Mastercard</div>

  <div className="card-logo">💳 RuPay</div>

  <div className="card-logo">💳 Amex</div>

</div>

          <button
            className="pay-btn"
            disabled={loading}
            onClick={handlePayment}
          >
            {loading
              ? "Processing..."
              : `Pay ₹${total.toLocaleString()}`}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Payment;