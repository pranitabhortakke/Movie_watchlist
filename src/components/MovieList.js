import React, { useMemo } from 'react';
import { useWatchlist } from '../context/WatchlistContext';
import MovieCard from './MovieCard';

export default function MovieList() {
  const { state } = useWatchlist();

  const filtered = useMemo(() => {
    let list = [...state.movies];
    if (state.search) list = list.filter(m => m.title.toLowerCase().includes(state.search.toLowerCase()));
    if (state.filter === 'WATCHED') list = list.filter(m => m.watched);
    if (state.filter === 'UNWATCHED') list = list.filter(m => !m.watched);

    switch (state.sortBy) {
      case 'ADDED_ASC': list.sort((a, b) => a.addedAt - b.addedAt); break;
      case 'ADDED_DESC': list.sort((a, b) => b.addedAt - a.addedAt); break;
      case 'TITLE_ASC': list.sort((a, b) => a.title.localeCompare(b.title)); break;
      case 'TITLE_DESC': list.sort((a, b) => b.title.localeCompare(a.title)); break;
      default: break;
    }

    return list;
  }, [state.movies, state.search, state.filter, state.sortBy]);

  if (!filtered.length) {
    return <div className="empty">No movies found.</div>;
  }

  return (
    <div className="movie-list">
      {filtered.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}
