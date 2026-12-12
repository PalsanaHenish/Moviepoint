import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Movies() {
  const [data, setData] = useState({});

  useEffect(() => {
    fetch("https://api.themoviedb.org/3/discover/movie", {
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
    <section className="container-fluid px-4 py-5">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4 gap-3">
        <div>
          <h2 className="h3 fw-bold mb-1">
            <i className="fa-solid fa-film text-theme me-2"></i> Explore Movies
          </h2>
          <p className="text-secondary small mb-0">
            Browse our complete collection of blockbuster hits
          </p>
        </div>

        {/* <div className="d-flex gap-2">
          <select className="form-select bg-dark text-light border-secondary shadow-none w-auto">
            <option selected>All Genres</option>
            <option value="1">Action</option>
            <option value="2">Sci-Fi</option>
            <option value="3">Romance</option>
            <option value="4">Comedy</option>
            <option value="4">Thriller</option>
            <option value="4">Mystery</option>
            <option value="4">Horror</option>
            <option value="4">Fantasy</option>
            <option value="4">Drama</option>
            <option value="4">Animation</option>
          </select>
          <select className="form-select bg-dark text-light border-secondary shadow-none w-auto">
            <option selected>Latest Release</option>
            <option value="1">Top Rated</option>
            <option value="2">Alphabetical</option>
          </select>
        </div> */}
      </div>

      <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 row-cols-xl-6 g-4">
        {data?.results?.map((movie) => {
          return (
            <div className="col">
              <div className="movie-card position-relative rounded-4 overflow-hidden bg-card h-100">
                <div className="card-img-wrapper">
                  <img
                    src={"https://image.tmdb.org/t/p/w342/" + movie.poster_path}
                    className="card-img-top"
                  />
                  <div className="card-hover-overlay d-flex align-items-center justify-content-center">
                    <Link to={"/movie_info/"+movie.id} className="play-btn" onClick={window.scrollTo(0, 0)}>
                      <i className="fa-solid fa-play"></i>
                    </Link>
                  </div>
                </div>
                <div className="p-3">
                  <div className="d-flex justify-content-between align-items-start mb-1">
                    <h6 className="fw-bold mb-0 text-truncate me-2">
                      <Link
                        to={"/movie_info/"+movie.id}
                        className="text-light text-decoration-none hover-theme"
                        onClick={window.scrollTo(0, 0)}
                      >
                        {movie.title}
                      </Link>
                    </h6>
                    <span className="badge bg-dark border border-secondary text-warning">
                      <i className="fa-solid fa-star"></i> {movie.vote_average}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <nav aria-label="Movies page navigation" className="mt-5">
        <ul className="pagination justify-content-center custom-pagination">
          <li className="page-item disabled">
            <a
              className="page-link"
              href="#"
              tabIndex="-1"
              aria-disabled="true"
            >
              Previous
            </a>
          </li>
          <li className="page-item active" aria-current="page">
            <a className="page-link" href="#">
              1
            </a>
          </li>
          <li className="page-item">
            <a className="page-link" href="#">
              2
            </a>
          </li>
          <li className="page-item">
            <a className="page-link" href="#">
              3
            </a>
          </li>
          <li className="page-item">
            <a className="page-link" href="#">
              Next
            </a>
          </li>
        </ul>
      </nav>
    </section>
  );
}

export default Movies;
