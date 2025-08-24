import { useState } from "react";
import axios from "axios";

function AddMovieForm({ onMovieAdded }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    releaseYear: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("https://movie-rating-backend.onrender.com/api/movies", form);
      setForm({ title: "", description: "", releaseYear: "" });
      onMovieAdded();
    } catch (err) {
      console.error("Failed to add movie", err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Title"
        value={form.title}
        onChange={e => setForm({ ...form, title: e.target.value })}
        required
      />
      <input
        type="text"
        placeholder="Description"
        value={form.description}
        onChange={e => setForm({ ...form, description: e.target.value })}
        required
      />
      <input
        type="number"
        placeholder="Release Year"
        value={form.releaseYear}
        onChange={e => setForm({ ...form, releaseYear: e.target.value })}
        required
      />
      <button type="submit">Add Movie</button>
    </form>
  );
}

export default AddMovieForm;
