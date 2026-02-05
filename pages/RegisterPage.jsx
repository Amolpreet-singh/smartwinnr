import { Link } from "react-router-dom";

function RegisterPage() {
  return (
    <div className="page auth-page">
      <section className="auth-card">
        <h1>Create your account</h1>
        <p className="auth-subtitle">
          Book events faster, save favorites, and receive personalized reminders.
        </p>

        <form className="auth-form">
          <label className="field-label" htmlFor="name">
            Full name
          </label>
          <input id="name" type="text" placeholder="Amol Singh" required />

          <label className="field-label" htmlFor="email">
            Email
          </label>
          <input id="email" type="email" placeholder="you@example.com" required />

          <label className="field-label" htmlFor="password">
            Password
          </label>
          <input id="password" type="password" placeholder="Create a strong password" required />

          <button type="submit" className="primary-btn full-width">
            Sign up
          </button>
        </form>

        <p className="auth-footnote">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </section>
    </div>
  );
}

export default RegisterPage;


