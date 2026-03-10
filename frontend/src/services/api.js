import axios from 'axios';

export const API_ROOT = process.env.REACT_APP_API_ROOT || 'http://localhost/Smart%20Lost/backend';
export const API_BASE = process.env.REACT_APP_API_BASE || `${API_ROOT}/index.php`;

const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
});

export default api;
