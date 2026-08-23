import { fetchApi } from './api';

export const getRoles = () => fetchApi('/roles');
export const getRoleById = (id) => fetchApi(`/roles/${id}`);
