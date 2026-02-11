import React from 'react';
import { useCinema } from '../context/CinemaContext';
import MovieCard from '../components/MovieCard/MovieCard';
import './Afisha.css';

export default function Afisha() {
  const { movies, showtimes } = useCinema();

  return (
    <main className="container rkPage">
      <div className="rkPageHead">
        <h1>Афиша</h1>
        <p>Выбирай фильм → сеанс → места.</p>
      </div>
      <div className="rkList">
        {movies.map((m) => (
          <MovieCard key={m.id} movie={m} showtimes={showtimes.filter((s) => s.movieId === m.id)} />
        ))}
      </div>
    </main>
  );
}

