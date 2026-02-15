import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { halls as defaultHalls, movies as defaultMovies, showtimes as defaultShowtimes } from '../data/movies';
import { loadState, saveState } from '../data/storage';

const CinemaContext = createContext(null);
const toMinutes = (time = '') => {
  const [h = '0', m = '0'] = time.split(':');
  return Number(h) * 60 + Number(m);
};

const sortByTime = (a, b) => toMinutes(a.time) - toMinutes(b.time);
const makeId = (prefix) =>
  `${prefix}${typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36)}`;

export function CinemaProvider({ children }) {
  const [state, setState] = useState(() =>
    loadState({
      movies: defaultMovies,
      halls: defaultHalls,
      showtimes: defaultShowtimes,
      bookings: [],
      isAdmin: false,
    }),
  );

  useEffect(() => {
    saveState(state);
  }, [state]);

  const sortedShowtimes = useMemo(() => [...state.showtimes].sort(sortByTime), [state.showtimes]);
  const showtimesByMovie = useMemo(
    () =>
      sortedShowtimes.reduce((acc, showtime) => {
        if (!acc[showtime.movieId]) acc[showtime.movieId] = [];
        acc[showtime.movieId].push(showtime);
        return acc;
      }, {}),
    [sortedShowtimes],
  );

  const value = useMemo(() => {
    const bookSeats = ({ showtimeId, seats, customerName, customerEmail }) => {
      const uniqueSeats = [...new Set(seats)];
      let createdBooking = null;

      setState((prev) => {
        const occupiedSeats = new Set(
          prev.bookings
            .filter((booking) => booking.showtimeId === showtimeId)
            .flatMap((booking) => booking.seats),
        );
        const hasConflict = uniqueSeats.some((seat) => occupiedSeats.has(seat));
        if (hasConflict) return prev;

        createdBooking = {
          id: makeId('b_'),
          showtimeId,
          seats: uniqueSeats,
          customerName,
          customerEmail,
          createdAt: new Date().toISOString(),
        };
        return { ...prev, bookings: [...prev.bookings, createdBooking] };
      });

      return createdBooking;
    };

    const setAdminAuthenticated = (value) => {
      setState((prev) => ({ ...prev, isAdmin: value }));
    };

    const addMovie = (movie) => {
      const newMovie = { ...movie, id: makeId('m_') };
      setState((prev) => ({ ...prev, movies: [...prev.movies, newMovie] }));
    };

    const deleteMovie = (id) => {
      setState((prev) => ({
        ...prev,
        movies: prev.movies.filter((m) => m.id !== id),
        showtimes: prev.showtimes.filter((s) => s.movieId !== id),
      }));
    };

    const addHall = (hall) => {
      const newHall = { ...hall, id: makeId('hall_') };
      setState((prev) => ({ ...prev, halls: [...prev.halls, newHall] }));
    };

    const addShowtime = (show) => {
      const newShow = { ...show, id: makeId('s_') };
      setState((prev) => ({ ...prev, showtimes: [...prev.showtimes, newShow] }));
    };

    const deleteShowtime = (id) => {
      setState((prev) => ({
        ...prev,
        showtimes: prev.showtimes.filter((s) => s.id !== id),
        bookings: prev.bookings.filter((b) => b.showtimeId !== id),
      }));
    };

    return {
      ...state,
      showtimes: sortedShowtimes,
      showtimesByMovie,
      bookSeats,
      setAdminAuthenticated,
      addMovie,
      deleteMovie,
      addHall,
      addShowtime,
      deleteShowtime,
    };
  }, [state, sortedShowtimes, showtimesByMovie]);

  return <CinemaContext.Provider value={value}>{children}</CinemaContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCinema() {
  const ctx = useContext(CinemaContext);
  if (!ctx) throw new Error('useCinema must be used within CinemaProvider');
  return ctx;
}
