import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api', // ou URL do backend em produção
});

export default api;