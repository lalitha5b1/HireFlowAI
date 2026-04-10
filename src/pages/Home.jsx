import React from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ backgroundColor: "#f8f9fc", minHeight: "100vh" }}>
      
      {/* 🔹 Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4">
        <div className="container-fluid">
          <span className="navbar-brand fw-bold text-primary">
            HireFlow AI
          </span>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarContent">
            <div className="ms-auto">
              <button
                className="btn btn-outline-primary me-2"
                onClick={() => navigate("/signin")}
              >
                Sign In
              </button>
              <button
                className="btn btn-primary"
                onClick={() => navigate("/signup")}
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* 🔹 Hero Section */}
      <div className="container text-center py-5">
        <h1 className="fw-bold mb-3 display-5">
          Smart Hiring Made Easy
        </h1>

        <p className="text-muted mb-4 fs-5">
          AI-powered resume analysis, job tracking, and smarter applications —
          all in one platform.
        </p>

        <button
          className="btn btn-primary btn-lg px-4"
          onClick={() => navigate("/signup")}
        >
          Start Now
        </button>
      </div>

      {/* 🔹 Features Section */}
      <div className="container py-5">
        <div className="row g-4 text-center">

          <div className="col-12 col-md-4">
            <div className="card border-0 shadow-sm p-4 h-100">
              <h5 className="text-primary fw-semibold">
                AI Resume Analyzer
              </h5>
              <p className="text-muted">
                Improve your resume instantly with smart AI suggestions.
              </p>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="card border-0 shadow-sm p-4 h-100">
              <h5 className="text-primary fw-semibold">
                Browse Jobs
              </h5>
              <p className="text-muted">
                Find jobs that match your skills and career goals.
              </p>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="card border-0 shadow-sm p-4 h-100">
              <h5 className="text-primary fw-semibold">
                Application Tracking
              </h5>
              <p className="text-muted">
                Keep track of all your applications in one dashboard.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* 🔹 Footer */}
      <footer className="bg-white text-center py-3 shadow-sm mt-auto">
        <small className="text-muted">
          © 2026 HireFlow AI. All rights reserved.
        </small>
      </footer>

    </div>
  );
}

export default Home;