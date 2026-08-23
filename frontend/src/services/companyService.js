import { fetchApi } from './api';

export const getCompanies = () => fetchApi('/companies');
export const getCompanyById = (id) => fetchApi(`/companies/${id}`);
