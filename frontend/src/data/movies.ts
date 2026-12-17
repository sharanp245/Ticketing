export interface Movie {
  id: string;
  title: string;
  genre: string;
  duration: string;
  description: string;
  posterUrl: string;
  dates: string[];
  times: string[];
}

export const TICKET_PRICE = 12; // S$12 per seat

export const MOVIES: Movie[] = [
  {
    id: 'avengers-doomsday',
    title: 'Avengers: Doomsday',
    genre: 'Action / Sci-Fi',
    duration: '2h 35m',
    description:
      'Earth’s mightiest heroes face their greatest threat yet as Doctor Doom sets a multiversal reckoning in motion.',
    posterUrl:
      'https://placehold.co/400x600/161b2e/e2e8f0?text=Avengers%3A%0ADoomsday',
    dates: ['Fri, 18 Dec 2026', 'Sat, 19 Dec 2026', 'Sun, 20 Dec 2026'],
    times: ['14:00', '17:30', '21:00'],
  },
  {
    id: 'dune-part-three',
    title: 'Dune: Part Three',
    genre: 'Sci-Fi / Adventure',
    duration: '2h 48m',
    description:
      'Paul Atreides confronts the consequences of his rule across Arrakis as a new galactic conflict rises.',
    posterUrl:
      'https://placehold.co/400x600/2a1f16/f3e5d0?text=Dune%3A%0APart+Three',
    dates: ['Fri, 18 Dec 2026', 'Sat, 19 Dec 2026', 'Sun, 20 Dec 2026'],
    times: ['13:15', '16:45', '20:30'],
  },
];