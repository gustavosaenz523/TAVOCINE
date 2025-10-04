import React from 'react';
import '../Styles/MovieList.css';
import type { Movie } from '../utils/api';

type MovieDetailsProps = {
  movie: Movie;
  onClose: () => void;
};

export default function MovieDetails({ movie, onClose }: MovieDetailsProps) {
  const poster = movie.posterURL || movie.poster || `https://via.placeholder.com/400x600?text=${encodeURIComponent(movie.title)}`;

  const year = movie.year ?? movie.releaseDate ?? 'N/A';
  const genres = (movie.genre ?? (movie as any).genres) as string[] | string | undefined;
  const director = movie.director as string | undefined;
  const cast = (movie.cast ?? (movie as any).actors) as string[] | string | undefined;
  const runtime = (movie.runtime ?? (movie as any).runTime ?? (movie as any).lengthMinutes ?? (movie as any).length ?? (movie as any).minutes ?? (movie as any).duration) as number | string | undefined;
  const rating = (movie as any).imdbRating ?? (movie as any).rating ?? (movie as any).rottenTomatoesScore;
  const description = movie.plot ?? movie.description ?? (movie as any).overview ?? 'Sin descripción';

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>X</button>
        <div className="modal-content">
          <img src={poster} alt={movie.title} className="modal-poster" />
          <div className="modal-info">
            <h2>{movie.title}</h2>
            <p><strong>Año:</strong> {year}</p>
            {genres && (
              <p><strong>Género:</strong> {Array.isArray(genres) ? genres.join(', ') : genres}</p>
            )}
            {director && <p><strong>Director:</strong> {director}</p>}
            {cast && (
              <p><strong>Actores:</strong> {Array.isArray(cast) ? cast.join(', ') : cast}</p>
            )}
            {runtime && <p><strong>Duración:</strong> {runtime}{typeof runtime === 'number' ? ' min' : ''}</p>}
            {rating && <p><strong>Calificación:</strong> {rating}</p>}
            <p className="full-plot">{description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
