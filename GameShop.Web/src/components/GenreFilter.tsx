import type { Genre } from '../types';
import './GenreFilter.css';

interface GenreFilterProps {
  genres: Genre[];
  selected: string;
  onChange: (genre: string) => void;
}

export default function GenreFilter({ genres, selected, onChange }: GenreFilterProps) {
  return (
    <div className="genre-filter">
      <button
        className={`genre-chip ${selected === '' ? 'active' : ''}`}
        onClick={() => onChange('')}
      >
        全部
      </button>
      {genres.map((genre) => (
        <button
          key={genre.id}
          className={`genre-chip genre-${genre.name.toLowerCase()} ${selected === genre.name ? 'active' : ''}`}
          onClick={() => onChange(genre.name === selected ? '' : genre.name)}
        >
          {genre.name}
        </button>
      ))}
    </div>
  );
}
