 // src/api.js
import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api'; // Adjust if needed

// Auth
export const loginUser  = (actor, email, password) => {
  return axios.post(`${BASE_URL}/${actor}/login`, { email, password });
};

export const registerUser  = (actor, data) => {
  return axios.post(`${BASE_URL}/${actor}/register`, data);
};

// Doctor APIs
export const getDoctorDetails = (token) => {
  return axios.get(`${BASE_URL}/doctor/details`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const updateDoctorDetails = (token, data) => {
  return axios.put(`${BASE_URL}/doctor/details`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const searchMigrantHealthRecords = (token, query) => {
  return axios.get(`${BASE_URL}/doctor/search`, {
    params: { q: query },
    headers: { Authorization: `Bearer ${token}` },
  });
};

// Migrant APIs
export const getMigrantDetails = (token) => {
  return axios.get(`${BASE_URL}/migrant/details`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const getMigrantHealthRecords = (token) => {
  return axios.get(`${BASE_URL}/migrant/health-records`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const getGovtSchemes = () => {
  return axios.get(`${BASE_URL}/govt-schemes`);
};

export const updateMigrantDetails = (token, data) => {
  return axios.put(`${BASE_URL}/migrant/details`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const addMigrantHealthRecord = (token, data) => {
  return axios.post(`${BASE_URL}/migrant/health-records`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
};
