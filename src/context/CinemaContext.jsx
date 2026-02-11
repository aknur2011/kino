import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { halls as defaultHalls, movies as defaultMovies, showtimes as defaultShowtimes } from '../data/movies';
import { loadState, saveState } from '../data/storage';

const CinemaContext = createContext(null);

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

  const value = useMemo(() => {
    const bookSeats = ({ showtimeId, seats, customerName, customerEmail }) => {
      const booking = {
        id: Date.now().toString(),
        showtimeId,
        seats,
        customerName,
        customerEmail,
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({ ...prev, bookings: [...prev.bookings, booking] }));
      return booking;
    };

    const setAdminAuthenticated = (value) => {
      setState((prev) => ({ ...prev, isAdmin: value }));
    };

    const addMovie = (movie) => {
      const newMovie = { ...movie, id: 'm' + Date.now() };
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
      const newHall = { ...hall, id: 'hall' + Date.now() };
      setState((prev) => ({ ...prev, halls: [...prev.halls, newHall] }));
    };

    const addShowtime = (show) => {
      const newShow = { ...show, id: 's' + Date.now() };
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
      bookSeats,
      setAdminAuthenticated,
      addMovie,
      deleteMovie,
      addHall,
      addShowtime,
      deleteShowtime,
    };
  }, [state]);

  return <CinemaContext.Provider value={value}>{children}</CinemaContext.Provider>;
}

export function useCinema() {
  const ctx = useContext(CinemaContext);
  if (!ctx) throw new Error('useCinema must be used within CinemaProvider');
  return ctx;
}
