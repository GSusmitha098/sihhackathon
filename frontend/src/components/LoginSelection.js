// src/components/LoginSelection.js
import React from 'react';

const LoginSelection = ({ onSelect }) => {
  return (
    <div style={{ textAlign: 'center', marginTop: 50 }}>
      <h2>Login as</h2>
      <button onClick={() => onSelect('migrant')} style={{ marginRight: 20, padding: '10px 20px' }}>
        Migrant
      </button>
      <button onClick={() => onSelect('doctor')} style={{ padding: '10px 20px' }}>
        Doctor
      </button>
    </div>
  );
};

export default LoginSelection;