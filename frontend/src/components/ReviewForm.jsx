import { useState } from 'react';
import axios from 'axios';
import { FaStar } from 'react-icons/fa';

function ReviewForm({ movieId, onReviewAdded }) {
  const [form, setForm] = useState({ username: '', rating: 0, comment: '' });
  const [hovered, setHovered] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.rating < 1) {
      alert("Please select a star rating.");
      return;
    }

    await axios.post(`("https://movie-rating-backend.onrender.com/api/movies")
${movieId}/review`, form);
    setForm({ username: '', rating: 0, comment: '' });
    setHovered(0);
    onReviewAdded();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Your name"
        required
        value={form.username}
        onChange={e => setForm({ ...form, username: e.target.value })}
      />

      <div style={{ display: 'flex', gap: '5px', margin: '12px 0' }}>
        {[...Array(5)].map((_, i) => {
          const value = i + 1;
          return (
            <label key={value}>
              <FaStar
                size={28}
                color={value <= (hovered || form.rating) ? "#ffc107" : "#e4e5e9"}
                onMouseEnter={() => setHovered(value)}
                onMouseLeave={() => setHovered(0)}
                onClick={() => setForm({ ...form, rating: value })}
                style={{ cursor: 'pointer', transition: 'color 200ms' }}
              />
            </label>
          );
        })}
      </div>

      <textarea
        placeholder="Your review"
        required
        value={form.comment}
        onChange={e => setForm({ ...form, comment: e.target.value })}
      ></textarea>

      <button type="submit">Submit Review</button>
    </form>
  );
}

export default ReviewForm;
