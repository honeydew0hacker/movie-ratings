import MovieCard from "./movieCard";

function MovieList({ movies, onIncreaseRating, onDecreaseRating }) {
    return (
        <>
            {movies.length === 0 ? (
                <p>No movies available</p>
            ) : (
                movies.map((movie) => (
                    <MovieCard 
                    key={movie.id} 
                    movie={movie} 
                    onIncreaseRating={onIncreaseRating} 
                    onDecreaseRating={onDecreaseRating} />
                ))
            )}
        </>
    )
}

export default MovieList;