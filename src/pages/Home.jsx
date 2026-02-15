import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useCinema } from '../context/CinemaContext';
import MovieCard from '../components/MovieCard/MovieCard';
import './Home.css';

export default function Home() {
  const { movies, showtimes, showtimesByMovie } = useCinema();
  const topMovies = movies.slice(0, 3);
  const stats = useMemo(() => {
    const sessions = showtimes.length;
    const prices = showtimes.map((showtime) => showtime.price);
    const minPrice = prices.length ? Math.min(...prices) : 0;
    const nearestTime = showtimes[0]?.time ?? '—';
    return [
      { label: 'Фильмов', value: movies.length },
      { label: 'Сеансов в расписании', value: sessions },
      { label: 'Ближайший сеанс', value: nearestTime },
      { label: 'Цена от', value: `${minPrice} сом` },
    ];
  }, [movies.length, showtimes]);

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
          <div className="rkHeroStats">
            {stats.map((item) => (
              <div key={item.label} className="rkHeroStatItem">
                <span>{item.value}</span>
                <small>{item.label}</small>
              </div>
            ))}
          </div>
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
              showtimes={showtimesByMovie[m.id] || []}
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
