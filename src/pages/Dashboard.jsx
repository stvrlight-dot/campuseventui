import { useState } from 'react';
import { useEvents, useAuth } from '../context/EventContext';
import './Dashboard.css';

const Dashboard = () => {
  const { events, addEvent, deleteEvent, toggleStatus } = useEvents();
  const { isAdmin, participation } = useAuth();
  const [newEvent, setNewEvent] = useState({ title: '', description: '', category: 'General' });
  const [showForm, setShowForm] = useState(false);

  const myEvents = isAdmin ? events : events.filter(event => participation.includes(event.id));

  const completedCount = events.filter(e => e.completed).length;
  const pendingCount = events.filter(e => !e.completed).length;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newEvent.title && newEvent.description) {
      addEvent(newEvent);
      setNewEvent({ title: '', description: '', category: 'General' });
      setShowForm(false);
    }
  };

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      
      <div className="stats">
        <div className="stat-card">
          <h3>Total Events</h3>
          <p className="stat-number">{events.length}</p>
        </div>
        <div className="stat-card completed">
          <h3>Completed</h3>
          <p className="stat-number">{completedCount}</p>
        </div>
        <div className="stat-card pending">
          <h3>Pending</h3>
          <p className="stat-number">{pendingCount}</p>
        </div>
      </div>

      {isAdmin && (
        <>
          <button onClick={() => setShowForm(!showForm)} className="add-event-btn">
            {showForm ? 'Cancel' : '+ Add New Event'}
          </button>

          {showForm && (
            <form onSubmit={handleSubmit} className="event-form">
              <input
                type="text"
                placeholder="Event Title"
                value={newEvent.title}
                onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Description"
                value={newEvent.description}
                onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                required
              />
              <select
                value={newEvent.category}
                onChange={(e) => setNewEvent({ ...newEvent, category: e.target.value })}
              >
                <option value="General">General</option>
                <option value="Technology">Technology</option>
                <option value="Music">Music</option>
                <option value="Sports">Sports</option>
                <option value="Academic">Academic</option>
              </select>
              <button type="submit" className="submit-btn">Add Event</button>
            </form>
          )}
        </>
      )}

      <div className="dashboard-events">
        <h2>My Events</h2>
        {myEvents.length === 0 ? (
          <p className="no-events">No events yet. {isAdmin ? 'Add one above!' : 'Join an event from the Events page!'}</p>
        ) : (
          <div className="events-list">
            {myEvents.map(event => (
              <div key={event.id} className={`dashboard-event-card ${event.completed ? 'completed' : ''}`}>
                <div className="event-info">
                  <h3>{event.title}</h3>
                  <p>{event.description}</p>
                  <span className="category">{event.category}</span>
                </div>
                <div className="event-controls">
                  {isAdmin && (
                    <>
                      <button onClick={() => toggleStatus(event.id)} className="status-btn">
                        {event.completed ? 'Undo' : 'Complete'}
                      </button>
                      <button onClick={() => deleteEvent(event.id)} className="delete-btn">Delete</button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;