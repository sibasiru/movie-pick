import Header from "./src/components/Header.tsx";
import Synopsis from "./src/components/Synopsis.tsx";
import MovieInfo from "./src/components/MovieInfo.tsx";
import CastList from "./src/components/CastList.tsx";
import ReviewList from "./src/components/ReviewList.tsx";
import RecommendedMovies from "./src/components/RecommendedMovies.tsx";
import "./src/index.css";

function App() {
  return (
    <>
      <Header />
      <MovieInfo />
      <Synopsis />
      <CastList />
      <ReviewList />
      <RecommendedMovies />
    </>
  );
}

export default App;
