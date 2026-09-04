import { useEffect, useRef, useState } from "react";
import {
  CLEANING_FEE,
  SERVICE_FEE,
} from "../../config/pricing";

function BookingCard({
  property,
  checkIn,
  setCheckIn,
  checkOut,
  setCheckOut,
  guests,
  setGuests,
  nights,
  total,
  handleReserve,
}) {
  const [guestOpen, setGuestOpen] = useState(false);
  const guestRef = useRef(null);

  // Close guest dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        guestRef.current &&
        !guestRef.current.contains(event.target)
      ) {
        setGuestOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  // Close dropdown with Escape
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setGuestOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  const maxGuests = property.guests || 1;

  const guestOptions = Array.from(
    { length: maxGuests },
    (_, i) => i + 1
  );

  return (
    <div className="booking-card">
      <h2>
        ₹{property.price.toLocaleString()}
        <span className="booking-night-label">
          {" "}
          / night
        </span>
      </h2>

      <div className="booking-box">

        {/* CHECK-IN */}
        <div>
          <label>CHECK-IN</label>

          <input
            type="date"
            value={checkIn}
            min={new Date().toISOString().split("T")[0]}
            onChange={(e) => setCheckIn(e.target.value)}
          />
        </div>

        {/* CHECK-OUT */}
        <div>
          <label>CHECK-OUT</label>

          <input
            type="date"
            value={checkOut}
            min={
              checkIn ||
              new Date().toISOString().split("T")[0]
            }
            onChange={(e) => setCheckOut(e.target.value)}
          />
        </div>

        {/* GUESTS */}
        <div
          className="booking-guests"
          ref={guestRef}
        >
          <label>GUESTS</label>

          <button
            type="button"
            className={`guest-selector ${
              guestOpen ? "guest-selector-open" : ""
            }`}
            onClick={() => setGuestOpen((prev) => !prev)}
            aria-expanded={guestOpen}
            aria-haspopup="listbox"
          >
            <span>
              {guests} Guest
              {guests !== 1 ? "s" : ""}
            </span>

            <span
              className={`guest-arrow ${
                guestOpen ? "guest-arrow-up" : ""
              }`}
            >
              ▾
            </span>
          </button>

          {guestOpen && (
            <div
              className="guest-dropdown"
              role="listbox"
            >
              {guestOptions.map((number) => (
                <button
                  type="button"
                  key={number}
                  role="option"
                  aria-selected={guests === number}
                  className={`guest-option ${
                    guests === number
                      ? "guest-option-selected"
                      : ""
                  }`}
                  onClick={() => {
                    setGuests(number);
                    setGuestOpen(false);
                  }}
                >
                  {number} Guest
                  {number !== 1 ? "s" : ""}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <button
        className="reserve-btn"
        onClick={handleReserve}
      >
        Reserve
      </button>

      <p className="booking-note">
        You won't be charged yet
      </p>

      <hr />

      <div className="price-row">
        <span>
          ₹{property.price.toLocaleString()} ×{" "}
          {nights} night
          {nights !== 1 ? "s" : ""}
        </span>

        <span>
          ₹{(property.price * nights).toLocaleString()}
        </span>
      </div>

      <div className="price-row">
        <span>Cleaning fee</span>

        <span>
          ₹{CLEANING_FEE.toLocaleString()}
        </span>
      </div>

      <div className="price-row">
        <span>Service fee</span>

        <span>
          ₹{SERVICE_FEE.toLocaleString()}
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
  );
}

export default BookingCard;