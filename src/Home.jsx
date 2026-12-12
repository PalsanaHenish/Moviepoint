import Herocorousel from "./Herocorousel";
import PopularMovies from "./PopularMovies";
import PopularTVShows from "./PopularTVShows";
import TrendingMovies from "./TrendingMovies";
import TrendingTVShows from "./TrendingTVShows";

function Home() {
  return (
    <>
      <Herocorousel />
      <section className="container-fluid px-4 py-5">
        <TrendingMovies />
        <TrendingTVShows />
        <PopularMovies />
        <PopularTVShows />
      </section>
    </>
  );
}

export default Home;
