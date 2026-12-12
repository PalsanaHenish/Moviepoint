import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-black pt-5 pb-4 border-top border-dark mt-4">
      <div className="container">
        <div className="row g-4 text-secondary mb-4">
          <div className="col-lg-6 col-md-6">
            <h5 className="text-white fw-bold mb-3">
              <i className="fa-solid fa-play text-theme me-2"></i>MOVIEPOINT
            </h5>
            <p className="small">
              Discover millions of movies, TV shows, and anime.
            </p>
            <p className="text-light small mb-3">
              <i className="fa-solid fa-location-dot me-2 text-theme"></i>{" "}
              Darshan University, Rajkot, Gujarat
            </p>

            <div className="d-flex align-items-center gap-2 mt-3">
              <a href="#" className="social-icon-btn" title="LinkedIn">
                <i className="fa-brands fa-linkedin-in"></i>
              </a>
              <a href="#" className="social-icon-btn" title="Instagram">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="#" className="social-icon-btn" title="WhatsApp">
                <i className="fa-brands fa-whatsapp"></i>
              </a>
              <a href="#" className="social-icon-btn" title="Gmail">
                <i className="fa-solid fa-envelope"></i>
              </a>
            </div>
          </div>

          <div className="col-lg-3 col-md-3 col-6">
            <h6 className="text-white fw-bold mb-3">Navigation</h6>
            <ul className="list-unstyled small d-flex flex-column gap-2">
              <li>
                <Link
                  to="/"
                  className="text-secondary text-decoration-none hover-theme"
                  onClick={window.scrollTo(0, 0)}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/movies"
                  className="text-secondary text-decoration-none hover-theme"
                  onClick={window.scrollTo(0, 0)}
                >
                  Movies
                </Link>
              </li>
              <li>
                <Link
                  to="/tvshows"
                  className="text-secondary text-decoration-none hover-theme"
                  onClick={window.scrollTo(0, 0)}
                >
                  TV Shows
                </Link>
              </li>
              <li>
                <Link
                  to="/news"
                  className="text-secondary text-decoration-none hover-theme"
                  onClick={window.scrollTo(0, 0)}
                >
                  News
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-3 col-6">
            <h6 className="text-white fw-bold mb-3">Legal</h6>
            <ul className="list-unstyled small d-flex flex-column gap-2">
              <li>
                <Link
                  to="/terms-of-policy"
                  className="text-secondary text-decoration-none hover-theme"
                  onClick={window.scrollTo(0, 0)}
                >
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-secondary text-decoration-none hover-theme"
                  onClick={window.scrollTo(0, 0)}
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="security"
                  className="text-secondary text-decoration-none hover-theme"
                  onClick={window.scrollTo(0, 0)}
                >
                  Security
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <hr className="border-secondary" />
        <div className="text-center small text-secondary">
          &copy; 2026 Moviepoint Explorer. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
