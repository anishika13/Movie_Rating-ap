import { Link } from 'react-router-dom';

function MovieCard({ movie }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px' }}>
      <h3>{movie.title} ({movie.releaseYear})</h3>
      <p>{movie.description}</p>
      <Link to={`/movie/${movie._id}`}>View Details</Link>
    </div>
  );
}

export default MovieCard;