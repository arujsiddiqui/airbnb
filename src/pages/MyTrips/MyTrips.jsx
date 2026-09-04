import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { toast } from "react-toastify";
import {
  getBookings,
  deleteBooking,
} from "../../services/bookingService";
import "./MyTrips.css";

function MyTrips() {
  const { currentUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBookings = async () => {
      if (!currentUser) {
        setLoading(false);
        return;
      }

      try {
        const data = await getBookings(currentUser.uid);
        setBookings(data);
      } catch (error) {
        console.log(error);
        toast.error("Failed to load bookings.");
      } finally {
        setLoading(false);
      }
    };

    loadBookings();
  }, [currentUser]);

  const handleDelete = async (bookingId) => {
    try {
      await deleteBooking(currentUser.uid, bookingId);

      setBookings((prev) =>
        prev.filter((booking) => booking.id !== bookingId)
      );

      toast.success("Booking cancelled successfully!");
    } catch (error) {
      console.log(error);
      toast.error("Failed to cancel booking.");
    }
  };

  if (loading) {
    return (
      <div className="my-trips">
        <h1>My Trips</h1>
        <h2>Loading your trips...</h2>
      </div>
    );
  }

  return (
    <div className="my-trips">
      <h1>My Trips</h1>

      {bookings.length === 0 ? (
        <div className="no-trips">
          <h2>No trips booked yet.</h2>

          <p>
            Book your next adventure and it will appear here.
          </p>

          <button
            type="button"
            onClick={() => navigate("/")}
          >
            Explore Properties
          </button>
        </div>
      ) : (
        bookings.map((booking) => (
          <div
            key={booking.id}
            className="trip-card"
          >
            <img
              src={booking.property.image}
              alt={booking.property.place}
              className="trip-image"
            />

            <div className="trip-info">

              <div className="trip-header">
                <h2>{booking.property.place}</h2>

                <span className="trip-price">
                  ₹{booking.property.price.toLocaleString()}/night
                </span>
              </div>

              <p>⭐ {booking.property.rating}</p>

              <p>
                🛏 {booking.property.bedrooms} Bedrooms • 🛁{" "}
                {booking.property.bathrooms} Bathrooms
              </p>

              <p>
                📅 {booking.checkIn} → {booking.checkOut}
              </p>

              <p>
                👥 Guests: {booking.guests}
              </p>

              <p>
                🌙 Nights: {booking.nights}
              </p>

              <p>
                💳 Paid via{" "}
                {(booking.paymentMethod || "Card").toUpperCase()}
              </p>

              <div className="status-badge">
                ✔ {booking.status}
              </div>

              <h3>
                Total Paid: ₹
                {booking.total.toLocaleString()}
              </h3>

              <p>
                🆔 Booking ID: <strong>{booking.id}</strong>
              </p>

              <p>
                🕒 Booked on{" "}
                {new Date(
                  booking.bookedAt
                ).toLocaleDateString()}
              </p>

              <div className="trip-buttons">
                <button
                  type="button"
                  onClick={() =>
                   navigate(`/booking/${booking.id}`)
                  }
                >
                  View Property
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleDelete(booking.id)
                  }
                >
                  Cancel Booking
                </button>
              </div>

            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default MyTrips;