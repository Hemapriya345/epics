import React, { useState } from 'react';

export default function Login({ onLogin, onSwitchToSignup }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const usersJson = localStorage.getItem('analyzer_users');
    const users = usersJson ? JSON.parse(usersJson) : [];
    const found = users.find(u => u.username === username && u.password === password);
    if (found) {
      onLogin({ username: found.username, email: found.email || '' });
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div>
      <h2 className="title">Sign in</h2>
      <form onSubmit={handleSubmit} className="form">
        <label>Username</label>
        <input value={username} onChange={e => setUsername(e.target.value)} required />

        <label>Password</label>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />

        {error && <div className="error">{error}</div>}

        <button className="btn" type="submit">Login</button>
      </form>

      <div className="switch">
        <span>Don't have an account?</span>
        <button className="link-btn" onClick={onSwitchToSignup}>Sign up</button>
      </div>
    </div>
  );
}
