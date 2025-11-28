import axios from 'axios';
const instance = axios.create({
  baseURL: 'http://localhost:5000'
});
// Attach token automatically if present
instance.interceptors.request.use(cfg => {
  const raw = localStorage.getItem('token');
  if (raw) cfg.headers.Authorization = 'Bearer ' + raw;
  return cfg;
});
export default instance;
