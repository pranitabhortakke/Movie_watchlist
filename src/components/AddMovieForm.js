import React, { useState } from 'react';
import { useWatchlist } from '../context/WatchlistContext';

export default function AddMovieForm() {
  const { addMovie } = useWatchlist();
  const [title, setTitle] = useState('');
  const [year, setYear] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    if (!title.trim()) return;

    const movie = {
      id: Date.now().toString(),
      title,
      year,
      notes,
      watched: false,
      addedAt: Date.now()
    };

    addMovie(movie);
    setTitle('');
    setYear('');
    setNotes('');
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Add Movie</h2>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" />
      <input value={year} onChange={e => setYear(e.target.value)} placeholder="Year" />
      <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Notes" />
      <button type="submit">Add</button>
    </form>
  );
}
