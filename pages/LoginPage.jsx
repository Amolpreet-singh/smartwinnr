import { Link } from "react-router-dom";

function LoginPage() {
  return (
    <div className="page auth-page">
      <section className="auth-card">
        <h1>Welcome back</h1>
        <p className="auth-subtitle">Sign in to manage your bookings and get event reminders.</p>

        <form className="auth-form">
          <label className="field-label" htmlFor="email">
            Email
          </label>
          <input id="email" type="email" placeholder="you@example.com" required />

          <label className="field-label" htmlFor="password">
            Password
          </label>
          <input id="password" type="password" placeholder="••••••••" required />

          <button type="submit" className="primary-btn full-width">
            Login
          </button>
        </form>

        <p className="auth-footnote">
          New here? <Link to="/register">Create an account</Link>
        </p>
      </section>
    </div>
  );
}

export default LoginPage;


