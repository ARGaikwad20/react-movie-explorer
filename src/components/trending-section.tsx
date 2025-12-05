import { no_poster } from "@assets";
import { useMovies } from "@contexts";
import React from "react";

const TrendingSection = () => {
  const { trendingMovies } = useMovies();

  return (
    <section className="trending">
      <h2> Trending Movies </h2>
      <ul>
        {trendingMovies.slice(0, 10).map((movie, index) => (
          <React.Fragment key={movie.id}>
            <li>
              <p> {index + 1} </p>
              <img
                alt={movie.title}
                src={
                  movie.poster_path
                    ? `https://image.tmdb.org/t/p/w500/${movie.poster_path}`
                    : `${no_poster}`
                }
              />
            </li>
          </React.Fragment>
        ))}
      </ul>
    </section>
  );
};

export default TrendingSection;
