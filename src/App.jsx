import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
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

function App() {
  return (
    <CinemaProvider>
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
