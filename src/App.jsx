import React from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="labyrinth-container">
      <div className="game-card">
        <h1 className="game-title">Вы стоите перед двумя дверями. Какую выберете?</h1>
        <div className="button-group">
          <button className="game-btn" onClick={() => navigate('/dead-end')}>
            Открыть левую дверь
          </button>
          <button className="game-btn" onClick={() => navigate('/treasure')}>
            Открыть правую дверь
          </button>
        </div>
      </div>
    </div>
  );
}

function DeadEnd() {
  const navigate = useNavigate();

  return (
    <div className="labyrinth-container">
      <div className="game-card">
        <h1 className="game-title">Здесь ничего нет, вы зашли в тупик...</h1>
        <div className="button-group">
          <button className="game-btn" onClick={() => navigate(-1)}>
            Вернуться назад
          </button>
        </div>
      </div>
    </div>
  );
}

function Treasure() {
  const navigate = useNavigate();

  return (
    <div className="labyrinth-container">
      <div className="game-card">
        <h1 className="game-title">Поздравляем! Вы нашли золото!</h1>
        <div className="button-group">
          <button className="game-btn btn-gold" onClick={() => navigate('/')}>
            Начать заново
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dead-end" element={<DeadEnd />} />
        <Route path="/treasure" element={<Treasure />} />
      </Routes>
    </BrowserRouter>
  );
}
