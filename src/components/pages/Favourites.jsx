import "../../css/Favorites.css";
import { useMovieContext } from "../../contexts/MovieContext";
import MovieCard from "../MovieCard";

function Favourite() {
    const { favorites } = useMovieContext();
    if (favorites) {
        return (
            <div className="favorites">
                <h2>Your Favorites</h2>
                <div className="Movies-grid">
                    {favorites.map((movie) =>

                    (
                        <MovieCard movie={movie} key={movie.id} />
                    ))}
                </div>
            </div>
        );
    }

    return <div className="favourites-empty">
        <h2>No Favoutites movies yet</h2>
        <p>Start adding movies to your Favourites</p>
    </div>
}


export default Favourite