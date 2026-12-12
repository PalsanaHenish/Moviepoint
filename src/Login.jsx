import React from "react";

function Login() {
  return (
    <div
      className="modal fade"
      id="loginModal"
      tabIndex="-1"
      aria-labelledby="loginModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content bg-card border-dark text-light">
          <div className="modal-header border-bottom border-dark">
            <h5 className="modal-title fw-bold" id="loginModalLabel">
              <i className="fa-solid fa-right-to-bracket text-theme me-2"></i>
              Log In
            </h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <div className="modal-body p-4">
            <form>
              <div className="mb-3">
                <label
                  htmlFor="loginEmail"
                  className="form-label small text-secondary"
                >
                  Email address
                </label>
                <input
                  type="email"
                  className="form-control custom-input shadow-none"
                  id="loginEmail"
                  placeholder="name@example.com"
                  required
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="loginPassword"
                  className="form-label small text-secondary"
                >
                  Password
                </label>
                <input
                  type="password"
                  className="form-control custom-input shadow-none"
                  id="loginPassword"
                  placeholder="••••••••"
                  required
                />
              </div>
              <div className="mb-4 form-check">
                <input
                  type="checkbox"
                  className="form-check-input custom-checkbox shadow-none"
                  id="rememberMe"
                />
                <label
                  className="form-check-label small text-secondary"
                  htmlFor="rememberMe"
                >
                  Remember me
                </label>
              </div>
              <button
                type="submit"
                className="btn btn-theme w-100 rounded-pill fw-semibold shadow-glow mb-3 py-2"
              >
                Log In
              </button>
              <p className="text-center small text-secondary mb-0">
                Don't have an account?
                <a
                  href="#"
                  className="text-theme text-decoration-none fw-medium hover-light"
                  data-bs-toggle="modal"
                  data-bs-target="#signupModal"
                >
                  Sign up here
                </a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
