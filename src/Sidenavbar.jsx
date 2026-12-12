import { Link } from "react-router-dom";

function Sidenavbar() {
  return (
    <div
      className="offcanvas offcanvas-start bg-black text-light border-end border-secondary-subtle"
      tabIndex="-1"
      id="sidebarNav"
    >
      <div className="offcanvas-header border-bottom border-dark px-4 py-3">
        <Link
          className="navbar-brand fw-bold fs-4 text-uppercase logo-text text-white"
          to="/"
          onClick={window.scrollTo(0, 0)}
        >
          <i className="fa-solid fa-play text-theme me-2"></i>Moviepoint
        </Link>
        <button
          type="button"
          className="btn-close btn-close-white"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        ></button>
      </div>
      <div className="offcanvas-body px-0 py-3 d-flex flex-column justify-content-between">
        <ul className="nav flex-column sidebar-nav">
          <li className="nav-item">
            <Link className="nav-link active" to="/" onClick={window.scrollTo(0, 0)}>
              <i className="fa-solid fa-house me-3"></i> Home
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/movies" onClick={window.scrollTo(0, 0)}>
              <i className="fa-solid fa-film me-3"></i> Movies
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/tvshows" onClick={window.scrollTo(0, 0)}>
              <i className="fa-solid fa-tv me-3"></i> TV Shows
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/news" onClick={window.scrollTo(0, 0)}>
              <i className="fa-solid fa-newspaper me-3"></i> News
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Sidenavbar;
