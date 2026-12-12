import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function TrendingTVShows() {
  const [data, setData] = useState({});

  useEffect(() => {
    fetch("https://api.themoviedb.org/3/trending/tv/week", {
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
      {/* Category 2: Popular TV Shows */}
      <div className="mb-5">
        <div className="d-flex justify-content-between align-items-end mb-3 px-2">
          <h3 className="h4 fw-bold mb-0">Trending TV Shows</h3>
          <Link
            to="/tvshows"
            className="text-theme text-decoration-none small fw-semibold hover-light"
            onClick={window.scrollTo(0, 0)}
          >
            View All <i className="fa-solid fa-chevron-right ms-1"></i>
          </Link>
        </div>
        <div className="scroll-row">
          {data?.results?.map((show) => {
            return (
              <div className="movie-card-scroll">
                <div className="movie-card position-relative rounded-4 overflow-hidden bg-card">
                  <div className="card-img-wrapper">
                    <img
                      src={
                        "https://image.tmdb.org/t/p/w342/" + show.poster_path
                      }
                      className="card-img-top"
                    />
                    <div className="card-hover-overlay d-flex align-items-center justify-content-center">
                      <Link
                        to={"/tvshows_info/" + show.id}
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
                          to={"/tvshows_info/" + show.id}
                          className="text-light text-decoration-none hover-theme"
                          onClick={window.scrollTo(0, 0)}
                        >
                          {show.name}
                        </Link>
                      </h6>
                      <span className="badge bg-dark border border-secondary text-warning">
                        <i className="fa-solid fa-star"></i> {show.vote_average}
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

export default TrendingTVShows;
