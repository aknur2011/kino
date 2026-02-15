import React from 'react';
import './About.css';

export default function About() {
  return (
    <main className="container rkAbout">
      <section className="rkAboutHero card">
        <h1>О кинотеатре «Ыссык Кол» в Караколе</h1>
        <p className="rkAboutLead">
          Мы создали пространство, где поход в кино становится полноценным отдыхом: удобные залы, чистый звук,
          современная проекция и быстрый онлайн-сервис без очередей.
        </p>
        <p className="rkAboutMeta">Каракол, ул. Кирова 78 · ежедневно с 10:00 до 02:00</p>
      </section>

      <section className="rkAboutGrid">
        <article className="rkAboutFeature card">
          <h2>Комфорт для каждого сеанса</h2>
          <p>
            Просторные кресла, продуманная посадка и хорошая видимость экрана из любой зоны.
          </p>
        </article>
        <article className="rkAboutFeature card">
          <h2>Быстрая покупка билетов</h2>
          <p>
            Выбор мест и оформление заказа за пару минут с телефона или компьютера.
          </p>
        </article>
        <article className="rkAboutFeature card">
          <h2>Атмосфера города</h2>
          <p>
            Кинотеатр в центре Каракола, рядом с удобной транспортной развязкой и городскими кафе.
          </p>
        </article>
      </section>

      <section className="rkAboutDetails card">
        <h2>Что важно для наших гостей</h2>
        <ul>
          <li>Актуальная афиша и удобное расписание на каждый день</li>
          <li>Понятная схема зала и выбор мест до оплаты</li>
          <li>Поддержка по телефону и почте, если возникли вопросы по билету</li>
          <li>Вежливый сервис и помощь на месте перед началом сеанса</li>
          <li>Специальные показы и семейные посещения по выходным</li>
        </ul>
      </section>
    </main>
  );
}
