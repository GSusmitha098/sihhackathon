 // src/App.js
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import LoginSelection from './components/LoginSelection';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import MigrantDashboard from './components/MigrantDashboard';
import DoctorDashboard from './components/DoctorDashboard';

import { loginUser  , registerUser   } from './api';

const App = () => {
  const [actor, setActor] = useState(null); // 'migrant' or 'doctor'
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [userFirstName, setUserFirstName ] = useState(localStorage.getItem('firstName') || '');  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState('');

  // Logout function
  const logout = () => {
    setToken(null);
    setUserFirstName('');
    setActor(null);
    setIsRegistering(false);
    localStorage.removeItem('token');
    localStorage.removeItem('firstName');
  };

  // Handle login
  const handleLogin = async (email, password) => {
    try {
      const res = await loginUser (actor, email, password);
      const { token, firstName } = res.data;
      setToken(token);
      setUserFirstName(firstName);
      localStorage.setItem('token', token);
      localStorage.setItem('firstName', firstName);
      setError('');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.msg || 'Login failed');
    }
  };

  // Handle register
  const handleRegister = async (data) => {
    try {
      await registerUser (actor, data);
      setIsRegistering(false);
      setError('');
      alert('Registration successful! Please login.');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.msg || 'Registration failed');
    }
  };

  // If not selected actor yet, show selection page
  if (!actor) {
    return <LoginSelection onSelect={setActor} />;
  }

  // If no token, show login or register form
  if (!token) {
    return isRegistering ? (
      <>
        <RegisterForm
          actor={actor}
          onRegister={handleRegister}
          onBack={() => setIsRegistering(false)}
        />
        {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
      </>
    ) : (
      <>
        <LoginForm
          actor={actor}
          onLogin={handleLogin}
          onRegisterClick={() => setIsRegistering(true)}
        />
        {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
      </>
    );
  }

  // If logged in, show dashboard based on actor
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            actor === 'migrant' ? (
              <MigrantDashboard token={token} firstName={userFirstName} onLogout={logout} />
            ) : (
              <DoctorDashboard token={token} firstName={userFirstName} onLogout={logout} />
            )
          }
        />
        {/* Redirect any unknown routes to home */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

export default App;
