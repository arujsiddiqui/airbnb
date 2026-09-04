import { useContext, useEffect, useState } from "react";
import { useParams, useNavigate, Navigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { getBookings, deleteBooking } from "../../services/bookingService";
import { toast } from "react-toastify";
import { FaCopy } from "react-icons/fa";
import "./BookingDetails.css";

function BookingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useContext(AuthContext);

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBooking = async () => {
      if (!currentUser) return;

      try {
        const bookings = await getBookings(currentUser.uid);

        const selectedBooking = bookings.find(
          (item) => item.id === id
        );

        setBooking(selectedBooking);
      } catch (error) {
        console.log(error);
        toast.error("Failed to load booking.");
      } finally {
        setLoading(false);
      }
    };

    loadBooking();
  }, [id, currentUser]);

  const handleCancel = async () => {
    try {
      await deleteBooking(currentUser.uid, booking.id);

      toast.success("Booking cancelled!");

      navigate("/mytrips");
    } catch (error) {
      console.log(error);
      toast.error("Unable to cancel booking.");
    }
  };

  const copyBookingId = async () => {
    try {
      await navigator.clipboard.writeText(booking.id);
      toast.success("Booking ID copied!");
    } catch (error) {
      console.log(error);
      toast.error("Failed to copy Booking ID.");
    }
  };

  if (loading) {
    return (
      <div className="booking-details">
        <h2>Loading booking...</h2>
      </div>
    );
  }

  if (!booking) {
    return <Navigate to="/mytrips" replace />;
  }

  return (
    <div className="booking-details">
      <div className="details-card">

        <img
          src={booking.property.image}
          alt={booking.property.place}
          className="details-image"
        />

        <div className="details-content">

          <h1>{booking.property.place}</h1>

          <p>⭐ {booking.property.rating}</p>

          <div className="status-badge">
            ✔ {booking.status}
          </div>

          <div className="details-grid">

            <div className="detail-card">
              <strong>Booking ID</strong>

              <div className="booking-id-row">
                <p>{booking.id}</p>

                <button
                  className="copy-btn"
                  onClick={copyBookingId}
                >
                  <FaCopy />
                </button>
              </div>
            </div>

            <div className="detail-card">
              <strong>Guests</strong>

              <p>
                {booking.guests} Guest
                {booking.guests > 1 ? "s" : ""}
              </p>
            </div>

            <div className="detail-card">
              <strong>Check In</strong>

              <p>{booking.checkIn}</p>
            </div>

            <div className="detail-card">
              <strong>Check Out</strong>

              <p>{booking.checkOut}</p>
            </div>

            <div className="detail-card">
              <strong>Nights</strong>

              <p>
                {booking.nights} Night
                {booking.nights > 1 ? "s" : ""}
              </p>
            </div>

            <div className="detail-card">
              <strong>Payment</strong>

              <p>
                {booking.paymentMethod.toUpperCase()} Payment
              </p>
            </div>

            <div className="detail-card">
              <strong>Total Paid</strong>

              <p>
                ₹{booking.total.toLocaleString()}
              </p>
            </div>

            <div className="detail-card">
              <strong>Booked On</strong>

              <p>
                {new Date(
                  booking.bookedAt
                ).toLocaleDateString()}
              </p>
            </div>

          </div>
         
         <div className="booking-timeline">

  <h2>Booking Timeline</h2>

  <div className="timeline-item">
    <div className="timeline-dot"></div>

    <div>
      <h4>Booking Created</h4>

      <p>
        {new Date(booking.bookedAt).toLocaleString()}
      </p>
    </div>
  </div>

  <div className="timeline-item">
    <div className="timeline-dot"></div>

    <div>
      <h4>Payment Successful</h4>

      <p>
        Paid via {booking.paymentMethod.toUpperCase()}
      </p>
    </div>
  </div>

  <div className="timeline-item">
    <div className="timeline-dot"></div>

    <div>
      <h4>Reservation Confirmed</h4>

      <p>
        Your stay has been confirmed.
      </p>
    </div>
  </div>

</div>

          <div className="details-buttons">

            <button
              onClick={() =>
                navigate(`/property/${booking.propertyId}`)
              }
            >
              View Property
            </button>

            <button
              onClick={handleCancel}
            >
              Cancel Booking
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}

export default BookingDetails;