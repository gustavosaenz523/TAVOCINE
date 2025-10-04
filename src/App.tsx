import React, { useEffect, useState } from 'react';
import Header from './components/Header.tsx';
import SearchBar from './components/SearchBarc.tsx';
import MovieList from './components/MovieList.tsx';
import MovieDetails from './components/MovieDetails.tsx';
import Pagination from './components/paginatio.tsx';
import { fetchByCategory, type Movie } from './utils/api.tsx';
import './Styles/App.css';

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [category, setCategory] = useState('comedy');
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<Movie | null>(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 8;

  useEffect(() => {
    setLoading(true);
    fetchByCategory(category)
      .then(data => {
        const normalized = Array.isArray(data)
          ? data
          : (data && Array.isArray((data as any).results) ? (data as any).results : []);
        setMovies(normalized as Movie[]);
        setPage(1);
      })
      .catch(err => {
        console.error(err);
        setMovies([]);
      })
      .finally(() => setLoading(false));
  }, [category]);

  
  const safeMovies = Array.isArray(movies) ? movies : [];
  const filtered = safeMovies.filter(m => {
    if (!m || !m.title) return false;
    return m.title.toLowerCase().includes(query.toLowerCase());
  });

  const start = (page - 1) * PAGE_SIZE;
  const paginated = filtered.slice(start, start + PAGE_SIZE);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  return (
    <div className="app">
      <Header onChangeCategory={c => setCategory(c)} />
      <main className="main">
        <div className="controls">
          <SearchBar value={query} onSearch={setQuery} />
          <div className="category-note">Categoría: <strong>{category}</strong></div>
        </div>

        {loading ? (
          <div className="loading">Cargando películas...</div>
        ) : (
          <>
            <MovieList
              movies={paginated}
              onSelect={m => setSelected(m)}
            />

            <Pagination
              page={page}
              totalPages={totalPages}
              onPrev={() => setPage(p => p - 1)}
              onNext={() => setPage(p => p + 1)}
            />
          </>
        )}

        {selected && (
          <MovieDetails movie={selected} onClose={() => setSelected(null)} />
        )}
      </main>
      <footer className="footer">App de películas - Trabajo de 5° semestre</footer>
    </div>
  );
}

export default App;
