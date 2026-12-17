import MovieCard from '../components/MovieCard';
import { MOVIES } from '../data/movies';

export default function Movies() {
  return (
    <main className="page">
      <div className="page-header">
        <h1 className="page-title">Now Showing</h1>
        <p className="page-subtitle">
          Select a movie to view available screening dates and times.
        </p>
      </div>

      <section className="movie-grid">
        {MOVIES.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </section>
    </main>
  );
}