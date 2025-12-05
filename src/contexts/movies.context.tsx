import type { Movie, MovieContextType } from "@models";
import { createContext, useState, type ReactNode } from "react";

const MovieContext = createContext<MovieContextType>({
  movies: [],
  setMovies: function (): void {},
  trendingMovies: [],
  setTrendingMovies: function (): void {},
});

export const MovieProvider = ({ children }: { children: ReactNode }) => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [trendingMovies, setTrendingMovies] = useState<Movie[]>([]);

  return (
    <MovieContext.Provider
      value={{ movies, setMovies, trendingMovies, setTrendingMovies }}
    >
      {children}
    </MovieContext.Provider>
  );
};

export default MovieContext;
