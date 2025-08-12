import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem("myWatchlist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    setMovies([
      { id: 1, title: "Housefull 5", year: 2025, rating: 6.5 },
      { id: 2, title: "Stolen", year: 2025, rating: 7.2 },
      { id: 3, title: "Maalik", year: 2025, rating: 7.8 },
      { id: 4, title: "Sitaare Zameen Par", year: 2025, rating: 8.0 },
      { id: 5, title: "Kuberaa", year: 2025, rating: 7.5 },
      { id: 6, title: "Maa", year: 2025, rating: 8.3 },
      { id: 7, title: "Saiyaara", year: 2025, rating: 6.9 },
      { id: 8, title: "Metro... In Dino", year: 2025, rating: 7.4 },
      { id: 9, title: "Param Sundari", year: 2025, rating: 7.1 },
      { id: 10, title: "Son of Sardaar 2", year: 2025, rating: 6.8 },
      { id: 11, title: "Nikita Roy", year: 2025, rating: 7.0 },
      { id: 12, title: "Tanvi The Great", year: 2025, rating: 7.3 },
    ]);
  }, []);

  useEffect(() => {
    localStorage.setItem("myWatchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const isInWatchlist = (id) => watchlist.some((movie) => movie.id === id);

  const toggleWatchlist = (movie) => {
    if (isInWatchlist(movie.id)) {
      setWatchlist(watchlist.filter((m) => m.id !== movie.id));
    } else {
      setWatchlist([...watchlist, movie]);
    }
  };

  return (
    <div className="app">
      <header className="header">🎬 Bollywood Watchlist</header>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search movies..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
          aria-label="Search movies"
        />
      </div>

      <main>
        <h2 className="section-title">Latest Releases</h2>
        <div className="movie-grid no-image">
          {filteredMovies.length ? (
            filteredMovies.map((movie) => (
              <div className="movie-card" key={movie.id}>
                <div className="movie-info no-image-info">
                  <h3>{movie.title}</h3>
                  <p>Year: {movie.year}</p>
                  <p>⭐ {movie.rating}</p>
                  <button
                    className={
                      isInWatchlist(movie.id)
                        ? "btn remove-btn"
                        : "btn add-btn"
                    }
                    onClick={() => toggleWatchlist(movie)}
                  >
                    {isInWatchlist(movie.id)
                      ? "Remove from Watchlist"
                      : "Add to Watchlist"}
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="no-results">No movies found.</p>
          )}
        </div>

        <h2 className="section-title">My Watchlist</h2>
        {watchlist.length > 0 ? (
          <div className="movie-grid no-image">
            {watchlist.map((movie) => (
              <div className="movie-card watchlist-card" key={movie.id}>
                <div className="movie-info no-image-info">
                  <h3>{movie.title}</h3>
                  <p>Year: {movie.year}</p>
                  <p>⭐ {movie.rating}</p>
                  <button
                    className="btn remove-btn"
                    onClick={() => toggleWatchlist(movie)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-results">Your watchlist is empty.</p>
        )}
      </main>

      <footer className="footer">
        © {new Date().getFullYear()} Bollywood Watchlist
      </footer>
    </div>
  );
}

export default App;
