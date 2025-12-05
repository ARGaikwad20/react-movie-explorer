import "./App.css";
import { HeroSection, TrendingSection } from "@components";
import ListSection from "components/list-section";
import { useEffect, useState } from "react";
import { useMovies, useProps } from "@contexts";
import { useDebounce } from "react-use";

function App() {
  const { setIsLoading, setErrMsg, searchTerm } = useProps();
  const { setMovies, setTrendingMovies } = useMovies();

  const [debouncedTerm, setDebouncedTerm] = useState<string>("");
  useDebounce(() => setDebouncedTerm(searchTerm), 500, [searchTerm]);

  const fetchData = async (query: string) => {
    const options = {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_API_KEY}`,
      },
    };

    setIsLoading(true);
    setErrMsg("");

    try {
      const endPoint =
        query != ""
          ? `${
              import.meta.env.VITE_API_BASE_URL
            }/search/movie?query=${encodeURIComponent(query)}`
          : `${
              import.meta.env.VITE_API_BASE_URL
            }/discover/movie?sort_by=popularity.desc`;

      const response = await fetch(endPoint, options);

      if (!response.ok) throw new Error("Please try again.");
      const data = await response.json();

      if (data.response === false) {
        setErrMsg(data.Error || "Failed to fetch movies.");
        setMovies([]);
      }
      setMovies(data.results || []);
    } catch (error) {
      console.error("Error fetching movies :: ", error);
      setErrMsg("Error fetching movies, please try later.");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchTrendingData = async () => {
    const options = {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_API_KEY}`,
      },
    };

    setIsLoading(true);
    setErrMsg("");

    try {
      const endPoint = `${
        import.meta.env.VITE_API_BASE_URL
      }/trending/movie/week`;

      const response = await fetch(endPoint, options);

      if (!response.ok) throw new Error("Please try again.");
      const data = await response.json();

      if (data.response === false) {
        setErrMsg(data.Error || "Failed to fetch trending movies.");
        setTrendingMovies([]);
      }
      setTrendingMovies(data.results || []);
    } catch (error) {
      console.error("Error fetching movies :: ", error);
      setErrMsg("Error fetching trending movies, please try later.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData(debouncedTerm);
  }, [debouncedTerm]);

  useEffect(() => {
    fetchTrendingData();
  }, []);

  return (
    <main>
      <div className="pattern" />
      <div className="wrapper">
        <HeroSection />
        <TrendingSection />
        <ListSection />
      </div>
    </main>
  );
}

export default App;
