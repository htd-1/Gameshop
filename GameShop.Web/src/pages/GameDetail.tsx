import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { gamesApi, genresApi } from '../services/api';
import type { GameDetails, Genre } from '../types';
import './GameDetail.css';

function getGenreColor(genreId: number, genres: Genre[]): string {
  const genre = genres.find((g) => g.id === genreId);
  const colorMap: Record<string, string> = {
    Fighting: 'var(--genre-fighting)',
    RPG: 'var(--genre-rpg)',
    Platformer: 'var(--genre-platformer)',
    Racing: 'var(--genre-racing)',
    Sports: 'var(--genre-sports)',
  };
  return genre ? colorMap[genre.name] || 'var(--accent)' : 'var(--accent)';
}

function getGenreName(genreId: number, genres: Genre[]): string {
  return genres.find((g) => g.id === genreId)?.name || 'Unknown';
}

function getGenreEmoji(genreId: number, genres: Genre[]): string {
  const name = getGenreName(genreId, genres);
  const map: Record<string, string> = {
    Fighting: '\u{1F94A}',
    RPG: '\u{2694}\u{FE0F}',
    Platformer: '\u{1F3AE}',
    Racing: '\u{1F3CE}\u{FE0F}',
    Sports: '\u{26BD}',
  };
  return map[name] || '\u{1F3AE}';
}

export default function GameDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [game, setGame] = useState<GameDetails | null>(null);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!id) return;
    Promise.all([gamesApi.getById(Number(id)), genresApi.getAll()])
      .then(([gameData, genresData]) => {
        setGame(gameData);
        setGenres(genresData);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!game || deleting) return;
    setDeleting(true);
    try {
      await gamesApi.delete(game.id);
      navigate('/');
    } catch {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="detail-loading">
        <div className="detail-skeleton">
          <div className="ds-visual" />
          <div className="ds-content">
            <div className="ds-line ds-line-lg" />
            <div className="ds-line ds-line-md" />
            <div className="ds-line ds-line-sm" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !game) {
    return (
      <div className="detail-error">
        <div className="error-icon">!</div>
        <h2>游戏未找到</h2>
        <p>{error || '该游戏不存在或已被删除'}</p>
        <button className="btn-back" onClick={() => navigate('/')}>
          返回游戏库
        </button>
      </div>
    );
  }

  const genreColor = getGenreColor(game.genre, genres);
  const genreName = getGenreName(game.genre, genres);
  const genreEmoji = getGenreEmoji(game.genre, genres);

  return (
    <div className="detail-page" style={{ '--genre-color': genreColor } as React.CSSProperties}>
      <div className="detail-hero">
        <div className="hero-pattern">
          {[...Array(16)].map((_, i) => (
            <div
              key={i}
              className="pattern-cell"
              style={{ animationDelay: `${i * 100}ms` }}
            />
          ))}
        </div>
        <div className="hero-emoji">{genreEmoji}</div>
      </div>

      <div className="detail-content">
        <button className="btn-back-link" onClick={() => navigate('/')}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          返回游戏库
        </button>

        <div className="detail-header">
          <div>
            <span className="detail-genre-badge" style={{ color: genreColor, borderColor: genreColor }}>
              {genreName}
            </span>
            <h1 className="detail-title">{game.name}</h1>
          </div>
          <div className="detail-price">${game.price.toFixed(2)}</div>
        </div>

        <div className="detail-meta">
          <div className="meta-item">
            <span className="meta-label">发行日期</span>
            <span className="meta-value">
              {new Date(game.releaseDate).toLocaleDateString('zh-CN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
          </div>
          <div className="meta-divider" />
          <div className="meta-item">
            <span className="meta-label">游戏类型</span>
            <span className="meta-value">{genreName}</span>
          </div>
          <div className="meta-divider" />
          <div className="meta-item">
            <span className="meta-label">游戏 ID</span>
            <span className="meta-value">#{game.id}</span>
          </div>
        </div>

        <div className="detail-actions">
          <button
            className="btn-action btn-edit"
            onClick={() => navigate(`/games/${game.id}/edit`)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" strokeLinecap="round" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            编辑
          </button>
          <button
            className="btn-action btn-delete"
            onClick={handleDelete}
            disabled={deleting}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" strokeLinecap="round" />
              <line x1="10" y1="11" x2="10" y2="17" />
              <line x1="14" y1="11" x2="14" y2="17" />
            </svg>
            {deleting ? '删除中...' : '删除'}
          </button>
        </div>
      </div>
    </div>
  );
}
