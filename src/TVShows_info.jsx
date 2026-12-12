import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function TVShows_info() {
  const { id } = useParams();
  const [tvshow, setTvshow] = useState({});
  const [credit, setCredit] = useState({});
  const [review, setRewiew] = useState({});
  const [season, setSeason] = useState({});
  const [seaNum, setSeaNum] = useState(1);
  
  let temp = [];
  if (tvshow.number_of_seasons) {
    for (let i = 1; i <= tvshow.number_of_seasons; i++) {
      temp.push(
        <option key={i} value={i}>
          Season {i}
        </option>,
      );
    }
  }

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Clear old data immediately so the page resets
    setTvshow({});
    setCredit({});
    setRewiew({});
    setSeaNum(1); // Reset the season dropdown to 1 when a new show loads

    fetch("https://api.themoviedb.org/3/tv/" + id, {
      method: "GET",
      headers: {
        Authorization: "Bearer " + import.meta.env.VITE_TOKEN,
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((res) => setTvshow(res));

    fetch("https://api.themoviedb.org/3/tv/" + id + "/credits", {
      method: "GET",
      headers: {
        Authorization: "Bearer " + import.meta.env.VITE_TOKEN,
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((res) => setCredit(res));

    fetch("https://api.themoviedb.org/3/tv/" + id + "/reviews", {
      method: "GET",
      headers: {
        Authorization: "Bearer " + import.meta.env.VITE_TOKEN,
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((res) => setRewiew(res));
  }, [id]); // <-- id dependency

  useEffect(() => {
    // Also add id here so the seasons update properly on a new search
    fetch("https://api.themoviedb.org/3/tv/" + id + "/season/" + seaNum, {
      method: "GET",
      headers: {
        Authorization: "Bearer " + import.meta.env.VITE_TOKEN,
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((res) => setSeason(res));
  }, [id, seaNum]); // <-- id dependency added here too

  const topCasts = credit?.cast
    ? [...credit.cast].sort((a, b) => b.popularity - a.popularity).slice(0, 20)
    : [];

  return (
    <>
      {/* <!-- ==================== TV SHOW INFO HEADER ==================== --> */}
      <section className="movie-details-hero position-relative">
        <div
          className="backdrop-img"
          style={{
            backgroundImage: `url('https://image.tmdb.org/t/p/w1280/${tvshow.backdrop_path}')`,
          }}
        ></div>
        <div className="backdrop-overlay"></div>

        <div className="container position-relative z-index-1 py-5">
          <div className="row align-items-center">
            <div className="col-lg-3 col-md-4 d-none d-md-block">
              <img
                src={tvshow.poster_path ? "https://image.tmdb.org/t/p/w780/" + tvshow.poster_path : ""}
                alt="Poster"
                className="img-fluid rounded-4 shadow-lg border border-secondary"
              />
            </div>

            <div className="col-lg-9 col-md-8 text-light">
              <h1 className="display-4 fw-extrabold text-white mb-2">
                {tvshow.name}
              </h1>

              <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
                <span className="badge bg-theme px-3 py-2 rounded-pill fs-6 shadow-glow">
                  <i className="fa-solid fa-star me-1"></i>{" "}
                  {tvshow.vote_average?.toFixed(1)}/10
                </span>
                <span className="text-secondary">•</span>
                <span className="text-light fw-medium">
                  {tvshow.first_air_date}
                </span>
                <span className="text-secondary">•</span>
                <span className="text-light fw-medium">
                  {tvshow.number_of_seasons ? tvshow.number_of_seasons + " Seasons" : ""}
                  {tvshow.number_of_episodes ? " (" + tvshow.number_of_episodes + " Episodes)" : ""}
                </span>
                <span className="text-secondary">•</span>
                {tvshow?.genres?.map((gen, index) => (
                  <span key={index} className="badge border border-secondary text-light px-3 py-2 rounded-pill">
                    {gen.name}
                  </span>
                ))}
              </div>

              <h5 className="fw-bold mb-2">Overview</h5>
              <p className="text-secondary fs-6 mb-4 lh-lg w-md-75">
                {tvshow.overview}
              </p>

              <div className="row mb-4">
                <div className="col-sm-4 mb-3 mb-sm-0">
                  <h6 className="text-white fw-bold mb-1">Creator</h6>
                  {tvshow?.created_by?.map((person, index) => (
                    <p key={index} className="text-secondary small mb-0">{person.name}, </p>
                  ))}
                </div>
                <div className="col-sm-4 mb-3 mb-sm-0">
                  <h6 className="text-white fw-bold mb-1">
                    Executive Producers
                  </h6>
                  <p className="text-secondary small mb-0">
                    {credit?.crew?.map((person, index) => {
                      if (person.job == "Executive Producer") {
                        return <span key={index}>{person.name}, </span>;
                      }
                    })}
                  </p>
                </div>
                <div className="col-sm-4">
                  <h6 className="text-white fw-bold mb-1">Language</h6>
                  {tvshow?.spoken_languages?.map((lan, index) => (
                    <p key={index} className="text-secondary small mb-0">
                      {lan.english_name},{" "}
                    </p>
                  ))}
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
                    if (!saved.some((item) => item.id === tvshow.id)) {
                      const newItem = {
                        ...tvshow, 
                        media_type: "tv",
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

      {/* <!-- ==================== CAST & EXTRA INFO ==================== --> */}
      <section className="container py-5">
        <div className="row g-5">
          {/* <!-- Top Cast --> */}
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

          {/* <!-- TV Show Details Sidebar --> */}
          <div className="col-lg-4">
            <div className="bg-card p-4 rounded-4 border border-dark">
              <h5 className="fw-bold mb-4 border-bottom border-secondary-subtle pb-2">
                TV Show Details
              </h5>
              <ul className="list-unstyled mb-0">
                <li className="mb-3">
                  <span className="text-secondary d-block small">Status</span>
                  <span className="fw-medium text-danger">{tvshow.status}</span>
                </li>
                <li className="mb-3">
                  <span className="text-secondary d-block small">
                    First Air Date
                  </span>
                  <span className="fw-medium">{tvshow.first_air_date}</span>
                </li>
                <li className="mb-3">
                  <span className="text-secondary d-block small">
                    Last Air Date
                  </span>
                  <span className="fw-medium">{tvshow.last_air_date}</span>
                </li>
                <li className="mb-3">
                  <span className="text-secondary d-block small">Type</span>
                  <span className="fw-medium">{tvshow.type}</span>
                </li>
                <li>
                  <span className="text-secondary d-block small">Networks</span>
                  {tvshow?.networks?.map((net, index) => (
                    <span key={index} className="fw-medium">{net.name}, </span>
                  ))}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* <!-- ==================== EPISODES ==================== --> */}
      <section className="container py-5 border-top border-dark">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className="h4 fw-bold mb-0">
            <i className="fa-solid fa-list text-theme me-2"></i> Episodes
          </h3>
          <select
            name="seasons"
            id="seasons"
            value={seaNum}
            className="badge bg-theme fs-5 shadow-glow form-select bg-card text-white border-secondary cursor-pointer"
            onChange={(e) => {
              setSeaNum(e.target.value);
            }}
            style={{ width: "160px" }}
          >
            {temp}
          </select>
        </div>

        <div className="row g-4">
          {season?.episodes
            ?.map((epi, index) => (
              <div className="col-12" key={index}>
                <div className="bg-card p-3 p-md-4 rounded-4 border border-dark transition-hover d-flex flex-column flex-md-row gap-4 align-items-md-start">
                  <div className="position-relative flex-shrink-0">
                    <img
                      src={epi.still_path ? "https://image.tmdb.org/t/p/w300/" + epi.still_path : "https://placehold.co/300x169/16181f/ffffff?text=No+Image"}
                      alt="Episode"
                      className="rounded-3 object-fit-cover shadow-sm w-100"
                      style={{ maxWidth: "260px", height: "146px" }}
                    />
                    <div className="position-absolute bottom-0 end-0 m-2 bg-dark bg-opacity-75 px-2 py-1 rounded small fw-bold text-white">
                      {epi.runtime} min
                    </div>
                  </div>
                  <div className="flex-grow-1">
                    <div className="d-flex flex-wrap justify-content-between align-items-center mb-2 gap-2">
                      <h5 className="fw-bold mb-0">
                        {epi.episode_number} {epi.name}
                      </h5>
                      <div className="text-warning small fw-bold">
                        <i className="fa-solid fa-star"></i>
                        {epi.vote_average?.toFixed(1)} / 10
                      </div>
                    </div>
                    <p className="text-secondary small mb-3 lh-lg">
                      {epi.overview || "No overview available for this episode."}
                    </p>
                    <div className="text-secondary small fw-medium">
                      <i className="fa-regular fa-calendar text-theme me-1"></i>{" "}
                      {epi.air_date}
                    </div>
                  </div>
                </div>
              </div>
            ))
            .slice(0, 2)}

          {/* <!-- View All Button --> */}
          {season?.episodes?.length > 2 && (
            <div className="col-12 text-center mt-3">
              <button
                className="btn btn btn-outline-light px-4 py-2 mb-3 rounded-pill fw-semibold"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseExample"
                aria-expanded="false"
                aria-controls="collapseExample"
              >
                View All Episodes
                <i className="fa-solid fa-angle-down ms-1"></i>
              </button>
              <div
                className="collapse text-start bg-black-subtle row gap-1 g-4"
                id="collapseExample"
              >
                {season?.episodes
                  ?.map((epi, index) => (
                    <div className="col-12" key={index}>
                      <div className="bg-card p-3 p-md-4 rounded-4 border border-dark transition-hover d-flex flex-column flex-md-row gap-4 align-items-md-start">
                        <div className="position-relative flex-shrink-0">
                          <img
                            src={epi.still_path ? "https://image.tmdb.org/t/p/w300/" + epi.still_path : "https://placehold.co/300x169/16181f/ffffff?text=No+Image"}
                            alt="Episode"
                            className="rounded-3 object-fit-cover shadow-sm w-100"
                            style={{ maxWidth: "260px", height: "146px" }}
                          />
                          <div className="position-absolute bottom-0 end-0 m-2 bg-dark bg-opacity-75 px-2 py-1 rounded small fw-bold text-white">
                            {epi.runtime} min
                          </div>
                        </div>
                        <div className="flex-grow-1">
                          <div className="d-flex flex-wrap justify-content-between align-items-center mb-2 gap-2">
                            <h5 className="fw-bold mb-0">
                              {epi.episode_number} {epi.name}
                            </h5>
                            <div className="text-warning small fw-bold">
                              <i className="fa-solid fa-star"></i>
                              {epi.vote_average?.toFixed(1)} / 10
                            </div>
                          </div>
                          <p className="text-secondary small mb-3 lh-lg">
                            {epi.overview || "No overview available for this episode."}
                          </p>
                          <div className="text-secondary small fw-medium">
                            <i className="fa-regular fa-calendar text-theme me-1"></i>{" "}
                            {epi.air_date}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                  .slice(2)}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* <!-- ==================== USER REVIEWS ==================== --> */}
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

export default TVShows_info;