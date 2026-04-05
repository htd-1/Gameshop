import { useState, useEffect } from 'react';
import { gamesApi, genresApi } from '../services/api';
import type { GameSummary, Genre } from '../types';
import GameCard from '../components/GameCard';
import GenreFilter from '../components/GenreFilter';
import './Home.css';

export default function Home() {
  const [games, setGames] = useState<GameSummary[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [genreFilter, setGenreFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    Promise.all([gamesApi.getAll(), genresApi.getAll()])
      .then(([gamesData, genresData]) => {
        setGames(gamesData);
        setGenres(genresData);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = games.filter((game) => {
    const matchGenre = !genreFilter || game.genre === genreFilter;
    const matchSearch =
      !searchQuery ||
      game.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchGenre && matchSearch;
  });

  if (error) {
    return (
      <div className="error-state">
        <div className="error-icon">!</div>
        <h2>加载失败</h2>
        <p>{error}</p>
        <button className="btn-retry" onClick={() => window.location.reload()}>
          重新加载
        </button>
      </div>
    );
  }

  return (
    <div className="home-page">
      <header className="home-header">
        <div className="header-content">
          <div className="header-badge">GAME LIBRARY</div>
          <h1 className="header-title">
            发现你的
            <span className="title-gradient">下一款游戏</span>
          </h1>
          <p className="header-subtitle">
            浏览我们精心挑选的游戏库，找到属于你的冒险旅程
          </p>
        </div>
        <div className="header-stats">
          <div className="stat">
            <span className="stat-value">{games.length}</span>
            <span className="stat-label">款游戏</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-value">{genres.length}</span>
            <span className="stat-label">种类型</span>
          </div>
        </div>
      </header>

      <div className="home-toolbar">
        <div className="search-box">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            placeholder="搜索游戏..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <GenreFilter
          genres={genres}
          selected={genreFilter}
          onChange={setGenreFilter}
        />
      </div>

      {loading ? (
        <div className="loading-grid">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="skeleton-card">
              <div className="skeleton-visual" />
              <div className="skeleton-body">
                <div className="skeleton-line skeleton-title" />
                <div className="skeleton-line skeleton-subtitle" />
              </div>
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" strokeLinecap="round" />
              <path d="M8 11h6" strokeLinecap="round" />
            </svg>
          </div>
          <h3>没有找到游戏</h3>
          <p>尝试更换筛选条件或搜索关键词</p>
        </div>
      ) : (
        <div className="games-grid">
          {filtered.map((game, i) => (
            <GameCard key={game.id} game={game} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
