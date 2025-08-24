// 📁 src/pages/HomePage.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import MovieCard from "../components/MovieCard";
import AddMovieForm from "../components/AddMovieForm";

function HomePage() {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  const fetchMovies = async () => {
    try {
      const res = await axios.get("https://movie-rating-backend.onrender.com/api/movies");
      setMovies(res.data);
      setError(""); // Clear previous error
    } catch (err) {
      console.error("Error loading movies", err);
      setError("Failed to load movies. Please try again later.");
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  return (
    <div className="container">
      <h2>Add Movie</h2>
      <AddMovieForm onMovieAdded={fetchMovies} />

      <h2>All Movies</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}


      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie._id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default HomePage;
