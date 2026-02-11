import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useCinema } from '../context/CinemaContext';
import styles from './SeatSelection.module.css';

export default function SeatSelection() {
  const { movieId, showtimeId } = useParams();
  const navigate = useNavigate();
  const { movies, showtimes, halls, bookings, bookSeats } = useCinema();

  const movie = movies.find((m) => m.id === movieId);
  const showtime = showtimes.find((s) => s.id === showtimeId);
  const hall = showtime ? halls.find((h) => h.id === showtime.hallId) : null;

  const [selectedSeats, setSelectedSeats] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const bookedSeats = useMemo(() => {
    return bookings
      .filter((b) => b.showtimeId === showtimeId)
      .flatMap((b) => b.seats);
  }, [bookings, showtimeId]);

  if (!movie || !showtime || !hall) {
    return (
      <main className={`${styles.layout} container`}>
        <section className={`${styles.notFound} card`}>
          <h1>Сеанс не найден</h1>
          <Link to="/afisha" className="btn btnPrimary">
            ← Вернуться в афишу
          </Link>
        </section>
      </main>
    );
  }

  const seatId = (r, c) => `${r}-${c}`;
  const isSeatBooked = (id) => bookedSeats.includes(id);

  const toggleSeat = (id) => {
    if (isSeatBooked(id)) return;
    setSelectedSeats((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const totalPrice = selectedSeats.length * showtime.price;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!selectedSeats.length) {
      setError('Выберите хотя бы одно место');
      return;
    }
    if (!name.trim() || !email.trim()) {
      setError('Заполните имя и email');
      return;
    }
    setIsSubmitting(true);
    const booking = bookSeats({
      showtimeId,
      seats: selectedSeats,
      customerName: name.trim(),
      customerEmail: email.trim(),
    });
    setTimeout(() => {
      setIsSubmitting(false);
      navigate('/contacts', { state: { bookingId: booking.id } });
    }, 400);
  };

  return (
    <main className={`${styles.layout} container`}>
      <section className={`${styles.seatMap} card`}>
        <div className={styles.header}>
          <div>
            <h1>{movie.title}</h1>
            <p className={styles.meta}>
              {showtime.time} · {hall.name}
            </p>
          </div>
          <Link to={`/movie/${movie.id}`} className={styles.backLink}>
            ← К выбору сеанса
          </Link>
        </div>

        <h2 className={styles.subtitle}>Выберите места</h2>
        <div className={styles.screen}>
          <span className={styles.screenGlow} />
          ЭКРАН
        </div>

        <div className={styles.hall}>
          {Array.from({ length: hall.rows }, (_, r) => (
            <div className={styles.row} key={r}>
              <span className={styles.rowLabel}>{r + 1}</span>
              {Array.from({ length: hall.cols }, (_, c) => {
                const id = seatId(r + 1, c + 1);
                const booked = isSeatBooked(id);
                const selected = selectedSeats.includes(id);
                return (
                  <button
                    key={id}
                    type="button"
                    className={`${styles.seat} ${booked ? styles.booked : ''} ${selected ? styles.selected : ''}`}
                    onClick={() => toggleSeat(id)}
                    disabled={booked}
                    aria-pressed={selected}
                  >
                    {c + 1}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className={styles.legend}>
          <span><span className={`${styles.seat} ${styles.legendSeat}`} /> свободно</span>
          <span><span className={`${styles.seat} ${styles.legendSeat} ${styles.selected}`} /> выбрано</span>
          <span><span className={`${styles.seat} ${styles.legendSeat} ${styles.booked}`} /> занято</span>
        </div>
      </section>

      <aside className={`${styles.booking} card`}>
        <h2>Оформление заказа</h2>
        <p className={styles.summary}>
          Билетов: <strong>{selectedSeats.length}</strong> · Итого:{' '}
          <strong>{totalPrice} сом</strong>
        </p>
        <form onSubmit={handleSubmit} className={styles.form}>
          <label>
            Имя
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Как к вам обращаться"
            />
          </label>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Билеты придут на почту"
            />
          </label>
          {error && <p className={styles.error}>{error}</p>}
          <button
            type="submit"
            className={`btn btnPrimary ${styles.submitBtn}`}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Покупаем…' : 'Купить билеты'}
          </button>
        </form>
      </aside>
    </main>
  );
}
