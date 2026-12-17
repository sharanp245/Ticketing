import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import SeatMap from '../components/SeatMap';
import { Movie, TICKET_PRICE } from '../data/movies';
import { createInitialSeats, Seat } from '../data/seats';

interface BookingLocationState {
  movie?: Movie;
  date?: string;
  time?: string;
}

export default function Booking() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = (location.state as BookingLocationState) || {};
  const { movie, date, time } = state;

  const [seats, setSeats] = useState<Seat[]>(() => createInitialSeats());
  const [isConfirmed, setIsConfirmed] = useState(false);

  if (!movie || !date || !time) {
    return (
      <main className="page page-center">
        <div className="card empty-state-card">
          <h1 className="page-title">Missing Screening Details</h1>
          <p className="page-subtitle">
            Please select a movie and screening time before choosing seats.
          </p>
          <Link to="/movies" className="btn btn-primary">
            Back to Movies
          </Link>
        </div>
      </main>
    );
  }

  const selectedSeats = seats.filter((seat) => seat.status === 'selected');
  const totalPrice = selectedSeats.length * TICKET_PRICE;

  const handleToggleSeat = (seatId: string) => {
    if (isConfirmed) return;

    setSeats((prevSeats) =>
      prevSeats.map((seat) => {
        if (seat.id !== seatId || seat.status === 'unavailable') {
          return seat;
        }
        return {
          ...seat,
          status: seat.status === 'selected' ? 'available' : 'selected',
        };
      })
    );
  };

  const handleCheckout = () => {
    if (selectedSeats.length === 0) return;
    setIsConfirmed(true);
  };

  if (isConfirmed) {
    return (
      <main className="page page-center">
        <div className="card summary-confirm-card">
          <div className="confirm-badge">Booking Confirmed (Demo)</div>
          <h1 className="page-title">{movie.title}</h1>
          <p className="page-subtitle">
            {date} · {time}
          </p>

          <div className="divider" />

          <div className="summary-row">
            <span>Seats</span>
            <strong>{selectedSeats.map((s) => s.id).join(', ')}</strong>
          </div>
          <div className="summary-row">
            <span>Tickets</span>
            <strong>
              {selectedSeats.length} × S${TICKET_PRICE}
            </strong>
          </div>
          <div className="summary-row summary-total">
            <span>Total Paid</span>
            <strong>S${totalPrice}</strong>
          </div>

          <p className="note-text">
            Frontend prototype only: no real reservation or payment was made.
          </p>

          <button
            type="button"
            className="btn btn-primary btn-full"
            onClick={() => navigate('/movies')}
          >
            Back to Movie Catalogue
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="page-header">
        <Link to="/showtimes" state={{ movie }} className="back-link">
          ← Back to Showtimes
        </Link>
        <h1 className="page-title">Select Your Seats</h1>
        <p className="page-subtitle">
          {movie.title} · {date} · {time}
        </p>
      </div>

      <div className="booking-layout">
        <div className="card">
          <SeatMap seats={seats} onToggleSeat={handleToggleSeat} />
        </div>

        <aside className="card booking-summary">
          <h2 className="summary-title">Booking Summary</h2>

          <div className="summary-row">
            <span>Movie</span>
            <strong>{movie.title}</strong>
          </div>
          <div className="summary-row">
            <span>Screening</span>
            <strong>
              {date} · {time}
            </strong>
          </div>
          <div className="summary-row">
            <span>Price per seat</span>
            <strong>S${TICKET_PRICE}</strong>
          </div>

          <div className="divider" />

          <div className="summary-row">
            <span>Selected Seats</span>
            <strong>
              {selectedSeats.length > 0
                ? selectedSeats.map((s) => s.id).join(', ')
                : 'None'}
            </strong>
          </div>
          <div className="summary-row summary-total">
            <span>Total</span>
            <strong>S${totalPrice}</strong>
          </div>

          <button
            type="button"
            className="btn btn-primary btn-full"
            disabled={selectedSeats.length === 0}
            onClick={handleCheckout}
          >
            Proceed to Summary
          </button>

          <p className="note-text">
            Seat selection is stored locally in React state.
          </p>
        </aside>
      </div>
    </main>
  );
}