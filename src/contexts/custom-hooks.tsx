import { useContext } from "react";
import MovieContext from "./movies.context";
import PropsContext from "./props.context";
import type { MovieContextType, PropsContextType } from "@models";

// ✅ Custom hook
export const useMovies = () => {
  const ctx = useContext<MovieContextType>(MovieContext);
  if (!ctx) {
    throw new Error("useMovies must be used inside MovieProvider");
  }
  return ctx;
};

export const useProps = () => {
  const ctx = useContext<PropsContextType>(PropsContext);
  if (!ctx) {
    throw new Error("useProps must be used inside PropsProvider");
  }
  return ctx;
};
