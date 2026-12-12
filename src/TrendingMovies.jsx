import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function TrendingMovies() {
  const [data, setData] = useState({});

  useEffect(() => {
    fetch("https://api.themoviedb.org/3/trending/movie/week", {
      method: "GET",
      headers: {
        Authorization: "Bearer " + import.meta.env.VITE_TOKEN,
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((res) => {
        setData(res);
      });
  }, []);

  return (
    <>
      {/* Category 1: Trending Movies */}
      <div className="mb-5">
        <div className="d-flex justify-content-between align-items-end mb-3 px-2">
          <h3 className="h4 fw-bold mb-0">Trending Movies</h3>
          <Link
            to="/movies"
            className="text-theme text-decoration-none small fw-semibold hover-light"
          >
            View All <i className="fa-solid fa-chevron-right ms-1"></i>
          </Link>
        </div>
        <div className="scroll-row">
          {data?.results?.map((movie) => {
            return (
              <div className="movie-card-scroll">
                <div className="movie-card position-relative rounded-4 overflow-hidden bg-card">
                  <div className="card-img-wrapper">
                    <img
                      src={
                        "https://image.tmdb.org/t/p/w342/" + movie.poster_path
                      }
                      className="card-img-top"
                    />
                    <div className="card-hover-overlay d-flex align-items-center justify-content-center">
                      <Link
                        to={"/movie_info/" + movie.id}
                        className="play-btn"
                        onClick={window.scrollTo(0, 0)}
                      >
                        <i className="fa-solid fa-play"></i>
                      </Link>
                    </div>
                  </div>
                  <div className="p-3">
                    <div className="d-flex justify-content-between align-items-start mb-1">
                      <h6 className="fw-bold mb-0 text-truncate me-2">
                        <Link
                          to={"/movie_info/" + movie.id}
                          className="text-light text-decoration-none hover-theme"
                          onClick={window.scrollTo(0, 0)}
                        >
                          {movie.title}
                        </Link>
                      </h6>
                      <span className="badge bg-dark border border-secondary text-warning">
                        <i className="fa-solid fa-star"></i>
                        {movie.vote_average}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default TrendingMovies;
