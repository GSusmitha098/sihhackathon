// src/components/RegisterForm.js
import React, { useState } from 'react';

const RegisterForm = ({ actor, onRegister, onBack }) => {
  const initialMigrantState = {
    firstName: '',
    lastName: '',
    aadharNumber: '',
    phoneNumber: '',
    fromAddress: '',
    stay: '',
    email: '',
    dob: '',
    password: '',
    confirmPassword: '',
  };

  const initialDoctorState = {
    firstName: '',
    lastName: '',
    aadharNumber: '',
    phoneNumber: '',
    hospitalName: '',
    hospitalPlace: '',
    email: '',
    dob: '',
    password: '',
    confirmPassword: '',
  };

  const [formData, setFormData] = useState(actor === 'migrant' ? initialMigrantState : initialDoctorState);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validateForm = () => {
    for (const key in formData) {
      if (formData[key] === '') {
        setError(`Please enter ${key}`);
        return false;
      }
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Remove confirmPassword before sending
    const dataToSend = { ...formData };
    delete dataToSend.confirmPassword;

    onRegister(dataToSend);
  };

  return (
    <div style={{ maxWidth: 500, margin: 'auto', marginTop: 30 }}>
      <h2>Register as {actor.charAt(0).toUpperCase() + actor.slice(1)}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>First Name:</label><br />
          <input name="firstName" value={formData.firstName} onChange={handleChange} required />
        </div>
        <div>
          <label>Last Name:</label><br />
          <input name="lastName" value={formData.lastName} onChange={handleChange} required />
        </div>
        <div>
          <label>Aadhar Number:</label><br />
          <input name="aadharNumber" value={formData.aadharNumber} onChange={handleChange} required />
        </div>
        <div>
          <label>Phone Number:</label><br />
          <input name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} required />
        </div>

        {actor === 'migrant' ? (
          <>
            <div>
              <label>From Address:</label><br />
              <input name="fromAddress" value={formData.fromAddress} onChange={handleChange} required />
            </div>
            <div>
              <label>Stay:</label><br />
              <input name="stay" value={formData.stay} onChange={handleChange} required />
            </div>
          </>
        ) : (
          <>
            <div>
              <label>Hospital Name:</label><br />
              <input name="hospitalName" value={formData.hospitalName} onChange={handleChange} required />
            </div>
            <div>
              <label>Hospital Place:</label><br />
              <input name="hospitalPlace" value={formData.hospitalPlace} onChange={handleChange} required />
            </div>
          </>
        )}

        <div>
          <label>Email:</label><br />
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>
        <div>
          <label>Date of Birth:</label><br />
          <input type="date" name="dob" value={formData.dob} onChange={handleChange} required />
        </div>
        <div>
          <label>Password:</label><br />
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ marginLeft: 5 }}>
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>
        <div>
          <label>Confirm Password:</label><br />
          <input
            type={showConfirmPassword ? 'text' : 'password'}
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
          <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} style={{ marginLeft: 5 }}>
            {showConfirmPassword ? 'Hide' : 'Show'}
          </button>
        </div>

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <button type="submit" style={{ marginTop: 20 }}>Register</button>
        <button type="button" onClick={onBack} style={{ marginLeft: 10 }}>
          Back
        </button>
      </form>
    </div>
  );
};

export default RegisterForm;