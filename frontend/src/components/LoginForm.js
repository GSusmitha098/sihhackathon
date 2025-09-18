// src/components/LoginForm.js
import React, { useState } from 'react';

const LoginForm = ({ actor, onLogin, onRegisterClick }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter email and password');
      return;
    }
    setError('');
    onLogin(email, password);
  };

  return (
    <div style={{ maxWidth: 400, margin: 'auto', marginTop: 50 }}>
      <h2>Login as {actor.charAt(0).toUpperCase() + actor.slice(1)}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Email:</label><br />
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        </div>
        <div style={{ marginTop: 10 }}>
          <label>Password:</label><br />
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ marginLeft: 5 }}>
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button type="submit" style={{ marginTop: 20 }}>Login</button>
      </form>
      <p style={{ marginTop: 10 }}>
        No account?{' '}
        <button onClick={onRegisterClick} style={{ color: 'blue', background: 'none', border: 'none', cursor: 'pointer' }}>
          Register here
        </button>
      </p>
    </div>
  );
};

export default LoginForm;