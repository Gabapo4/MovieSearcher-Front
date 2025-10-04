import { useState } from "react";
import styles from "./SearcherMovies.module.css";
import useSearchStore from "../stores/useSearchStore.ts";
import { searchMovie } from "../services/search.ts";

function SeacherMovies() {
  const setMoviesSearched = useSearchStore((state) => state.setMoviesSearched);
  const moviesSearched = useSearchStore((state) => state.moviesSearched);
  const [movieName, setMovieName] = useState("");

  const handleInput = (e) => {
    setMovieName(e.target.value);
  };

  const handleSearch = () => {
    if (movieName.trim()) {
      const fetchMovie = async () => {
        const data = await searchMovie(movieName);
        if (data) {
          setMoviesSearched(data);
        }
      };
      fetchMovie();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch(movieName);
  };

  return (
    <div className={styles.searcherMain}>
      <div className={styles.inputsDivSearch}>
        <input
          value={movieName}
          onChange={(e) => handleInput(e)}
          onKeyDown={(e) => handleKeyDown(e)}
          placeholder="Nombre de Pelicula a buscar..."
        />
        <button className={styles.buttonSearch} onClick={() => handleSearch()}>
          🔍
        </button>
      </div>
      <div className={styles.searcherMovies}>
        {moviesSearched.length > 0 &&
          moviesSearched.map((movie) => (
            <div key={movie.id}>
              <img
                src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
              />
              <h2>{movie.title}</h2>
            </div>
          ))}
      </div>
    </div>
  );
}

export default SeacherMovies;
