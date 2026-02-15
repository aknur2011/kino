import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link } from 'react-router-dom';
import './Header.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);
  const burgerRef = useRef(null);
  const hasInteractedRef = useRef(false);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      hasInteractedRef.current = true;
      const firstLink = navRef.current?.querySelector('a');
      firstLink?.focus();
      return undefined;
    }
    if (hasInteractedRef.current) burgerRef.current?.focus();
    return undefined;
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
          ref={burgerRef}
          type="button"
          className={`rkBurger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          ref={navRef}
          id="main-navigation"
          className={`rkNav ${menuOpen ? 'open' : ''}`}
          aria-label="Основная навигация"
        >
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
