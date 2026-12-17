import { Seat } from '../data/seats';

interface SeatMapProps {
  seats: Seat[];
  onToggleSeat: (seatId: string) => void;
}

export default function SeatMap({ seats, onToggleSeat }: SeatMapProps) {
  const rows = ['A', 'B', 'C', 'D', 'E'];

  return (
    <div className="seat-map-wrapper">
      <div className="screen-indicator">
        <div className="screen-bar" />
        <span>SCREEN</span>
      </div>

      <div className="seat-grid">
        {rows.map((row) => {
          const rowSeats = seats.filter((seat) => seat.row === row);
          return (
            <div key={row} className="seat-row">
              <span className="row-label">{row}</span>
              <div className="row-seats">
                {rowSeats.map((seat) => (
                  <button
                    key={seat.id}
                    type="button"
                    disabled={seat.status === 'unavailable'}
                    className={`seat seat-${seat.status}`}
                    onClick={() => onToggleSeat(seat.id)}
                    title={`Seat ${seat.id} (${seat.status})`}
                    aria-label={`Seat ${seat.id} ${seat.status}`}
                  >
                    {seat.number}
                  </button>
                ))}
              </div>
              <span className="row-label">{row}</span>
            </div>
          );
        })}
      </div>

      <div className="seat-legend">
        <div className="legend-item">
          <span className="legend-box seat-available" />
          <span>Available</span>
        </div>
        <div className="legend-item">
          <span className="legend-box seat-selected" />
          <span>Selected</span>
        </div>
        <div className="legend-item">
          <span className="legend-box seat-unavailable" />
          <span>Unavailable</span>
        </div>
      </div>
    </div>
  );
}