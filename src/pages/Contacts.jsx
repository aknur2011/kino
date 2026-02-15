import React from 'react';
import { useLocation } from 'react-router-dom';
import './Contacts.css';

export default function Contacts() {
  const location = useLocation();
  const bookingId = location.state?.bookingId;

  return (
    <main className="container rkContacts">
      <section className="rkContactsLeft">
        <h1>Контакты кинотеатра в Караколе</h1>
        <p className="rkMuted">
          Если нужна помощь по расписанию, билетам или возврату, свяжитесь с нами удобным способом.
        </p>

        <div className="rkContactsGrid">
          <article className="rkContactCard card">
            <h2>Телефон</h2>
            <a href="tel:+996555123456">+996 555 123 456</a>
            <p className="rkMuted">Ежедневно с 10:00 до 02:00</p>
          </article>

          <article className="rkContactCard card">
            <h2>Email</h2>
            <a href="mailto:info@yssyk-kol.kg">info@yssyk-kol.kg</a>
            <p className="rkMuted">Ответ в течение рабочего дня</p>
          </article>

          <article className="rkContactCard card">
            <h2>Адрес</h2>
            <p>г. Каракол, ул. Кирова 78</p>
            <a
              href="https://maps.google.com/?q=%D0%9A%D0%B0%D1%80%D0%B0%D0%BA%D0%BE%D0%BB%2C%20%D1%83%D0%BB.%20%D0%9A%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%2078"
              target="_blank"
              rel="noreferrer"
            >
              Открыть на карте
            </a>
          </article>
        </div>

        <section className="rkVisitCard card">
          <h2>Как нас найти</h2>
          <ul className="rkVisitList">
            <li>Ориентир: центр города, рядом с основными маршрутами.</li>
            <li>Вечерние сеансы заканчиваются после 00:00 — планируйте дорогу заранее.</li>
            <li>Билет можно показать с телефона, распечатывать не обязательно.</li>
          </ul>
        </section>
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
            <p className="rkMuted">Свяжитесь с нами по телефону или почте, поможем быстро.</p>
          </>
        )}

        <div className="rkSupportBox">
          <h3>Поддержка гостей</h3>
          <p className="rkMuted">По вопросам оплаты и бронирования отвечаем без длинного ожидания.</p>
          <a className="rkContactAction" href="mailto:info@yssyk-kol.kg">
            Написать в поддержку
          </a>
        </div>
      </section>
    </main>
  );
}
