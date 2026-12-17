export type SeatStatus = 'available' | 'selected' | 'unavailable';

export interface Seat {
  id: string; // e.g., "A1"
  row: string;
  number: number;
  status: SeatStatus;
}

const ROWS = ['A', 'B', 'C', 'D', 'E'];
const SEATS_PER_ROW = 8;

// Pre-marked unavailable seats for mock demonstration
const INITIAL_UNAVAILABLE_SEATS = new Set([
  'A4',
  'B3',
  'B4',
  'C5',
  'C6',
  'D2',
  'E7',
  'E8',
]);

export function createInitialSeats(): Seat[] {
  const seats: Seat[] = [];

  for (const row of ROWS) {
    for (let num = 1; num <= SEATS_PER_ROW; num++) {
      const id = `${row}${num}`;
      seats.push({
        id,
        row,
        number: num,
        status: INITIAL_UNAVAILABLE_SEATS.has(id) ? 'unavailable' : 'available',
      });
    }
  }

  return seats;
}