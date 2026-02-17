import React, { useState, useEffect } from 'react';
import './auth.css';
import './App.css';
import Login from './Login';
import Signup from './Signup';

function App() {
  const [view, setView] = useState('login'); // 'login' | 'signup' | 'dashboard'
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('analyzer_current_user');
    if (saved) {
      setUser(JSON.parse(saved));
      setView('dashboard');
    }
  }, []);

  const handleLogin = (u) => {
    setUser(u);
    localStorage.setItem('analyzer_current_user', JSON.stringify(u));
    setView('dashboard');
  };

  const handleSignup = (u) => {
    setUser(u);
    localStorage.setItem('analyzer_current_user', JSON.stringify(u));
    setView('dashboard');
  };

  const handleSignOut = () => {
    setUser(null);
    localStorage.removeItem('analyzer_current_user');
    setView('login');
  };

  return (
    <div className="auth-root">
      <div className="auth-card">
        {view === 'login' && (
          <Login onLogin={handleLogin} onSwitchToSignup={() => setView('signup')} />
        )}
        {view === 'signup' && (
          <Signup onSignup={handleSignup} onSwitchToLogin={() => setView('login')} />
        )}
        {view === 'dashboard' && user && (
          <div className="dashboard">
            <h2>Welcome, {user.username}!</h2>
            <p className="muted">You're signed in to Analyzer.</p>
            <button className="btn" onClick={handleSignOut}>Sign out</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
