// src/services/api.js
import axios from 'axios';

// Defina a URL base da sua API com o IP correto
const api = axios.create({
  baseURL: 'https://ads-backend-zd3d.onrender.com', // Use seu IP local aqui
});

export default api;
