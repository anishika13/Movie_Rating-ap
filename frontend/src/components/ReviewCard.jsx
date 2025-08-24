import { FaStar } from 'react-icons/fa';

function ReviewCard({ review }) {
  const filledStars = parseInt(review.rating) || 0;

  return (
    <div className="review-card">
      <strong style={{ fontSize: '1.1rem' }}>{review.username}</strong>

      <div style={{ display: 'flex', gap: '3px', margin: '8px 0' }}>
        {[...Array(10)].map((_, index) => (
          <FaStar
            key={index}
            size={18}
            color={index < filledStars ? '#ffc107' : '#e4e5e9'}
          />
        ))}
      </div>

      <p style={{ margin: 0 }}>{review.comment}</p>
    </div>
  );
}

export default ReviewCard;
