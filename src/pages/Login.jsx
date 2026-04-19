import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/EventContext';
import './Login.css';

const ADMIN_CREDENTIALS = { username: 'admin', password: 'admin123' };
const STUDENT_CREDENTIALS = { username: 'student', password: 'student123' };

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { login, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username.trim() && password.trim()) {
      login(username, password);
      if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
        navigate('/dashboard');
      } else {
        navigate('/');
      }
    }
  };

  const handleDemoLogin = (type) => {
    if (type === 'admin') {
      setUsername(ADMIN_CREDENTIALS.username);
      setPassword(ADMIN_CREDENTIALS.password);
      login(ADMIN_CREDENTIALS.username, ADMIN_CREDENTIALS.password, 'admin');
      navigate('/dashboard');
    } else {
      setUsername(STUDENT_CREDENTIALS.username);
      setPassword(STUDENT_CREDENTIALS.password);
      login(STUDENT_CREDENTIALS.username, STUDENT_CREDENTIALS.password, 'student');
      navigate('/');
    }
  };

  if (isLoggedIn) {
    return (
      <div className="login-page">
        <div className="login-card">
          <h1>Already Logged In</h1>
          <p>You are already logged in. Go to the Dashboard.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Login</h1>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>
          <button type="submit" className="login-btn">Login</button>
        </form>
        
        <div className="demo-accounts">
          <p className="demo-title">Demo Accounts</p>
          <div className="demo-buttons">
            <button 
              type="button" 
              className="demo-btn admin-demo"
              onClick={() => handleDemoLogin('admin')}
            >
              Admin Demo
            </button>
            <button 
              type="button" 
              className="demo-btn student-demo"
              onClick={() => handleDemoLogin('student')}
            >
              Student Demo
            </button>
          </div>
          <p className="demo-hint">Click to auto-fill credentials</p>
        </div>
      </div>
    </div>
  );
};

export default Login;