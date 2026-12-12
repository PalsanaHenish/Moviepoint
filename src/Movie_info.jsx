import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function Movie_info() {
  const { id } = useParams();

  const [movie, setMovie] = useState({});
  const [review, setReview] = useState({});
  const [credit, setCredit] = useState({});

  useEffect(() => {
    // 1. Scroll to top
    window.scrollTo(0, 0);
    
    // 2. Clear old data immediately so the page resets
    setMovie({});
    setReview({});
    setCredit({});

    fetch("https://api.themoviedb.org/3/movie/" + id, {
      method: "GET",
      headers: {
        Authorization: "Bearer " + import.meta.env.VITE_TOKEN,
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((res) => setMovie(res));

    fetch("https://api.themoviedb.org/3/movie/" + id + "/reviews", {
      method: "GET",
      headers: {
        Authorization: "Bearer " + import.meta.env.VITE_TOKEN,
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((res) => setReview(res));

    fetch("https://api.themoviedb.org/3/movie/" + id + "/credits", {
      method: "GET",
      headers: {
        Authorization: "Bearer " + import.meta.env.VITE_TOKEN,
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((res) => setCredit(res));
  }, [id]); // <-- id dependency makes it re-run on search

  const topCasts = credit?.cast
    ? [...credit.cast].sort((a, b) => b.popularity - a.popularity).slice(0, 20)
    : [];

  return (
    <>
      {/* ==================== MOVIE INFO HEADER ==================== */}
      <section className="movie-details-hero position-relative">
        <div
          className="backdrop-img"
          style={{
            backgroundImage: `url("https://image.tmdb.org/t/p/w1280/${movie.backdrop_path}")`,
          }}
        ></div>
        <div className="backdrop-overlay"></div>

        <div className="container position-relative z-index-1 py-5">
          <div className="row align-items-center">
            <div className="col-lg-3 col-md-4 d-none d-md-block">
              <img
                src={movie.poster_path ? "https://image.tmdb.org/t/p/w1280/" + movie.poster_path : ""}
                className="img-fluid rounded-4 shadow-lg border border-secondary"
              />
            </div>

            <div className="col-lg-9 col-md-8 text-light">
              <h1 className="display-4 fw-extrabold text-white mb-2">
                {movie.title}
              </h1>

              <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
                <span className="badge bg-theme px-3 py-2 rounded-pill fs-6">
                  <i className="fa-solid fa-star me-1"></i> {movie.vote_average?.toFixed(1)}
                </span>
                <span className="text-secondary">•</span>
                <span className="text-light fw-medium">
                  {movie.release_date}
                </span>
                <span className="text-secondary">•</span>
                <span className="text-light fw-medium">
                  {movie.runtime} min
                </span>
                <span className="text-secondary">•</span>
                {movie?.genres?.map((gen, index) => {
                  return (
                    <span key={index} className="badge border border-secondary text-light px-3 py-2">
                      {gen.name}
                    </span>
                  );
                })}
              </div>

              <h5 className="fw-bold mb-2">Overview</h5>
              <p className="text-secondary fs-6 mb-4 lh-lg w-md-75">
                {movie.overview}
              </p>

              <div className="row mb-4">
                <div className="col-sm-4 mb-3 mb-sm-0">
                  <h6 className="text-white fw-bold mb-1">Director</h6>
                  <p className="text-secondary small mb-0">
                    {credit?.crew?.find((person) => person.job === "Director")
                      ?.name || "N/A"}
                  </p>
                </div>
                <div className="col-sm-4 mb-3 mb-sm-0">
                  <h6 className="text-white fw-bold mb-1">Writers</h6>
                  <p className="text-secondary small mb-0">
                    {credit?.crew?.map((person, index) => {
                      if (person.department == "Writing") {
                        return <span key={index}>{person.name}, </span>;
                      }
                    })}
                  </p>
                </div>
                <div className="col-sm-4">
                  <h6 className="text-white fw-bold mb-1">Language</h6>
                  <p className="text-secondary small mb-0">
                    {movie.original_language == "en" && "English"}
                    {movie.original_language == "ko" && "Korean"}
                    {movie.original_language == "es" && "Spanish"}
                    {movie.original_language == "ja" && "Japanese"}
                    {movie.original_language == "hi" && "Hindi"}
                  </p>
                </div>
              </div>

              <div className="d-flex flex-wrap gap-3 mt-4">
                <a
                  href="#"
                  className="btn btn-theme px-4 py-3 rounded-pill fw-semibold shadow-glow"
                >
                  <i className="fa-solid fa-play me-2"></i> Watch Trailer
                </a>
                <button
                  className="btn btn-outline-light px-4 py-3 rounded-pill fw-semibold"
                  onClick={() => {
                    const saved = JSON.parse(
                      localStorage.getItem("moviepoint_watchlist") || "[]",
                    );
                    if (!saved.some((item) => item.id === movie.id)) {
                      const newItem = {
                        ...movie,
                        media_type: "movie",
                        status: "Plan to Watch",
                        personalRating: 0,
                      };
                      localStorage.setItem(
                        "moviepoint_watchlist",
                        JSON.stringify([...saved, newItem]),
                      );
                      alert("Added to Watchlist!");
                    } else {
                      alert("Already in your Watchlist!");
                    }
                  }}
                >
                  <i className="fa-solid fa-plus me-2"></i> Add to Watchlist
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ==================== CAST & EXTRA INFO ==================== */}
      <section className="container py-5">
        <div className="row g-5">
          <div className="col-lg-8">
            <h3 className="h4 fw-bold mb-4 border-bottom border-dark pb-3">
              <i className="fa-solid fa-users text-theme me-2"></i> Top Cast
            </h3>
            <div className="row">
              {topCasts.map((cast, index) => {
                return (
                  <div className="text-center me-4 col-2" key={index}>
                    <img
                      src={
                        cast.profile_path
                          ? "https://image.tmdb.org/t/p/w342/" +
                            cast.profile_path
                          : "https://placehold.co/45x45/16181f/ffffff?text=" +
                            cast.name[0].toUpperCase()
                      }
                      className="cast-img mb-2"
                    />
                    <h6 className="fw-bold mb-0 small">{cast.original_name}</h6>
                    <p className="text-secondary small cast-role">
                      {cast.character}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="col-lg-4">
            <div className="bg-card p-4 rounded-4 border border-dark">
              <h5 className="fw-bold mb-4 border-bottom border-secondary-subtle pb-2">
                Movie Details
              </h5>
              <ul className="list-unstyled mb-0">
                <li className="mb-3">
                  <span className="text-secondary d-block small">Status</span>
                  <span className="fw-medium text-success">{movie.status}</span>
                </li>
                <li className="mb-3">
                  <span className="text-secondary d-block small">
                    Release Date
                  </span>
                  <span className="fw-medium">{movie.release_date}</span>
                </li>
                <li className="mb-3">
                  <span className="text-secondary d-block small">Budget</span>
                  <span className="fw-medium">${movie.budget?.toLocaleString()}</span>
                </li>
                <li className="mb-3">
                  <span className="text-secondary d-block small">Revenue</span>
                  <span className="fw-medium">${movie.revenue?.toLocaleString()}</span>
                </li>
                <li>
                  <span className="text-secondary d-block small">
                    Production
                  </span>
                  <span className="fw-medium">
                    {movie?.production_companies?.map((com, index) => (
                      <span key={index} className="fw-medium">{com.name}, </span>
                    ))}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      {/* ==================== USER REVIEWS ==================== */}
      <section className="container py-5 border-top border-dark">
        <h3 className="h4 fw-bold mb-4">
          <i className="fa-solid fa-comments text-theme me-2"></i> User Reviews
        </h3>
        <div className="row g-4">
          {review?.results?.length > 0 ? (
            review?.results?.map((rev, index) => {
              return (
                <div className="col-md-12" key={index}>
                  <div className="bg-card p-4 rounded-4 border border-dark h-100">
                    <div className="d-flex align-items-center mb-3">
                      <img
                        src={
                          rev?.author_details.avatar_path
                            ? "https://image.tmdb.org/t/p/w45/" +
                              rev.author_details.avatar_path
                            : "https://placehold.co/45x45/16181f/ffffff?text=" +
                              rev.author[0].toUpperCase()
                        }
                        className="rounded-circle me-3 border border-secondary"
                      />
                      <div>
                        <h6 className="fw-bold mb-0">{rev.author}</h6>
                        <div className="text-warning small">
                          <i className="fa-solid fa-star"></i>&nbsp;
                          {rev.author_details.rating} / 10
                        </div>
                      </div>
                    </div>
                    <p className="text-secondary small mb-0">{rev.content}</p>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-12 py-4 text-center">
              <p className="text-secondary mb-0">No reviews available yet.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default Movie_info;