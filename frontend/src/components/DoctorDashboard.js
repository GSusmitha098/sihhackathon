// src/components/DoctorDashboard.js
import React, { useEffect, useState } from 'react';
import { getDoctorDetails, updateDoctorDetails, searchMigrantHealthRecords } from '../api';

const DoctorDashboard = ({ token, firstName, onLogout }) => {
  const [details, setDetails] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [searchAadhar, setSearchAadhar] = useState('');
  const [healthRecords, setHealthRecords] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDetails();
  }, []);

  const fetchDetails = async () => {
    try {
      const res = await getDoctorDetails(token);
      setDetails(res.data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch doctor details');
    }
  };

  const handleDetailsChange = (e) => {
    setDetails(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const saveDetails = async () => {
    try {
      await updateDoctorDetails(token, details);
      setMessage('Details updated successfully');
      setEditMode(false);
      setError('');
    } catch (err) {
      console.error(err);
      setMessage('');
      setError('Failed to update details');
    }
  };

  const searchRecords = async () => {
    if (!searchAadhar) {
      setError('Please enter Aadhar number to search');
      setHealthRecords([]);
      return;
    }
    try {
      const res = await searchMigrantHealthRecords(token, searchAadhar);
      setHealthRecords(res.data);
      setMessage('');
      setError('');
    } catch (err) {
      console.error(err);
      setHealthRecords([]);
      if (err.response && err.response.data && err.response.data.msg) {
        setError(err.response.data.msg);
      } else {
        setError('Failed to fetch health records');
      }
      setMessage('');
    }
  };

  return (
    <div style={{ maxWidth: 800, margin: 'auto', marginTop: 20 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Welcome, {firstName}</h2>
        <button onClick={onLogout}>Logout</button>
      </header>

      <section style={{ marginTop: 20 }}>
        <h3>Details</h3>
        {details && (
          <div>
            {editMode ? (
              <>
                <div>
                  <label>First Name:</label><br />
                  <input name="firstName" value={details.firstName} onChange={handleDetailsChange} />
                </div>
                <div>
                  <label>Last Name:</label><br />
                  <input name="lastName" value={details.lastName} onChange={handleDetailsChange} />
                </div>
                <div>
                  <label>Aadhar Number:</label><br />
                  <input name="aadharNumber" value={details.aadharNumber} onChange={handleDetailsChange} />
                </div>
                <div>
                  <label>Phone Number:</label><br />
                  <input name="phoneNumber" value={details.phoneNumber} onChange={handleDetailsChange} />
                </div>
                <div>
                  <label>Hospital Name:</label><br />
                  <input name="hospitalName" value={details.hospitalName} onChange={handleDetailsChange} />
                </div>
                <div>
                  <label>Hospital Place:</label><br />
                  <input name="hospitalPlace" value={details.hospitalPlace} onChange={handleDetailsChange} />
                </div>
                <div>
                  <label>Email:</label><br />
                  <input type="email" name="email" value={details.email} onChange={handleDetailsChange} />
                </div>
                <div>
                  <label>Date of Birth:</label><br />
                  <input
                    type="date"
                    name="dob"
                    value={details.dob ? details.dob.split('T')[0] : ''}
                    onChange={handleDetailsChange}
                  />
                </div>
                <button onClick={saveDetails} style={{ marginTop: 10 }}>Save</button>
                <button onClick={() => setEditMode(false)} style={{ marginLeft: 10, marginTop: 10 }}>Cancel</button>
              </>
            ) : (
              <>
                <p>First Name: {details.firstName}</p>
                <p>Last Name: {details.lastName}</p>
                <p>Aadhar Number: {details.aadharNumber}</p>
                <p>Phone Number: {details.phoneNumber}</p>
                <p>Hospital Name: {details.hospitalName}</p>
                <p>Hospital Place: {details.hospitalPlace}</p>
                <p>Email: {details.email}</p>
                <p>Date of Birth: {details.dob ? details.dob.split('T')[0] : ''}</p>
                <button onClick={() => setEditMode(true)}>Edit Details</button>
              </>
            )}
          </div>
        )}
      </section>

      <section style={{ marginTop: 30 }}>
        <h3>Search Migrant Health Records</h3>
        <input
          type="text"
          placeholder="Enter Aadhar Number"
          value={searchAadhar}
          onChange={(e) => setSearchAadhar(e.target.value)}
          style={{ width: '300px', marginRight: '10px' }}
        />
        <button onClick={searchRecords}>Search</button>

        {error && <p style={{ color: 'red' }}>{error}</p>}
        {message && <p style={{ color: 'green' }}>{message}</p>}

        <ul style={{ marginTop: 20 }}>
          {healthRecords.length === 0 && !error && <p>No records found.</p>}
          {healthRecords.map(record => (
            <li key={record._id} style={{ marginBottom: 10 }}>
              <strong>{record.reportName}</strong><br />
              Hospital: {record.hospitalName}<br />
              Doctor: {record.doctorName}<br />
              <a href={record.reportFileUrl} target="_blank" rel="noreferrer">View Report</a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default DoctorDashboard;