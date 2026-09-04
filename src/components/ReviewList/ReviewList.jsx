import {
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import {
  getReviews,
  deleteReview,
  updateReview,
} from "../../services/reviewService";
import { AuthContext } from "../../context/AuthContext";
import { toast } from "react-toastify";

import ReviewCard from "./ReviewCard";
import DeleteReviewModal from "./DeleteReviewModal";
import EditReviewModal from "./EditReviewModal";

import "./ReviewList.css";

function ReviewList({ propertyId, refresh }) {
  const { currentUser } = useContext(AuthContext);

  const [reviews, setReviews] = useState([]);

  // Delete
  const [showDeleteModal, setShowDeleteModal] =
    useState(false);
  const [selectedReview, setSelectedReview] =
    useState(null);
  const [deleting, setDeleting] =
    useState(false);

  // Edit
  const [editingReview, setEditingReview] =
    useState(null);
  const [editRating, setEditRating] =
    useState(5);
  const [editComment, setEditComment] =
    useState("");
  const [savingEdit, setSavingEdit] =
    useState(false);

  /* ---------------- LOAD REVIEWS ---------------- */

  const loadReviews = useCallback(async () => {
    if (!propertyId) return;

    try {
      const data = await getReviews(propertyId);
      setReviews(data);
    } catch (error) {
      console.log(error);
      toast.error("Failed to load reviews.");
    }
  }, [propertyId]);

  /* ---------------- CLOSE MODALS ---------------- */

  const closeDeleteModal = () => {
    if (deleting) return;

    setShowDeleteModal(false);
    setSelectedReview(null);
  };

  const closeEditModal = () => {
    if (savingEdit) return;

    setEditingReview(null);
    setEditRating(5);
    setEditComment("");
  };

  /* ---------------- DELETE ---------------- */

  const handleDelete = (reviewId) => {
    setSelectedReview(reviewId);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      setDeleting(true);

      await deleteReview(
        propertyId,
        selectedReview
      );

      toast.success("Review deleted!");

      await loadReviews();

      closeDeleteModal();
    } catch (error) {
      console.log(error);
      toast.error("Failed to delete review.");
    } finally {
      setDeleting(false);
    }
  };

  /* ---------------- EDIT ---------------- */

  const openEdit = (review) => {
    setEditingReview(review);
    setEditRating(review.rating);
    setEditComment(review.comment);
  };

  const handleUpdate = async () => {
    try {
      setSavingEdit(true);

      await updateReview(
        propertyId,
        editingReview.id,
        {
          rating: editRating,
          comment: editComment,
        }
      );

      toast.success("Review updated!");

      await loadReviews();

      closeEditModal();
    } catch (error) {
      console.log(error);
      toast.error("Failed to update review.");
    } finally {
      setSavingEdit(false);
    }
  };

  /* ---------------- EFFECTS ---------------- */

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadReviews();
  }, [loadReviews, refresh]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setShowDeleteModal(false);
        setSelectedReview(null);

        setEditingReview(null);
        setEditRating(5);
        setEditComment("");
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () =>
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
  }, []);

  /* ---------------- AVERAGE ---------------- */

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce(
            (sum, review) =>
              sum + review.rating,
            0
          ) / reviews.length
        ).toFixed(1)
      : 0;

  /* ---------------- UI ---------------- */

  return (
    <div className="review-section">
      <h2>
        ⭐ {averageRating} ({reviews.length} Review
        {reviews.length !== 1 ? "s" : ""})
      </h2>

      {reviews.length === 0 ? (
        <div className="no-reviews">
          <h3>No reviews yet.</h3>
          <p>Be the first to review this stay.</p>
        </div>
      ) : (
        reviews.map((review) => (
          <ReviewCard
            key={review.id}
            review={review}
            currentUser={currentUser}
            onEdit={openEdit}
            onDelete={handleDelete}
          />
        ))
      )}

      {showDeleteModal && (
        <DeleteReviewModal
          deleting={deleting}
          onCancel={closeDeleteModal}
          onDelete={confirmDelete}
        />
      )}

      {editingReview && (
        <EditReviewModal
          editRating={editRating}
          setEditRating={setEditRating}
          editComment={editComment}
          setEditComment={setEditComment}
          savingEdit={savingEdit}
          onCancel={closeEditModal}
          onSave={handleUpdate}
        />
      )}
    </div>
  );
}

export default ReviewList;