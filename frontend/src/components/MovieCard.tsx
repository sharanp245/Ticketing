import { useNavigate } from 'react-router-dom';
import { Movie } from '../data/movies';

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const navigate = useNavigate();

  const handleBookClick = () => {
    navigate('/showtimes', { state: { movie } });
  };

  return (
    <article className="movie-card">
      <img
        src={movie.posterUrl}
        alt={`${movie.title} poster`}
        className="movie-poster"
      />
      <div className="movie-card-body">
        <div className="movie-meta">
          <span className="badge">{movie.genre}</span>
          <span className="duration">{movie.duration}</span>
        </div>
        <h2 className="movie-title">{movie.title}</h2>
        <p className="movie-description">{movie.description}</p>
        <button className="btn btn-primary btn-full" onClick={handleBookClick}>
          Book Tickets
        </button>
      </div>
    </article>
  );
}