function EditReviewModal({
  editRating,
  setEditRating,
  editComment,
  setEditComment,
  savingEdit,
  onCancel,
  onSave,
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
        <h2>Edit Review</h2>

        <label>Rating</label>

        <select
          value={editRating}
          onChange={(e) =>
            setEditRating(Number(e.target.value))
          }
        >
          <option value={5}>
            ⭐⭐⭐⭐⭐ (5)
          </option>
          <option value={4}>
            ⭐⭐⭐⭐ (4)
          </option>
          <option value={3}>
            ⭐⭐⭐ (3)
          </option>
          <option value={2}>
            ⭐⭐ (2)
          </option>
          <option value={1}>
            ⭐ (1)
          </option>
        </select>

        <label>Comment</label>

        <textarea
          rows="5"
          value={editComment}
          onChange={(e) =>
            setEditComment(e.target.value)
          }
        />

        <div className="review-modal-buttons">
          <button
            className="cancel-btn"
            onClick={onCancel}
            disabled={savingEdit}
          >
            Cancel
          </button>

          <button
            className="delete-btn"
            onClick={onSave}
            disabled={savingEdit}
          >
            {savingEdit
              ? "Saving..."
              : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditReviewModal;