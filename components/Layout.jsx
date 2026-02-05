import { Link, NavLink } from "react-router-dom";

function Layout({ children }) {
  return (
    <div className="app-shell">
      <header className="top-nav">
        <div className="nav-left">
          <Link to="/" className="brand">
            Smart<span>Winnr</span> Events
          </Link>
        </div>
        <nav className="nav-links">
          <NavLink to="/" end>
            Events
          </NavLink>
          <NavLink to="/dashboard">My Bookings</NavLink>
          <NavLink to="/admin">Admin</NavLink>
        </nav>
        <div className="nav-auth">
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/register" className="primary-btn small">
            Sign up
          </NavLink>
        </div>
      </header>

      <main className="page-content">{children}</main>

      <footer className="page-footer">
        <p>© {new Date().getFullYear()} SmartWinnr Event Booking. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Layout;


