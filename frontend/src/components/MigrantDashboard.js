// src/components/MigrantDashboard.js
import React, { useEffect, useState } from 'react';
import {
  getMigrantDetails,
  updateMigrantDetails,
  getMigrantHealthRecords,
  addMigrantHealthRecord,
  getGovtSchemes,
} from '../api';

const MigrantDashboard = ({ token, firstName, onLogout }) => {
  const [details, setDetails] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [healthRecords, setHealthRecords] = useState([]);
  const [newRecord, setNewRecord] = useState({
    reportName: '',
    hospitalName: '',
    doctorName: '',
    reportFileUrl: '',
  });
  const [schemes, setSchemes] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchDetails();
    fetchHealthRecords();
    fetchSchemes();
  }, []);

  const fetchDetails = async () => {
    try {
      const res = await getMigrantDetails(token);
      setDetails(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchHealthRecords = async () => {
    try {
      const res = await getMigrantHealthRecords(token);
      setHealthRecords(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchSchemes = async () => {
    try {
      const res = await getGovtSchemes(token);
      setSchemes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDetailsChange = (e) => {
    setDetails(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const saveDetails = async () => {
    try {
      await updateMigrantDetails(token, details);
      setMessage('Details updated successfully');
      setEditMode(false);
    } catch (err) {
      console.error(err);
      setMessage('Failed to update details');
    }
  };

  const handleNewRecordChange = (e) => {
    setNewRecord(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const addRecord = async () => {
    if (!newRecord.reportName || !newRecord.hospitalName || !newRecord.doctorName || !newRecord.reportFileUrl) {
      alert('Please fill all health record fields');
      return;
    }
    try {
      await addMigrantHealthRecord(token, newRecord);
      setMessage('Health record added');
      setNewRecord({ reportName: '', hospitalName: '', doctorName: '', reportFileUrl: '' });
      fetchHealthRecords();
    } catch (err) {
      console.error(err);
      setMessage('Failed to add health record');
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
                <input name="firstName" value={details.firstName} onChange={handleDetailsChange} />
                <input name="lastName" value={details.lastName} onChange={handleDetailsChange} />
                <input name="aadharNumber" value={details.aadharNumber} onChange={handleDetailsChange} />
                <input name="phoneNumber" value={details.phoneNumber} onChange={handleDetailsChange} />
                <input name="fromAddress" value={details.fromAddress} onChange={handleDetailsChange} />
                <input name="stay" value={details.stay} onChange={handleDetailsChange} />
                <input name="email" value={details.email} onChange={handleDetailsChange} />
                <input type="date" name="dob" value={details.dob ? details.dob.split('T')[0] : ''} onChange={handleDetailsChange} />
                <button onClick={saveDetails}>Save</button>
                <button onClick={() => setEditMode(false)}>Cancel</button>
              </>
            ) : (
              <>
                <p>First Name: {details.firstName}</p>
                <p>Last Name: {details.lastName}</p>
                <p>Aadhar Number: {details.aadharNumber}</p>
                <p>Phone Number: {details.phoneNumber}</p>
                <p>From Address: {details.fromAddress}</p>
                <p>Stay: {details.stay}</p>
                <p>Email: {details.email}</p>
                <p>Date of Birth: {details.dob ? details.dob.split('T')[0] : ''}</p>
                <button onClick={() => setEditMode(true)}>Edit Details</button>
              </>
            )}
          </div>
        )}
      </section>

      <section style={{ marginTop: 20 }}>
        <h3>Health Records</h3>
        <div>
          <input
            placeholder="Report Name"
            name="reportName"
            value={newRecord.reportName}
            onChange={handleNewRecordChange}
          />
          <input
            placeholder="Hospital Name"
            name="hospitalName"
            value={newRecord.hospitalName}
            onChange={handleNewRecordChange}
          />
          <input
            placeholder="Doctor Name"
            name="doctorName"
            value={newRecord.doctorName}
            onChange={handleNewRecordChange}
          />
          <input
            placeholder="Report File URL"
            name="reportFileUrl"
            value={newRecord.reportFileUrl}
            onChange={handleNewRecordChange}
          />
          <button onClick={addRecord}>Add Record</button>
        </div>
        <ul>
          {healthRecords.map(record => (
            <li key={record._id}>
              <strong>{record.reportName}</strong> - {record.hospitalName} - {record.doctorName} -{' '}
              <a href={record.reportFileUrl} target="_blank" rel="noreferrer">View Report</a>
            </li>
          ))}
        </ul>
      </section>

      <section style={{ marginTop: 20 }}>
        <h3>Government Schemes</h3>
        <ul>
          {schemes.map(scheme => (
            <li key={scheme._id}>
              <strong>{scheme.title}</strong>: {scheme.description}
            </li>
          ))}
        </ul>
      </section>

      {message && <p>{message}</p>}
    </div>
  );
};

export default MigrantDashboard;