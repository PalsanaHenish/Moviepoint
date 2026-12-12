import Movies from "./Movies";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./Layout";
import Home from "./Home";
import TVShows from "./TVShows";
import News from "./News";
import Watchlist from "./Watchlist";
import Movie_info from "./Movie_info";
import TVShows_info from "./TVShows_info";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
          <Route index element={<Home />}/>
            <Route path="/movies" element={<Movies />} />
            <Route path="/movie_info/:id" element={<Movie_info />} />
            <Route path="/tvshows" element={<TVShows />} />
            <Route path="/tvshows_info/:id" element={<TVShows_info />} />
            <Route path="/news" element={<News />} />
            <Route path="/watchlist" element={<Watchlist />}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
