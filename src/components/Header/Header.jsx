import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import './Header.css';

export default function Header() {
  return (
    <header className="rkHeader">
      <div className="container rkHeaderInner">
        <div className="rkLogoBlock">
          <Link to="/" className="rkLogo">
            <img src="/logo.png" alt="Ыссык Кол Кинотеатр" className="rkLogoImg" />
            <div className="rkLogoText">
              <span className="rkLogoName">
                <span className="rkLogoAccent">Ыссык Кол</span> Кинотеатр
              </span>
              <span className="rkLogoSub">сеансы · места · билеты</span>
            </div>
          </Link>
        </div>

        <nav className="rkNav">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'rkLink active' : 'rkLink')}>
            Главная
          </NavLink>
          <NavLink
            to="/afisha"
            className={({ isActive }) => (isActive ? 'rkLink active' : 'rkLink')}
          >
            Афиша
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? 'rkLink active' : 'rkLink')}
          >
            О нас
          </NavLink>
          <NavLink
            to="/contacts"
            className={({ isActive }) => (isActive ? 'rkLink active' : 'rkLink')}
          >
            Контакты
          </NavLink>
          <NavLink
            to="/admin"
            className={({ isActive }) => (isActive ? 'rkLink rkAdminLink active' : 'rkLink rkAdminLink')}
          >
            Админ
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

