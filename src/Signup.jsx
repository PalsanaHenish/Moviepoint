import React from "react";

function Signup() {
  return (
    <div
      className="modal fade"
      id="signupModal"
      tabIndex="-1"
      aria-labelledby="signupModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content bg-card border-dark text-light">
          <div className="modal-header border-bottom border-dark">
            <h5 className="modal-title fw-bold" id="signupModalLabel">
              <i className="fa-solid fa-user-plus text-theme me-2"></i>Create
              Account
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
                  htmlFor="signupName"
                  className="form-label small text-secondary"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  className="form-control custom-input shadow-none"
                  id="signupName"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div className="mb-3">
                <label
                  htmlFor="signupEmail"
                  className="form-label small text-secondary"
                >
                  Email address
                </label>
                <input
                  type="email"
                  className="form-control custom-input shadow-none"
                  id="signupEmail"
                  placeholder="name@example.com"
                  required
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="signupPassword"
                  className="form-label small text-secondary"
                >
                  Password
                </label>
                <input
                  type="password"
                  className="form-control custom-input shadow-none"
                  id="signupPassword"
                  placeholder="••••••••"
                  required
                />
              </div>
              <button
                type="submit"
                className="btn btn-theme w-100 rounded-pill fw-semibold shadow-glow mb-3 py-2"
              >
                Sign Up
              </button>
              <p className="text-center small text-secondary mb-0">
                Already have an account?
                <a
                  href="#"
                  className="text-theme text-decoration-none fw-medium hover-light"
                  data-bs-toggle="modal"
                  data-bs-target="#loginModal"
                >
                  Log in here
                </a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
