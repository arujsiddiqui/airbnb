import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { addReview } from "../../services/reviewService";
import { getBookings } from "../../services/bookingService";
import { toast } from "react-toastify";
import "./ReviewForm.css";

function ReviewForm({ propertyId, onReviewAdded }) {
  const { currentUser } = useContext(AuthContext);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  const [canReview, setCanReview] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const checkBooking = async () => {
      if (!currentUser) {
        setChecking(false);
        return;
      }

      try {
        const bookings = await getBookings(currentUser.uid);

        const hasBooked = bookings.some(
          (booking) => booking.propertyId === propertyId
        );

        setCanReview(hasBooked);
      } catch (error) {
        console.log(error);
      } finally {
        setChecking(false);
      }
    };

    checkBooking();
  }, [currentUser, propertyId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!currentUser) {
      toast.error("Please login first.");
      return;
    }

    if (!comment.trim()) {
      toast.error("Please write a review.");
      return;
    }

    setLoading(true);

    try {
      const review = {
        userId: currentUser.uid,
        userName: currentUser.displayName || "Anonymous",
        rating,
        comment,
        createdAt: new Date().toISOString(),
      };

      await addReview(propertyId, review);

      toast.success("Review submitted!");

      setRating(5);
      setComment("");

      if (onReviewAdded) {
        onReviewAdded();
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to submit review.");
    } finally {
      setLoading(false);
    }
  };

  if (checking) {
    return null;
  }

  if (!canReview) {
    return null;
  }

  return (
    <div className="review-form">
      <h2>Leave a Review</h2>

      <form onSubmit={handleSubmit}>
        <label>Rating</label>

        <select
          value={rating}
          onChange={(e) =>
            setRating(Number(e.target.value))
          }
        >
          <option value={5}>⭐⭐⭐⭐⭐ (5)</option>
          <option value={4}>⭐⭐⭐⭐ (4)</option>
          <option value={3}>⭐⭐⭐ (3)</option>
          <option value={2}>⭐⭐ (2)</option>
          <option value={1}>⭐ (1)</option>
        </select>

        <label>Comment</label>

        <textarea
          rows="5"
          placeholder="Share your experience..."
          value={comment}
          onChange={(e) =>
            setComment(e.target.value)
          }
        />

        <button
          type="submit"
          disabled={loading}
        >
          {loading
            ? "Submitting..."
            : "Submit Review"}
        </button>
      </form>
    </div>
  );
}

export default ReviewForm;