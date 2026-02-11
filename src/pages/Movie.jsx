import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useCinema } from '../context/CinemaContext';
import './Movie.css';

export default function Movie() {
  const { movieId } = useParams();
  const { movies, showtimes, halls } = useCinema();

  const movie = movies.find((m) => m.id === movieId);
  const movieShows = showtimes.filter((s) => s.movieId === movieId);

  if (!movie) {
    return (
      <main className="container rkPage">
        <p>Фильм не найден.</p>
        <Link to="/afisha" className="rkBack">
          ← Вернуться в афишу
        </Link>
      </main>
    );
  }

  const hallById = (id) => halls.find((h) => h.id === id);

  return (
    <main className="container rkMoviePage">
      <section className="rkMovieTop">
        <div className="rkMoviePoster">
          <img src={movie.poster} alt={movie.title} />
        </div>
        <div className="rkMovieInfo">
          <h1>{movie.title}</h1>
          <div className="rkChips">
            <span className="pill">{movie.genre}</span>
            <span className="pill">{movie.duration} мин</span>
            <span className="pill">рейтинг {movie.rating}</span>
            <span className="pill">{movie.ageLimit}</span>
          </div>
          <p className="rkMovieDesc">{movie.description}</p>
          <Link to="/afisha" className="rkBack">
            ← Назад в афишу
          </Link>
        </div>
      </section>

      <section className="rkShows">
        <h2>Сеансы</h2>
        {movieShows.length === 0 && <p className="rkMuted">Сеансов пока нет.</p>}
        <div className="rkShowGrid">
          {movieShows.map((s) => {
            const hall = hallById(s.hallId);
            return (
              <article key={s.id} className="rkShowCard">
                <div className="rkShowTime">{s.time}</div>
                <div className="rkMuted">{hall ? hall.name : 'Зал'}</div>
                <div className="rkPrice">{s.price} сом</div>
                <Link className="btn btnPrimary" to={`/movie/${movie.id}/showtime/${s.id}`}>
                  Выбрать места
                </Link>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}

