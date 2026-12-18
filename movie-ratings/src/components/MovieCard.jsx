function MovieCard({
  movie,
  onIncreaseRating,
  onDecreaseRating,
  onResetRating,
}) {
  return (
    <div>
      <h2>{movie.title}</h2>
      <p>Rating: {movie.rating} ⭐️</p>

      <button type="button" onClick={() => onIncreaseRating(movie)}>Add Star</button>
      <button type="button" onClick={() => onDecreaseRating(movie)}>Remove Star</button>
      <button type="button" onClick={() => onResetRating(movie)}>Reset</button>
    </div>
  );
}

export default MovieCard;