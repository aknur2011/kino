import React from 'react';
import { Link } from 'react-router-dom';
import './MovieCard.css';

export default function MovieCard({ movie, showtimes = [] }) {
  const previewShowtimes = showtimes.slice(0, 6);

  return (
    <article className="rkMovieCard">
      <div className="rkPoster">
        <img src={movie.poster} alt={`Постер: ${movie.title}`} loading="lazy" decoding="async" />
        <span className="rkBadge">{movie.genre}</span>
        <span className="rkAge">{movie.ageLimit}</span>
      </div>
      <div className="rkBody">
        <h3 className="rkTitle">{movie.title}</h3>
        <div className="rkMeta">
          {movie.duration} мин · рейтинг {movie.rating}
        </div>
        <p className="rkDesc">{movie.description}</p>
        <div className="rkTimes">
          {previewShowtimes.map((s) => (
            <span className="pill" key={s.id}>
              {s.time}
            </span>
          ))}
          {previewShowtimes.length === 0 && <span className="rkNoTimes">Сеансы скоро появятся</span>}
        </div>
        <div className="rkActions">
          <Link className="btn btnPrimary" to={`/movie/${movie.id}`} aria-label={`Открыть сеансы фильма ${movie.title}`}>
            Выбрать сеанс
          </Link>
        </div>
      </div>
    </article>
  );
}
