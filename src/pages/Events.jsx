import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useEvents } from '../context/EventContext';
import { useAuth } from '../context/EventContext';
import './Events.css';

const Events = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const { events } = useEvents();
  const { isLoggedIn, participation, toggleParticipation } = useAuth();
  const [participatedMessage, setParticipatedMessage] = useState(null);

  const categories = ['All', 'Technology', 'Music', 'Sports', 'Academic'];

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          event.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || event.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleParticipate = (eventId, eventTitle) => {
    if (!isLoggedIn) {
      alert('Please login to participate in events!');
      return;
    }
    toggleParticipation(eventId);
    setParticipatedMessage(eventTitle);
    setTimeout(() => setParticipatedMessage(null), 3000);
  };

  return (
    <div className="events-page fade-in">
      <h1>Events</h1>
      
      {participatedMessage && (
        <div className="participation-success">
          ✓ You have successfully registered for "{participatedMessage}"!
        </div>
      )}

      <div className="controls">
        <input
          type="text"
          placeholder="Search events..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <select 
          value={categoryFilter} 
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="category-filter"
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="events-section">
        <h2>All Events</h2>
        {filteredEvents.length === 0 ? (
          <p className="no-events">No events found matching your criteria.</p>
        ) : (
          <div className="events-grid">
            {filteredEvents.map(event => {
              const isParticipated = participation && participation.includes(event.id);
              return (
                <div key={event.id} className={`event-card fade-in ${isParticipated ? 'participated' : ''}`}>
                  <div className="event-content">
                    <span className="category-badge">{event.category}</span>
                    <h3>{event.title}</h3>
                    <p>{event.description}</p>
                    {event.date && <p className="event-date">📅 {event.date}</p>}
                    {event.location && <p className="event-location">📍 {event.location}</p>}
                  </div>
                  <div className="event-actions">
                    <Link to={`/events/${event.id}`} className="view-btn">
                      View Details
                    </Link>
                    <button 
                      onClick={() => handleParticipate(event.id, event.title)}
                      className={`participate-btn ${isParticipated ? 'joined' : ''}`}
                      disabled={isParticipated}
                    >
                      {isParticipated ? '✓ Registered' : 'Join Event'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Events;