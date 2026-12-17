import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/';

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/movies" className="brand">
          <span className="brand-dot" />
          CineReserve
        </Link>

        {!isLoginPage && (
          <nav className="nav-links">
            <Link to="/movies" className="nav-link">
              Movies
            </Link>
            <Link to="/" className="nav-link nav-link-muted">
              Sign Out
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}