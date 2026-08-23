import { fetchApi } from './api';

export const login = (email, password) => fetchApi('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
export const register = (userData) => fetchApi('/auth/register', { method: 'POST', body: JSON.stringify(userData) });
