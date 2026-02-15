import React, { useState } from 'react';
import { useCinema } from '../context/CinemaContext';
import './Admin.css';

const ADMIN_PASSWORD = 'admin123';

export default function Admin() {
  const {
    movies,
    halls,
    showtimes,
    bookings,
    isAdmin,
    setAdminAuthenticated,
    addMovie,
    deleteMovie,
    addHall,
    addShowtime,
    deleteShowtime,
  } = useCinema();

  const [tab, setTab] = useState('movies');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [noticeType, setNoticeType] = useState('ok');

  const [movieForm, setMovieForm] = useState({
    title: '',
    genre: '',
    duration: '',
    rating: '',
    ageLimit: '12+',
    poster: '',
    description: '',
  });

  const [hallForm, setHallForm] = useState({
    name: '',
    rows: 5,
    cols: 8,
  });

  const [showtimeForm, setShowtimeForm] = useState({
    movieId: '',
    hallId: '',
    time: '',
    price: '',
  });

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAdminAuthenticated(true);
      setError('');
    } else {
      setError('Неверный пароль');
    }
  };

  const handleAddMovie = (e) => {
    e.preventDefault();
    if (!movieForm.title.trim() || !movieForm.genre.trim()) {
      setNotice('Заполните название и жанр фильма.');
      setNoticeType('error');
      return;
    }
    addMovie({
      ...movieForm,
      duration: Number(movieForm.duration) || 90,
      rating: Math.max(0, Math.min(10, Number(movieForm.rating) || 7)),
      poster: movieForm.poster.trim() || '/cinema-building.jpg',
    });
    setNotice('Фильм добавлен.');
    setNoticeType('ok');
    setMovieForm({
      title: '',
      genre: '',
      duration: '',
      rating: '',
      ageLimit: '12+',
      poster: '',
      description: '',
    });
  };

  const handleAddHall = (e) => {
    e.preventDefault();
    if (!hallForm.name.trim()) return;
    addHall({
      ...hallForm,
      rows: Math.max(3, Number(hallForm.rows) || 5),
      cols: Math.max(4, Number(hallForm.cols) || 8),
    });
    setNotice('Зал добавлен.');
    setNoticeType('ok');
    setHallForm({ name: '', rows: 5, cols: 8 });
  };

  const handleAddShowtime = (e) => {
    e.preventDefault();
    if (!showtimeForm.movieId || !showtimeForm.hallId || !showtimeForm.time) return;
    addShowtime({
      ...showtimeForm,
      price: Math.max(100, Number(showtimeForm.price) || 300),
    });
    setNotice('Сеанс добавлен.');
    setNoticeType('ok');
    setShowtimeForm({ movieId: '', hallId: '', time: '', price: '' });
  };

  const handleDeleteMovie = (id, title) => {
    if (!window.confirm(`Удалить фильм "${title}" и все его сеансы?`)) return;
    deleteMovie(id);
    setNotice('Фильм удален.');
    setNoticeType('ok');
  };

  const handleDeleteShowtime = (id) => {
    if (!window.confirm('Удалить этот сеанс и связанные бронирования?')) return;
    deleteShowtime(id);
    setNotice('Сеанс удален.');
    setNoticeType('ok');
  };

  if (!isAdmin) {
    return (
      <main className="container rkAdmin">
        <section className="rkAdminAuth card">
          <h1>Админ-панель Ыссык Кол Кинотеатр</h1>
          <p>Введите пароль, чтобы управлять фильмами, залами и сеансами.</p>
          <form onSubmit={handleLogin} className="rkAdminAuthForm">
            <input
              type="password"
              placeholder="Пароль "
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {error && <p className="rkAdminError">{error}</p>}
            <button className="btn btnPrimary" type="submit">
              Войти
            </button>
          </form>
        </section>
      </main>
    );
  }

  return (
    <main className="container rkAdmin">
      <aside className="rkAdminSidebar card">
        <h2>Управление</h2>
        <button
          className={tab === 'movies' ? 'rkSidebarBtn active' : 'rkSidebarBtn'}
          onClick={() => setTab('movies')}
        >
          Фильмы
        </button>
        <button
          className={tab === 'halls' ? 'rkSidebarBtn active' : 'rkSidebarBtn'}
          onClick={() => setTab('halls')}
        >
          Залы
        </button>
        <button
          className={tab === 'showtimes' ? 'rkSidebarBtn active' : 'rkSidebarBtn'}
          onClick={() => setTab('showtimes')}
        >
          Сеансы
        </button>
        <button
          className={tab === 'bookings' ? 'rkSidebarBtn active' : 'rkSidebarBtn'}
          onClick={() => setTab('bookings')}
        >
          Бронирования
        </button>
        <button
          className="rkSidebarBtn rkSidebarLogout"
          onClick={() => setAdminAuthenticated(false)}
        >
          Выйти
        </button>
      </aside>

      <section className="rkAdminContent card">
        {notice && (
          <p className={noticeType === 'error' ? 'rkAdminNotice rkAdminNoticeError' : 'rkAdminNotice'}>
            {notice}
          </p>
        )}
        {tab === 'movies' && (
          <div className="rkAdminPanel">
            <h1>Фильмы</h1>
            <form className="rkAdminForm" onSubmit={handleAddMovie}>
              <input
                placeholder="Название"
                value={movieForm.title}
                onChange={(e) => setMovieForm({ ...movieForm, title: e.target.value })}
                required
              />
              <input
                placeholder="Жанр"
                value={movieForm.genre}
                onChange={(e) => setMovieForm({ ...movieForm, genre: e.target.value })}
                required
              />
              <input
                placeholder="Длительность (мин)"
                type="number"
                value={movieForm.duration}
                onChange={(e) => setMovieForm({ ...movieForm, duration: e.target.value })}
                min="1"
              />
              <input
                placeholder="Рейтинг"
                type="number"
                step="0.1"
                value={movieForm.rating}
                onChange={(e) => setMovieForm({ ...movieForm, rating: e.target.value })}
                min="0"
                max="10"
              />
              <input
                placeholder="Возраст (12+)"
                value={movieForm.ageLimit}
                onChange={(e) => setMovieForm({ ...movieForm, ageLimit: e.target.value })}
              />
              <input
                placeholder="Постер (URL)"
                value={movieForm.poster}
                onChange={(e) => setMovieForm({ ...movieForm, poster: e.target.value })}
              />
              <textarea
                placeholder="Описание"
                value={movieForm.description}
                onChange={(e) => setMovieForm({ ...movieForm, description: e.target.value })}
                required
              />
              <button className="btn btnPrimary" type="submit">
                Добавить фильм
              </button>
            </form>
            <ul className="rkAdminList">
              {movies.map((m) => (
                <li key={m.id} className="rkAdminListItem">
                  <div>
                    <strong>{m.title}</strong> · {m.genre} · {m.duration} мин
                  </div>
                  <button className="rkAdminSmallLink" onClick={() => handleDeleteMovie(m.id, m.title)}>
                    удалить
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {tab === 'halls' && (
          <div className="rkAdminPanel">
            <h1>Залы</h1>
            <form className="rkAdminForm" onSubmit={handleAddHall}>
              <input
                placeholder="Название зала"
                value={hallForm.name}
                onChange={(e) => setHallForm({ ...hallForm, name: e.target.value })}
                required
              />
              <input
                placeholder="Рядов"
                type="number"
                value={hallForm.rows}
                onChange={(e) => setHallForm({ ...hallForm, rows: e.target.value })}
                min="3"
              />
              <input
                placeholder="Мест в ряду"
                type="number"
                value={hallForm.cols}
                onChange={(e) => setHallForm({ ...hallForm, cols: e.target.value })}
                min="4"
              />
              <button className="btn btnPrimary" type="submit">
                Добавить зал
              </button>
            </form>
            <ul className="rkAdminList">
              {halls.map((h) => (
                <li key={h.id} className="rkAdminListItem">
                  <div>
                    <strong>{h.name}</strong> · {h.rows} рядов × {h.cols} мест
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {tab === 'showtimes' && (
          <div className="rkAdminPanel">
            <h1>Сеансы</h1>
            <form className="rkAdminForm" onSubmit={handleAddShowtime}>
              <select
                value={showtimeForm.movieId}
                onChange={(e) =>
                  setShowtimeForm({ ...showtimeForm, movieId: e.target.value })
                }
                required
              >
                <option value="">Фильм</option>
                {movies.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.title}
                  </option>
                ))}
              </select>
              <select
                value={showtimeForm.hallId}
                onChange={(e) =>
                  setShowtimeForm({ ...showtimeForm, hallId: e.target.value })
                }
                required
              >
                <option value="">Зал</option>
                {halls.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.name}
                  </option>
                ))}
              </select>
              <input
                placeholder="Время"
                type="time"
                value={showtimeForm.time}
                onChange={(e) =>
                  setShowtimeForm({ ...showtimeForm, time: e.target.value })
                }
                required
              />
              <input
                placeholder="Цена (сом)"
                type="number"
                value={showtimeForm.price}
                onChange={(e) =>
                  setShowtimeForm({ ...showtimeForm, price: e.target.value })
                }
                min="100"
              />
              <button className="btn btnPrimary" type="submit">
                Добавить сеанс
              </button>
            </form>
            <ul className="rkAdminList">
              {showtimes.map((s) => {
                const movie = movies.find((m) => m.id === s.movieId);
                const hall = halls.find((h) => h.id === s.hallId);
                return (
                  <li key={s.id} className="rkAdminListItem">
                    <div>
                      <strong>{s.time}</strong> · {movie?.title ?? 'Фильм'} ·{' '}
                      {hall?.name ?? 'Зал'} · {s.price} сом
                    </div>
                    <button className="rkAdminSmallLink" onClick={() => handleDeleteShowtime(s.id)}>
                      удалить
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {tab === 'bookings' && (
          <div className="rkAdminPanel">
            <h1>Бронирования</h1>
            {bookings.length === 0 && <p className="rkAdminMuted">Пока нет купленных билетов.</p>}
            <ul className="rkAdminList">
              {bookings.map((b) => {
                const show = showtimes.find((s) => s.id === b.showtimeId);
                const movie = show ? movies.find((m) => m.id === show.movieId) : null;
                return (
                  <li key={b.id} className="rkAdminListItem">
                    <div>
                      <strong>{movie?.title ?? 'Фильм'}</strong> · {show?.time ?? 'Сеанс'} ·
                      мест: {b.seats.join(', ')}
                    </div>
                    <div className="rkAdminSub">
                      {b.customerName} · {b.customerEmail}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </section>
    </main>
  );
}
