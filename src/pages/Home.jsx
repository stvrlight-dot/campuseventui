import { Link } from 'react-router-dom';
import { useEvents } from '../context/EventContext';
import './Home.css';

const Home = () => {
  const { events } = useEvents();
  const completedCount = events.filter(e => e.completed).length;

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">🎓 Campus Life</span>
          <h1>Discover Amazing <span className="highlight">Campus Events</span></h1>
          <p>Stay connected with the latest events, workshops, and activities happening around campus. Join, participate, and make the most of your university experience!</p>
          <div className="hero-buttons">
            <Link to="/events" className="btn-primary">Explore Events</Link>
            <Link to="/login" className="btn-secondary">Get Started</Link>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">{events.length}</span>
              <span className="stat-label">Upcoming Events</span>
            </div>
            <div className="stat">
              <span className="stat-number">{completedCount}</span>
              <span className="stat-label">Completed</span>
            </div>
            <div className="stat">
              <span className="stat-number">5</span>
              <span className="stat-label">Categories</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-card card-1">🚀 Tech Summit</div>
          <div className="floating-card card-2">🏆 Sports Fest</div>
          <div className="floating-card card-3">🎵 Music Night</div>
        </div>
      </section>

      <section className="featured-events">
        <h2>🔥 Upcoming Events</h2>
        <div className="event-previews">
          {events.slice(0, 3).map((event, index) => (
            <Link key={event.id} to={`/events/${event.id}`} className="preview-card" style={{animationDelay: `${index * 0.1}s`}}>
              <div className="preview-icon">{['💻', '⚽', '🎯'][index]}</div>
              <div className="preview-info">
                <h3>{event.title}</h3>
                <p>{event.date}</p>
              </div>
              <span className="preview-arrow">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="highlights">
        <h2>✨ What's New</h2>
        <div className="highlight-grid">
          <div className="highlight-card">
            <div className="highlight-icon">🔍</div>
            <h3>Easy Search</h3>
            <p>Find events quickly with our powerful search and filter options</p>
          </div>
          <div className="highlight-card">
            <div className="highlight-icon">📱</div>
            <h3>Mobile Friendly</h3>
            <p>Access all events on any device, anywhere, anytime</p>
          </div>
          <div className="highlight-card">
            <div className="highlight-icon">🔔</div>
            <h3>Stay Updated</h3>
            <p>Real-time updates keep you informed about latest events</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;