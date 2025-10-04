import React from 'react';
import '../Styles/MovieCard.css';
import type { Movie } from '../utils/api';

type MovieCardProps = {
  movie: Movie;
  onSelect: () => void;
};

const MovieCard: React.FC<MovieCardProps> = ({ movie, onSelect }) => {

  const getPoster = (m: Movie): string => {
    const candidate = (m.posterURL as string)
      || (m.poster as string)
      || (m as any).imageURL
      || (m as any).image
      || (m as any).posterUrl
      || '';
    const url = typeof candidate === 'string' ? candidate : '';
    if (!url) return `https://via.placeholder.com/300x420?text=${encodeURIComponent(m.title)}`;
    
    return url.startsWith('http:') ? url.replace('http:', 'https:') : url;
  };

  const [imgSrc, setImgSrc] = React.useState<string>(getPoster(movie));
  const handleImgError = () => {
    setImgSrc(`https://via.placeholder.com/300x420?text=${encodeURIComponent(movie.title)}`);
  };

  return (
    <article className="movie-card" onClick={onSelect} role="button" tabIndex={0}>
      <div className="poster">
        <img src={imgSrc} alt={movie.title} onError={handleImgError} loading="lazy" />
        {(movie.year || movie.releaseDate) && (
          <span className="badge-year">{String(movie.year ?? movie.releaseDate)}</span>
        )}
      </div>
      <div className="info">
        <h3>{movie.title}</h3>
        <p className="year">{movie.year ?? movie.releaseDate ?? ''}</p>
        <p className="summary">{movie.plot ? movie.plot.slice(0, 120) + '...' : (movie.description ? movie.description.slice(0,120)+'...' : '')}</p>
      </div>
    </article>
  );
};

export default MovieCard;
