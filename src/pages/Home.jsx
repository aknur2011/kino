import React from 'react';
import { Link } from 'react-router-dom';
import { useCinema } from '../context/CinemaContext';
import MovieCard from '../components/MovieCard/MovieCard';
import './Home.css';

export default function Home() {
  const { movies, showtimes } = useCinema();
  const topMovies = movies.slice(0, 3);

  return (
    <main className="rkHome">
      <section className="rkHero">
        <div className="rkHeroOverlay" />
        <div className="container rkHeroInner">
          <h1><span>Ыссык Кол</span> Кинотеатр — кино на берегу озера</h1>
          <p>
            Премьеры мирового уровня, комфортные залы, объёмный звук и покупка билетов
            без очередей. Выбери фильм → сеанс → места.
          </p>
          <div className="rkHeroActions">
            <Link className="btn btnPrimary" to="/afisha">
              Открыть афишу
            </Link>
            <Link className="btn btnGhost" to="/about">
              О кинотеатре
            </Link>
          </div>
        </div>
      </section>

      <section className="container rkSection">
        <div className="rkSectionHead">
          <h2>Сейчас в кино</h2>
          <span className="rkSectionPill">онлайн-бронь</span>
        </div>
        <div className="rkGrid">
          {topMovies.map((m) => (
            <MovieCard
              key={m.id}
              movie={m}
              showtimes={showtimes.filter((s) => s.movieId === m.id)}
            />
          ))}
        </div>
        <div className="rkMore">
          <Link to="/afisha" className="rkLinkMore">
            Вся афиша →
          </Link>
        </div>
      </section>
    </main>
  );
}
