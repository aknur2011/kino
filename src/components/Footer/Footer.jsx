import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="rkFooter">
      <div className="container rkFooterInner">
        <div className="rkFooterLeft">
          <img src="/logo.png" alt="Логотип" className="rkFooterLogo" />
          <div>
            <strong>Ыссык Кол Кинотеатр</strong>
            <div className="rkFooterSub">Онлайн‑покупка билетов и выбор мест</div>
          </div>
        </div>
        <div className="rkFooterRight">
          <span>10:00 — 02:00</span>
          <span className="dot" />
          <span>Каракол, ул. Кирова 78</span>
          <span className="dot" />
          <a href="tel:+996555123456">+996 555 123 456</a>
        </div>
      </div>
      <div className="container rkFooterNav">
        <Link to="/afisha">Афиша</Link>
        <Link to="/about">О нас</Link>
        <Link to="/contacts">Контакты</Link>
      </div>
    </footer>
  );
}
