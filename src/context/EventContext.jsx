import { createContext, useContext, useReducer, useState } from 'react';

export const EventContext = createContext(null);

const initialEvents = [
  { 
    id: 1, 
    title: 'Tech Innovation Summit 2026', 
    description: 'Showcase the latest tech innovations and breakthroughs', 
    category: 'Technology', 
    completed: false,
    date: 'March 15, 2026',
    time: '9:00 AM - 5:00 PM',
    location: 'Main Auditorium, Building A',
    organizer: 'Computer Science Department',
    eligibility: 'All Students',
    prize: 'Certificates and cash prizes'
  },
  { 
    id: 2, 
    title: 'Sports Festival 2026', 
    description: 'Annual inter-department sports competition', 
    category: 'Sports', 
    completed: false,
    date: 'March 20, 2026',
    time: '8:00 AM - 6:00 PM',
    location: 'University Sports Complex',
    organizer: 'Physical Education Department',
    eligibility: 'Registered Teams',
    prize: 'Trophies and medals'
  },
  { 
    id: 3, 
    title: 'Campus Hackathon Challenge', 
    description: '24-hour coding challenge for students', 
    category: 'Technology', 
    completed: false,
    date: 'April 5-6, 2026',
    time: '10:00 AM (24 hours)',
    location: 'Innovation Lab, Building C',
    organizer: 'Tech Club',
    eligibility: 'Teams of 2-4',
    prize: 'Cash prizes up to $500'
  },
  { 
    id: 4, 
    title: 'Music and Arts Night', 
    description: 'Evening of music performances and art exhibitions', 
    category: 'Music', 
    completed: false,
    date: 'April 10, 2026',
    time: '6:00 PM - 10:00 PM',
    location: 'Open Air Theater',
    organizer: 'Arts Council',
    eligibility: 'All Students',
    prize: 'Performance opportunities'
  },
  { 
    id: 5, 
    title: 'Career Guidance Seminar', 
    description: 'Expert advice on career paths and opportunities', 
    category: 'Academic', 
    completed: false,
    date: 'April 18, 2026',
    time: '2:00 PM - 5:00 PM',
    location: 'Conference Hall B',
    organizer: 'Career Services',
    eligibility: 'Final Year Students',
    prize: 'Internship opportunities'
  },
];

const eventReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_EVENT':
      return [...state, { ...action.payload, id: Date.now(), completed: false }];
    case 'DELETE_EVENT':
      return state.filter(event => event.id !== action.payload);
    case 'TOGGLE_STATUS':
      return state.map(event =>
        event.id === action.payload ? { ...event, completed: !event.completed } : event
      );
    default:
      return state;
  }
};

export const EventProvider = ({ children }) => {
  const [events, dispatch] = useReducer(eventReducer, initialEvents);
  const [lastUpdated, setLastUpdated] = useState(null);

  const addEvent = (event) => {
    dispatch({ type: 'ADD_EVENT', payload: event });
    setLastUpdated(new Date());
  };

  const deleteEvent = (id) => {
    dispatch({ type: 'DELETE_EVENT', payload: id });
    setLastUpdated(new Date());
  };

  const toggleStatus = (id) => {
    dispatch({ type: 'TOGGLE_STATUS', payload: id });
    setLastUpdated(new Date());
  };

  return (
    <EventContext.Provider value={{ events, addEvent, deleteEvent, toggleStatus, lastUpdated }}>
      {children}
    </EventContext.Provider>
  );
};

export const useEvents = () => {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error('useEvents must be used within EventProvider');
  }
  return context;
};

export const AuthContext = createContext(null);

const ADMIN_CREDENTIALS = { username: 'admin', password: 'admin123' };

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [user, setUser] = useState(null);
  const [participation, setParticipation] = useState([]);

  const login = (username, password, role = 'student') => {
    if (role === 'admin' || (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password)) {
      setIsLoggedIn(true);
      setIsAdmin(true);
      setUser({ username: 'admin', role: 'admin' });
    } else {
      setIsLoggedIn(true);
      setIsAdmin(false);
      setUser({ username: username || 'student', role: 'student' });
    }
  };
  const logout = () => {
    setIsLoggedIn(false);
    setIsAdmin(false);
    setUser(null);
    setParticipation([]);
  };

  const toggleParticipation = (eventId) => {
    setParticipation(prev => 
      prev.includes(eventId) 
        ? prev.filter(id => id !== eventId)
        : [...prev, eventId]
    );
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, isAdmin, user, login, logout, participation, toggleParticipation }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};