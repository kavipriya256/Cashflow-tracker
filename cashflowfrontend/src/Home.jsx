import "./style.css";
import { NavLink, useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  return (
    <section id="cashflow-hero" className="d-flex justify-content-center align-items-center">
    <div className="auth-buttons">
      <button className="btn btn-outline-primary me-2" onClick={() => navigate("/login")}>Login</button>
      <button className="btn btn-outline-success" onClick={() => navigate("/register")}>Register</button>
    </div>
    <div id="cashflow-hero-box" className="text-center">

      <div className="mb-3">
        <i className="bi bi-graph-up-arrow cashflow-main-icon"></i>
      </div>

      <h1 className="fw-bold mb-3">
        Cashflow Tracker —
        <span className="cashflow-highlight">Master Your Money.</span>
        Accelerate Your Growth.
      </h1>

      <p className="lead mt-4">
        <i className="bi bi-lightning-charge-fill text-warning"></i>
        Money moves every second. Now you can keep up.
      </p>

      <p>
        Cashflow Tracker puts every rupee under your control with
        <strong> real-time insights</strong> into income and spending—so you
        make smarter choices, catch patterns early, and stay ahead of your
        financial goals.
      </p>

      <div className="row mt-4">

        <div className="col-md-4">
          <i className="bi bi-receipt-cutoff fs-3 text-primary"></i>
          <p className="mt-2 fw-semibold">Track Instantly</p>
        </div>

        <div className="col-md-4">
          <i className="bi bi-bar-chart-line fs-3 text-success"></i>
          <p className="mt-2 fw-semibold">Visualize Trends</p>
        </div>

        <div className="col-md-4">
          <i className="bi bi-bullseye fs-3 text-danger"></i>
          <p className="mt-2 fw-semibold">Plan with Confidence</p>
        </div>

      </div>

      <p className="mt-4 fs-5">
        No more guessing. <br />
        <strong>Only growing.</strong>
      </p>

      <h5 className="mt-3 mb-4 cashflow-light-text">
        Welcome to true financial clarity.
      </h5>

      <div className="mt-4">
      <span className="cashflow-get-started">
        Get Started
      </span>
      </div>

    </div>
  </section>
  )
}

export default Home
