import { fetchApi } from './api';

export const uploadResume = (formData) => fetchApi('/resumes/upload', { method: 'POST', body: formData, headers: {} });
export const getResume = (id) => fetchApi(`/resumes/${id}`);
