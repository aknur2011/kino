import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import './Header.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="rkHeader">
      <div className="container rkHeaderInner">
        <Link to="/" className="rkLogo" onClick={closeMenu}>
          <img src="/logo.png" alt="Ыссык Кол Кинотеатр" className="rkLogoImg" />
          <div className="rkLogoText">
            <span className="rkLogoName">
              <span className="rkLogoAccent">Ыссык Кол</span> Кинотеатр
            </span>
            <span className="rkLogoSub">сеансы · места · билеты</span>
          </div>
        </Link>

        <button
          type="button"
          className={`rkBurger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`rkNav ${menuOpen ? 'open' : ''}`}>
          <NavLink to="/" end onClick={closeMenu} className={({ isActive }) => (isActive ? 'rkLink active' : 'rkLink')}>
            Главная
          </NavLink>
          <NavLink to="/afisha" onClick={closeMenu} className={({ isActive }) => (isActive ? 'rkLink active' : 'rkLink')}>
            Афиша
          </NavLink>
          <NavLink to="/about" onClick={closeMenu} className={({ isActive }) => (isActive ? 'rkLink active' : 'rkLink')}>
            О нас
          </NavLink>
          <NavLink to="/contacts" onClick={closeMenu} className={({ isActive }) => (isActive ? 'rkLink active' : 'rkLink')}>
            Контакты
          </NavLink>
          <NavLink to="/admin" onClick={closeMenu} className={({ isActive }) => (isActive ? 'rkLink rkAdminLink active' : 'rkLink rkAdminLink')}>
            Админ
          </NavLink>
        </nav>
      </div>
      {menuOpen && <div className="rkNavOverlay" onClick={closeMenu} aria-hidden="true" />}
    </header>
  );
}
