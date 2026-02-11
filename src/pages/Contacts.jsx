import React from 'react';
import { useLocation } from 'react-router-dom';
import './Contacts.css';

export default function Contacts() {
  const location = useLocation();
  const bookingId = location.state?.bookingId;

  return (
    <main className="container rkContacts">
      <section className="rkContactsLeft">
        <h1>Контакты</h1>
        <p className="rkMuted">
          Если нужна помощь — напиши или позвони. Мы работаем каждый день с 10:00 до 02:00.
        </p>
        <ul className="rkContactsList">
          <li>
            Телефон: <a href="tel:+996555123456">+996 555 123 456</a>
          </li>
          <li>
            Email: <a href="mailto:info@yssyk-kol.kg">info@yssyk-kol.kg</a>
          </li>
          <li>Адрес: г. Каракол, ул. Кирова 78</li>
        </ul>
      </section>

      <section className="rkContactsRight card">
        {bookingId ? (
          <>
            <h2>Спасибо за покупку!</h2>
            <p>
              Номер брони: <strong>{bookingId}</strong>
            </p>
            <p className="rkMuted">Билеты отправлены на ваш email.</p>
          </>
        ) : (
          <>
            <h2>Есть вопросы?</h2>
            <p className="rkMuted">Мы всегда на связи.</p>
          </>
        )}
      </section>
    </main>
  );
}

