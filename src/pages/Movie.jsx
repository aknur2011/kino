import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useCinema } from '../context/CinemaContext';
import './Movie.css';

export default function Movie() {
  const { movieId } = useParams();
  const { movies, showtimesByMovie, halls } = useCinema();

  const movie = movies.find((m) => m.id === movieId);
  const movieShows = useMemo(() => showtimesByMovie[movieId] || [], [movieId, showtimesByMovie]);
  const movieStats = useMemo(() => {
    if (movieShows.length === 0) {
      return { halls: 0, minPrice: 0, maxPrice: 0 };
    }
    const prices = movieShows.map((show) => show.price);
    const hallCount = new Set(movieShows.map((show) => show.hallId)).size;
    return {
      halls: hallCount,
      minPrice: Math.min(...prices),
      maxPrice: Math.max(...prices),
    };
  }, [movieShows]);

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
          <div className="rkMovieSummary">
            <span>Сеансов: {movieShows.length}</span>
            <span>Залов: {movieStats.halls}</span>
            <span>
              Цена: {movieStats.minPrice}
              {movieStats.maxPrice !== movieStats.minPrice ? `–${movieStats.maxPrice}` : ''} сом
            </span>
          </div>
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
                <Link className="btn btnPrimary" to={`/movie/${movie.id}/showtime/${s.id}`} aria-label={`Выбрать места на сеанс ${s.time}`}>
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
