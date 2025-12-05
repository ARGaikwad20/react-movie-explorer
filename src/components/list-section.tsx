import { MovieCard, Spinner } from "@components";
import { useMovies, useProps } from "@contexts";
import React from "react";

const ListSection = () => {
  const { isLoading, errMsg } = useProps();
  const { movies } = useMovies();

  return (
    <section className="all-movies">
      <h2 className="mt-10">All movies</h2>
      {isLoading ? (
        <Spinner />
      ) : errMsg !== "" ? (
        <p className="text-red-500">{errMsg}</p>
      ) : (
        <ul>
          {movies.map((movie) => (
            <React.Fragment key={movie.id}>
              <MovieCard movie={movie} />
            </React.Fragment>
          ))}
        </ul>
      )}
    </section>
  );
};

export default ListSection;
