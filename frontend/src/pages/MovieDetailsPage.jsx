import { useParams } from "react-router-dom";
import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import ReviewCard from "../components/ReviewCard";
import { FaStar } from "react-icons/fa";

function MovieDetailsPage() {
  const { id } = useParams();
  const [movie, setMovie] = useState({});
  const [reviews, setReviews] = useState([]);
  const [form, setForm] = useState({ username: "", rating: 0, comment: "" });
  const [hovered, setHovered] = useState(0); // for hover effect

  const loadMovieData = useCallback(() => {
    axios.get(`http://movie-rating-backend.onrender.com/api/movies/${id}`).then((res) => {
      setMovie(res.data.movie);
      setReviews(res.data.reviews);
    });
  }, [id]);

  useEffect(() => {
    loadMovieData();
  }, [loadMovieData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.rating) {
      alert("Please select a star rating.");
      return;
    }
    axios
      .post(`http://movie-rating-backend.onrender.com/api/movies/${id}/review`, form)
      .then(() => {
        setForm({ username: "", rating: 0, comment: "" });
        setHovered(0);
        loadMovieData();
      });
  };

  return (
    <div>
      <h2>{movie.title}</h2>
      <p>{movie.description}</p>

      <form onSubmit={handleSubmit}>
        <input
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          placeholder="Your name"
          required
        />

        {/* ⭐ Star Rating Input (1–10) */}
        <div style={{ display: "flex", gap: "5px", margin: "10px 0" }}>
          {[...Array(10)].map((_, i) => {
            const value = i + 1;
            return (
              <FaStar
                key={value}
                size={24}
                color={
                  value <= (hovered || form.rating) ? "#ffc107" : "#e4e5e9"
                }
                onMouseEnter={() => setHovered(value)}
                onMouseLeave={() => setHovered(0)}
                onClick={() => setForm({ ...form, rating: value })}
                style={{ cursor: "pointer" }}
                title={`${value} star${value > 1 ? "s" : ""}`}
              />
            );
          })}
        </div>

        <textarea
          value={form.comment}
          onChange={(e) => setForm({ ...form, comment: e.target.value })}
          placeholder="Your review"
          required
        />

        <button type="submit">Submit Review</button>
      </form>

      <h3>Reviews</h3>
      {reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        reviews.map((r, i) => <ReviewCard key={i} review={r} />)
      )}
    </div>
  );
}

export default MovieDetailsPage;
