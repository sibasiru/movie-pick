import { useEffect, useState } from "react";
import type { Movie, LoadStatus } from "./src/types.ts";
import Header from "./src/components/Header.tsx";
import Synopsis from "./src/components/Synopsis.tsx";
import MovieInfo from "./src/components/MovieInfo.tsx";
import CastList from "./src/components/CastList.tsx";
import ReviewList from "./src/components/ReviewList.tsx";
import RecommendedMovies from "./src/components/RecommendedMovies.tsx";
import "./src/index.css";

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");

  useEffect(() => {
    const loadMovies = async () => {
      try {
        const res = await fetch("/api/movies.json");
        if (!res.ok) throw new Error("요청 실패");
        const data: Movie[] = await res.json();
        setMovies(data);
        setStatus("success");
      } catch {
        setStatus("error");
      }
    };
    loadMovies();
  }, []);
  if (status === "loading") {
    return <p>불러오는 중...</p>;
  }
  if (status === "error") {
    return <p>데이터를 불러오지 못했어요.</p>;
  }

  return (
    <>
      <Header />
      <MovieInfo movies={movies} />
      <Synopsis />
      <CastList />
      <ReviewList />
      <RecommendedMovies movies={movies} />
    </>
  );
}

export default App;
