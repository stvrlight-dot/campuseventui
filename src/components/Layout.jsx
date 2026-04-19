import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/EventContext';
import './Navbar.css';

function Navbar({ isDarkMode, toggleDarkMode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { isLoggedIn, logout } = useAuth();

  const isActive = (path) => location.pathname === path ? 'active' : '';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className={`navbar ${isDarkMode ? 'dark' : ''}`}>
      <div className="nav-brand">
        <Link to="/">Campus Events</Link>
      </div>
      <ul className="nav-links">
        <li><Link to="/" className={isActive('/')}>Home</Link></li>
        <li><Link to="/events" className={isActive('/events')}>Events</Link></li>
        {isLoggedIn && <li><Link to="/dashboard" className={isActive('/dashboard')}>Dashboard</Link></li>}
        <li><Link to="/login" className={isActive('/login')}>{isLoggedIn ? '' : 'Login'}</Link></li>
      </ul>
      <div className="nav-actions">
        {isLoggedIn && (
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        )}
        <button className="theme-toggle" onClick={toggleDarkMode} title="Toggle dark mode">
          {isDarkMode ? '☀️' : '🌙'}
        </button>
      </div>
    </nav>
  );
}

function Layout({ isDarkMode, toggleDarkMode }) {
  return (
    <div className={`layout ${isDarkMode ? 'dark' : ''}`}>
      <Navbar isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
      <main className="main-content">
        <Outlet />
      </main>
      <footer className={`footer ${isDarkMode ? 'dark' : ''}`}>
        <p>&copy; 2026 Campus Events. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Layout;