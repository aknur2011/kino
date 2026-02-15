import React, { useMemo, useState } from 'react';
import { useCinema } from '../context/CinemaContext';
import MovieCard from '../components/MovieCard/MovieCard';
import './Afisha.css';

const toMinutes = (time = '') => {
  const [h = '0', m = '0'] = time.split(':');
  return Number(h) * 60 + Number(m);
};

export default function Afisha() {
  const { movies, showtimesByMovie } = useCinema();
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('all');
  const [sortBy, setSortBy] = useState('rating');

  const genres = useMemo(
    () => ['all', ...new Set(movies.map((movie) => movie.genre))],
    [movies],
  );

  const filteredMovies = useMemo(() => {
    const query = search.trim().toLowerCase();
    const getFirstShowtime = (movieId) => showtimesByMovie[movieId]?.[0]?.time ?? '';

    return movies
      .filter((movie) => {
        const byGenre = genre === 'all' || movie.genre === genre;
        const byQuery =
          !query ||
          movie.title.toLowerCase().includes(query) ||
          movie.description.toLowerCase().includes(query);
        return byGenre && byQuery;
      })
      .sort((a, b) => {
        if (sortBy === 'title') return a.title.localeCompare(b.title, 'ru');
        if (sortBy === 'duration') return a.duration - b.duration;
        if (sortBy === 'showtime') {
          return toMinutes(getFirstShowtime(a.id) || '99:99') - toMinutes(getFirstShowtime(b.id) || '99:99');
        }
        return b.rating - a.rating;
      });
  }, [genre, movies, search, showtimesByMovie, sortBy]);

  return (
    <main className="container rkPage">
      <div className="rkPageHead">
        <h1>Афиша</h1>
        <p>Выбирай фильм, фильтруй жанры и быстро переходи к сеансу.</p>
      </div>

      <section className="rkFilters card">
        <label className="rkFilterField">
          Поиск
          <input
            type="search"
            placeholder="Название или описание"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>

        <label className="rkFilterField">
          Жанр
          <select value={genre} onChange={(event) => setGenre(event.target.value)}>
            {genres.map((item) => (
              <option key={item} value={item}>
                {item === 'all' ? 'Все жанры' : item}
              </option>
            ))}
          </select>
        </label>

        <label className="rkFilterField">
          Сортировка
          <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
            <option value="rating">По рейтингу</option>
            <option value="showtime">По ближайшему сеансу</option>
            <option value="title">По названию</option>
            <option value="duration">По длительности</option>
          </select>
        </label>
      </section>

      <p className="rkResultCount">Найдено фильмов: {filteredMovies.length}</p>

      {filteredMovies.length === 0 ? (
        <section className="rkEmptyState card">
          <h2>По вашему запросу ничего не найдено</h2>
          <p>Сбросьте фильтры или попробуйте другое название/жанр.</p>
          <button type="button" className="btn btnGhost" onClick={() => { setSearch(''); setGenre('all'); setSortBy('rating'); }}>
            Сбросить фильтры
          </button>
        </section>
      ) : (
        <div className="rkList">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} showtimes={showtimesByMovie[movie.id] || []} />
          ))}
        </div>
      )}
    </main>
  );
}
