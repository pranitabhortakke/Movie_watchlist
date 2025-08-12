// src/components/MovieCard.js
import React from "react";

const MovieCard = ({ movie, removeMovie }) => {
  return (
    <div className="movie-card">
      <div className="movie-title">{movie.title}</div>
      <div className="movie-actions">
        <button onClick={() => removeMovie(movie.id)}>Remove</button>
      </div>
    </div>
  );
};

export default MovieCard;
