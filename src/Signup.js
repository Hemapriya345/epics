import React, { useState } from 'react';

export default function Signup({ onSignup, onSwitchToLogin }) {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email || !username || !password) {
      setError('Fill all fields');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match');
      return;
    }

    const usersJson = localStorage.getItem('analyzer_users');
    const users = usersJson ? JSON.parse(usersJson) : [];
    if (users.find(u => u.username === username)) {
      setError('Username already exists');
      return;
    }

    const newUser = { email, username, password };
    users.push(newUser);
    localStorage.setItem('analyzer_users', JSON.stringify(users));
    onSignup({ username, email });
  };

  return (
    <div>
      <h2 className="title">Create account</h2>
      <form onSubmit={handleSubmit} className="form">
        <label>Email</label>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />

        <label>Username</label>
        <input value={username} onChange={e => setUsername(e.target.value)} required />

        <label>Password</label>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />

        <label>Confirm password</label>
        <input type="password" value={confirm} onChange={e => setConfirm(e.target.value)} required />

        {error && <div className="error">{error}</div>}

        <button className="btn" type="submit">Sign up</button>
      </form>

      <div className="switch">
        <span>Already have an account?</span>
        <button className="link-btn" onClick={onSwitchToLogin}>Login</button>
      </div>
    </div>
  );
}
