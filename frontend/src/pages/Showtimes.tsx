import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Movie } from '../data/movies';

interface ShowtimesLocationState {
  movie?: Movie;
}

export default function Showtimes() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = (location.state as ShowtimesLocationState) || {};
  const movie = state.movie;

  const [selectedDate, setSelectedDate] = useState(movie?.dates[0] ?? '');
  const [selectedTime, setSelectedTime] = useState(movie?.times[0] ?? '');

  if (!movie) {
    return (
      <main className="page page-center">
        <div className="card empty-state-card">
          <h1 className="page-title">No Movie Selected</h1>
          <p className="page-subtitle">
            Please choose a movie from the catalogue first.
          </p>
          <Link to="/movies" className="btn btn-primary">
            Back to Movies
          </Link>
        </div>
      </main>
    );
  }

  const handleContinue = () => {
    navigate('/booking', {
      state: {
        movie,
        date: selectedDate,
        time: selectedTime,
      },
    });
  };

  return (
    <main className="page">
      <div className="card showtimes-card">
        <div className="showtimes-header">
          <Link to="/movies" className="back-link">
            ← Back to Movies
          </Link>
          <h1 className="page-title">{movie.title}</h1>
          <p className="page-subtitle">
            {movie.genre} · {movie.duration}
          </p>
        </div>

        <div className="selection-section">
          <h2 className="section-label">1. Select Date</h2>
          <div className="option-group">
            {movie.dates.map((date) => (
              <button
                key={date}
                type="button"
                className={`option-pill ${
                  selectedDate === date ? 'option-pill-active' : ''
                }`}
                onClick={() => setSelectedDate(date)}
              >
                {date}
              </button>
            ))}
          </div>
        </div>

        <div className="selection-section">
          <h2 className="section-label">2. Select Time</h2>
          <div className="option-group">
            {movie.times.map((time) => (
              <button
                key={time}
                type="button"
                className={`option-pill ${
                  selectedTime === time ? 'option-pill-active' : ''
                }`}
                onClick={() => setSelectedTime(time)}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        <div className="showtimes-footer">
          <div className="selected-summary">
            <span>Selected Screening:</span>
            <strong>
              {selectedDate} at {selectedTime}
            </strong>
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleContinue}
          >
            Continue to Seat Selection
          </button>
        </div>
      </div>
    </main>
  );
}