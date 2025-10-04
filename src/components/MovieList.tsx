import React from 'react';
import MovieCard from './MovieCard.tsx';
import '../Styles/MovieList.css';

import type { Movie } from '../utils/api';

type MovieListProps = {
  movies: Movie[];
  onSelect: (movie: Movie) => void;
};

export default function MovieList({ movies, onSelect }: MovieListProps) {
  if (!movies || movies.length === 0) {
    return <div className="empty">No se encontraron películas.</div>;
  }
  return (
    <section className="movie-list">
      {movies.map(movie => (
        <MovieCard key={movie.id ?? movie.title} movie={movie} onSelect={() => onSelect(movie)} />
      ))}
    </section>
  );
}
