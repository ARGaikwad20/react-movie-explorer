export interface Movie {
  adult: boolean;
  backdrop_path: string;
  genre_ids: number[];
  id: number;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string;
  release_date: string;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
}

export interface MovieContextType {
  movies: Movie[];
  setMovies: (movies: Movie[]) => void;
  trendingMovies: Movie[];
  setTrendingMovies: (movies: Movie[]) => void;
}

export interface PropsContextType {
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;

  errMsg: string;
  setErrMsg: React.Dispatch<React.SetStateAction<string>>;

  isLoading: boolean;
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
}
