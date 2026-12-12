import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Herocorousel() {
  const [heroData, setHeroData] = useState([]);

  useEffect(() => {
    fetch("https://api.themoviedb.org/3/trending/all/day", {
      method: "GET",
      headers: {
        Authorization: "Bearer " + import.meta.env.VITE_TOKEN,
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((res) => {
        setHeroData(
          res?.results
            ?.sort((a, b) => b.popularity - a.popularity)
            .slice(0, 10),
        );
      });
  }, []);

  return (
    <section
      id="heroCarousel"
      className="carousel slide hero-section position-relative overflow-hidden"
      data-bs-ride="carousel"
    >
      <div className="carousel-inner h-100">
        {heroData.map((res, index) => (
          <div
            className={`carousel-item h-100 ${index++ == 0 ? "active" : ""}`}
            key={res.id}
          >
            <div className="hero-bg-wrapper h-100">
              <img
                src={"https://image.tmdb.org/t/p/w1280/" + res.backdrop_path}
                className="hero-img w-100"
              />
              <div className="hero-overlay d-flex align-items-center">
                <div className="container px-4">
                  <div className="row align-items-center w-100">
                    <div className="col-lg-6 col-md-8 ms-md-5 ps-lg-4">
                      <h1 className="display-4 fw-extrabold text-white mb-2">
                        {res.media_type == "movie" && res.title}
                        {res.media_type == "tv" && res.name}
                      </h1>
                      <p className="text-secondary d-none d-md-block mt-3 mb-0">
                        {res.overview}
                      </p>
                      <div className="d-flex gap-3 mt-4">
                        {res.media_type == "movie" && (
                          <Link
                            to={"/movie_info/" + res.id}
                            className="btn btn-theme px-4 py-2 rounded-pill fw-semibold shadow-glow"
                          >
                            <i className="fa-solid fa-info-circle me-2"></i>{" "}
                            View Info
                          </Link>
                        )}

                        {res.media_type == "tv" && (
                          <Link
                            to={"/tvshows_info/" + res.id}
                            className="btn btn-theme px-4 py-2 rounded-pill fw-semibold shadow-glow"
                          >
                            <i className="fa-solid fa-info-circle me-2"></i>{" "}
                            View Info
                          </Link>
                        )}
                      </div>
                    </div>
                    <div className="col-lg-3 offset-lg-1 d-none d-lg-block text-center">
                      <img
                        src={
                          "https://image.tmdb.org/t/p/w1280/" + res.poster_path
                        }
                        className="img-fluid rounded-4 shadow-lg border border-secondary carousel-poster-3d"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#heroCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#heroCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
      </button>
    </section>
  );
}

export default Herocorousel;
