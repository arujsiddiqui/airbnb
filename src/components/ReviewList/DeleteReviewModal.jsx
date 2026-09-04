import { FaExclamationTriangle } from "react-icons/fa";

function DeleteReviewModal({
  deleting,
  onCancel,
  onDelete,
}) {
  return (
    <div
      className="review-modal-overlay"
      onClick={onCancel}
    >
      <div
        className="review-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-icon">
          <FaExclamationTriangle />
        </div>

        <h2>Delete Review?</h2>

        <p>
          This action cannot be undone.
        </p>

        <div className="review-modal-buttons">
          <button
            className="cancel-btn"
            onClick={onCancel}
            disabled={deleting}
          >
            Cancel
          </button>

          <button
            className="delete-btn"
            onClick={onDelete}
            disabled={deleting}
          >
            {deleting
              ? "Deleting..."
              : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteReviewModal;