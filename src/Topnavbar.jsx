import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

function Topnavbar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // Fetch results as the user types
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setShowDropdown(false);
      return;
    }

    const delayDebounceFn = setTimeout(() => {
      fetch(
        `https://api.themoviedb.org/3/search/multi?query=${query}&include_adult=false&language=en-US&page=1`,
        {
          method: "GET",
          headers: {
            Authorization: "Bearer " + import.meta.env.VITE_TOKEN,
            "Content-Type": "application/json",
          },
        }
      )
        .then((res) => res.json())
        .then((data) => {
          const filteredData = data.results?.filter(
            (item) => item.media_type === "movie" || item.media_type === "tv"
          );
          setResults(filteredData || []);
          setShowDropdown(true);
        });
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleResultClick = () => {
    setShowDropdown(false);
    setQuery("");
  };

  return (
    <nav className="navbar navbar-expand bg-black-glass sticky-top py-2 border-bottom border-dark z-3">
      <div className="container-fluid px-lg-4">
        <div className="d-flex align-items-center me-3 me-lg-4">
          <button
            className="btn btn-link text-light fs-4 me-3 p-0 border-0 text-decoration-none"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#sidebarNav"
          >
            <i className="fa-solid fa-bars hover-theme"></i>
          </button>
          <Link
            className="navbar-brand fw-bold fs-4 text-uppercase logo-text text-white m-0"
            to="/"
            onClick={() => window.scrollTo(0, 0)}
          >
            <i className="fa-solid fa-play text-theme me-2"></i>
            <span className="d-none d-sm-inline">Moviepoint</span>
          </Link>
        </div>

        <form
          className="flex-grow-1 mx-2 mx-md-4 search-form position-relative"
          role="search"
          ref={dropdownRef}
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="input-group search-box">
            <span className="input-group-text bg-transparent border-0 text-secondary ps-3">
              <i className="fa-solid fa-magnifying-glass text-light"></i>
            </span>
            <input
              type="search"
              className="form-control custom-search-input bg-transparent border-0 text-light shadow-none"
              placeholder="Search movies, TV shows..."
              aria-label="Search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => {
                if (query.trim()) setShowDropdown(true);
              }}
            />
          </div>

          {showDropdown && (
            <div
              className="position-absolute w-100 mt-2 bg-card border border-dark rounded-4 shadow-lg"
              style={{
                top: "100%",
                left: 0,
                maxHeight: "70vh", // Increased height to show more results
                overflowY: "auto", // Forces scrollbar for overflow
                zIndex: 1050,
              }}
            >
              {results.length > 0 ? (
                <div className="d-flex flex-column">
                  {results.map((item) => (
                    <Link
                      key={item.id}
                      to={`/${
                        item.media_type === "tv" ? "tvshows_info" : "movie_info"
                      }/${item.id}`}
                      className="d-flex align-items-center p-3 text-decoration-none text-light border-bottom border-dark transition-hover search-result-item"
                      style={{ backgroundColor: "transparent" }}
                      onClick={handleResultClick}
                    >
                      <img
                        src={
                          item.poster_path
                            ? `https://image.tmdb.org/t/p/w92/${item.poster_path}`
                            : `https://placehold.co/92x138/16181f/ffffff?text=No+Img`
                        }
                        alt={item.title || item.name}
                        className="rounded object-fit-cover me-3"
                        style={{ width: "45px", height: "65px" }}
                      />
                      <div>
                        <h6 className="fw-bold mb-1 text-truncate" style={{ maxWidth: "250px" }}>
                          {item.title || item.name}
                        </h6>
                        <div className="d-flex align-items-center gap-2 small">
                          <span className="badge bg-dark border border-secondary text-secondary">
                            {item.media_type === "tv" ? "TV Show" : "Movie"}
                          </span>
                          <span className="text-warning fw-medium">
                            <i className="fa-solid fa-star me-1"></i>
                            {item.vote_average?.toFixed(1) || "N/A"}
                          </span>
                          <span className="text-secondary">
                            {(item.release_date || item.first_air_date)?.substring(0, 4)}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="p-4 text-center text-secondary">
                  No matching movies or TV shows found for "{query}".
                </div>
              )}
            </div>
          )}
        </form>

        <div className="d-flex align-items-center gap-3">
          <Link
            to="/watchlist"
            className="text-light text-decoration-none fw-medium d-none d-lg-flex align-items-center hover-theme"
            onClick={() => window.scrollTo(0, 0)}
          >
            <i className="fa-solid fa-bookmark text-theme me-2"></i> Watchlist
          </Link>
          <div className="d-flex align-items-center gap-2 border-start border-secondary ps-lg-3">
            <button
              className="btn btn-outline-light btn-sm px-3 rounded-pill fw-medium"
              data-bs-toggle="modal"
              data-bs-target="#loginModal"
            >
              Log In
            </button>
            <button
              className="btn btn-theme btn-sm px-3 rounded-pill fw-medium d-none d-sm-block"
              data-bs-toggle="modal"
              data-bs-target="#signupModal"
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Topnavbar;