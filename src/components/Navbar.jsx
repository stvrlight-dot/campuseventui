import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/EventContext';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const { isLoggedIn } = useAuth();

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/">Campus Events</Link>
      </div>
      <ul className="nav-links">
        <li><Link to="/" className={isActive('/')}>Home</Link></li>
        <li><Link to="/events" className={isActive('/events')}>Events</Link></li>
        {isLoggedIn && <li><Link to="/dashboard" className={isActive('/dashboard')}>Dashboard</Link></li>}
        <li><Link to="/login" className={isActive('/login')}>{isLoggedIn ? 'Logout' : 'Login'}</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;