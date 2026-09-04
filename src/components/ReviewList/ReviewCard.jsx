import { FaTrash, FaEdit } from "react-icons/fa";

function ReviewCard({
  review,
  currentUser,
  onEdit,
  onDelete,
}) {
  return (
    <div className="review-card">
      <div className="review-header">
        <div className="review-user">
          <div className="review-avatar">
            {review.userName?.charAt(0).toUpperCase()}
          </div>

          <div>
            <h3>{review.userName}</h3>

            <span>
              {new Date(
                review.createdAt
              ).toLocaleDateString()}
            </span>
          </div>
        </div>

        {currentUser &&
          currentUser.uid === review.userId && (
            <div className="review-actions">
              <button
                className="edit-review-btn"
                onClick={() => onEdit(review)}
              >
                <FaEdit />
              </button>

              <button
                className="delete-review-btn"
                onClick={() => onDelete(review.id)}
              >
                <FaTrash />
              </button>
            </div>
          )}
      </div>

      <div className="review-rating">
        {"⭐".repeat(review.rating)}
      </div>

      <p className="review-comment">
        {review.comment}
      </p>
    </div>
  );
}

export default ReviewCard;