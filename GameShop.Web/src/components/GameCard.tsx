import { useNavigate } from 'react-router-dom';
import type { GameSummary } from '../types';
import './GameCard.css';

function getGenreColor(genre: string): string {
  const map: Record<string, string> = {
    'Fighting': 'var(--genre-fighting)',
    'RPG': 'var(--genre-rpg)',
    'Platformer': 'var(--genre-platformer)',
    'Racing': 'var(--genre-racing)',
    'Sports': 'var(--genre-sports)',
  };
  return map[genre] || 'var(--accent)';
}

function getGenreEmoji(genre: string): string {
  const map: Record<string, string> = {
    'Fighting': '\u{1F94A}',
    'RPG': '\u{2694}\u{FE0F}',
    'Platformer': '\u{1F3AE}',
    'Racing': '\u{1F3CE}\u{FE0F}',
    'Sports': '\u{26BD}',
  };
  return map[genre] || '\u{1F3AE}';
}

interface GameCardProps {
  game: GameSummary;
  index: number;
}

export default function GameCard({ game, index }: GameCardProps) {
  const navigate = useNavigate();
  const genreColor = getGenreColor(game.genre);
  const emoji = getGenreEmoji(game.genre);
  const delay = index * 60;

  return (
    <article
      className="game-card"
      style={{ animationDelay: `${delay}ms` }}
      onClick={() => navigate(`/games/${game.id}`)}
    >
      <div className="card-visual" style={{ '--genre-color': genreColor } as React.CSSProperties}>
        <div className="card-emoji">{emoji}</div>
        <div className="card-visual-grid">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="grid-dot" style={{ animationDelay: `${i * 80 + delay}ms` }} />
          ))}
        </div>
      </div>

      <div className="card-body">
        <div className="card-header">
          <h3 className="card-title">{game.name}</h3>
          <span className="card-genre" style={{ color: genreColor, borderColor: genreColor }}>
            {game.genre}
          </span>
        </div>

        <div className="card-footer">
          <span className="card-price">${game.price.toFixed(2)}</span>
          <span className="card-date">
            {new Date(game.releaseDate).toLocaleDateString('zh-CN', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            })}
          </span>
        </div>
      </div>

      <div className="card-shine" />
    </article>
  );
}
