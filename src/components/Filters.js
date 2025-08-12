import React from 'react';
import { useWatchlist } from '../context/WatchlistContext';

export default function Filters() {
  const { state, setSearch, setFilter, setSort } = useWatchlist();

  return (
    <div className="filters">
      <h3>Search & Filters</h3>
      <input
        value={state.search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search title"
      />
      <select value={state.filter} onChange={e => setFilter(e.target.value)}>
        <option value="ALL">All</option>
        <option value="WATCHED">Watched</option>
        <option value="UNWATCHED">Unwatched</option>
      </select>
      <select value={state.sortBy} onChange={e => setSort(e.target.value)}>
        <option value="ADDED_DESC">Newest</option>
        <option value="ADDED_ASC">Oldest</option>
        <option value="TITLE_ASC">Title A-Z</option>
        <option value="TITLE_DESC">Title Z-A</option>
      </select>
    </div>
  );
}
