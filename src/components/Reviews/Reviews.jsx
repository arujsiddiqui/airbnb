import {
  FaStar,
  FaRegStar,
  FaUserCircle,
} from "react-icons/fa";
import "./Reviews.css";

function Reviews({ reviews = [] }) {
  const average =
    reviews.length > 0
      ? (
          reviews.reduce(
            (sum, review) => sum + review.rating,
            0
          ) / reviews.length
        ).toFixed(1)
      : "0.0";

  return (
    <div className="reviews">
      <h2 className="reviews-title">
        <FaStar className="review-star" />
        <span>
          {average} · {reviews.length} Review
          {reviews.length !== 1 ? "s" : ""}
        </span>
      </h2>

      <div className="reviews-list">
        {reviews.map((review) => (
          <div className="review-card" key={review.id}>
            <div className="review-header">
              {review.avatar ? (
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="review-avatar"
                />
              ) : (
                <FaUserCircle className="review-avatar-icon" />
              )}

              <div className="review-info">
                <h3>{review.name}</h3>

                <div className="review-meta">
                  <div className="stars">
                    {[...Array(5)].map((_, index) =>
                      index < review.rating ? (
                        <FaStar
                          key={index}
                          className="filled-star"
                        />
                      ) : (
                        <FaRegStar
                          key={index}
                          className="empty-star"
                        />
                      )
                    )}
                  </div>

                  <span>{review.date}</span>
                </div>
              </div>
            </div>

            <p className="review-text">
              {review.review}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Reviews;