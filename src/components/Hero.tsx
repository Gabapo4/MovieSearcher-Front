import { useState, useEffect } from "react";
import styles from "./Hero.module.css";
import { getTrendingMovies } from "../services/trending.ts";
import { searchMovie } from "../services/search.ts";
import { getRandomInt } from "../utils";

import useTrendingStore from "../stores/useTrendingStore.ts";
import useSearchStore from "../stores/useSearchStore.ts";

function Hero() {
  const [movie, setMovie] = useState("");

  const setTrendingMovies = useTrendingStore(
    (state) => state.setTrendingMovies
  );

  const setMoviesSearched = useSearchStore((state) => state.setMoviesSearched);

  useEffect(() => {
    const fetchMovie = async () => {
      const data = await getTrendingMovies();
      const data2 = await searchMovie("");
      if (data) {
        const numero = getRandomInt(1, 10);
        setMovie(data.results[numero]);
        setTrendingMovies(data.results);
        setMoviesSearched(data2);
      }
    };
    fetchMovie();
  }, []);

  return (
    <section className={styles.hero}>
      <div>
        <img src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`} />
      </div>
      <div>
        <h1>{movie.title}</h1>
        <p>{movie.overview}</p>
      </div>
    </section>
  );
}

export default Hero;
