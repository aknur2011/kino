import React, { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './pages/Home';
import Afisha from './pages/Afisha';
import Movie from './pages/Movie';
import SeatSelection from './pages/SeatSelection';
import About from './pages/About';
import Contacts from './pages/Contacts';
import Admin from './pages/Admin';
import { CinemaProvider } from './context/CinemaContext';
import './App.css';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <CinemaProvider>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/afisha" element={<Afisha />} />
        <Route path="/movie/:movieId" element={<Movie />} />
        <Route path="/movie/:movieId/showtime/:showtimeId" element={<SeatSelection />} />
        <Route path="/about" element={<About />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </CinemaProvider>
  );
}

export default App;
