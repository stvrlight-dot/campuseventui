import { useParams, Link } from 'react-router-dom';
import { useEvents } from '../context/EventContext';
import './EventDetails.css';

const EventDetails = () => {
  const { id } = useParams();
  const { events, toggleStatus } = useEvents();
  const eventId = parseInt(id);
  const event = events.find(e => e.id === eventId);

  if (!event) {
    return (
      <div className="event-details fade-in">
        <Link to="/events" className="back-link">← Back to Events</Link>
        <div className="error">Event not found</div>
      </div>
    );
  }

  return (
    <div className="event-details fade-in">
      <Link to="/events" className="back-link">← Back to Events</Link>
      
      <div className="event-detail-card">
        <span className="category-badge-large">{event.category}</span>
        <h1>{event.title}</h1>
        <p className="description">{event.description}</p>
        
        <div className="detail-grid">
          <div className="detail-item">
            <span className="detail-label">🔖 Event ID</span>
            <span className="detail-value">{event.id}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">📅 Date</span>
            <span className="detail-value">{event.date}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">🕐 Time</span>
            <span className="detail-value">{event.time}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">📍 Location</span>
            <span className="detail-value">{event.location}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">👥 Organized By</span>
            <span className="detail-value">{event.organizer}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">🎯 Eligibility</span>
            <span className="detail-value">{event.eligibility}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">🏆 Prize</span>
            <span className="detail-value">{event.prize}</span>
          </div>
        </div>

        <div className="event-detail-actions">
          <button 
            onClick={() => toggleStatus(event.id)} 
            className={event.completed ? 'btn-incomplete' : 'btn-complete'}
          >
            {event.completed ? 'Mark as Incomplete' : 'Mark as Complete'}
          </button>
          <Link to="/events" className="btn-back">Back to Events</Link>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;