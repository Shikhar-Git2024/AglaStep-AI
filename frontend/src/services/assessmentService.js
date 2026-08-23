import { fetchApi } from './api';

export const createAssessment = (data) => fetchApi('/assessments', { method: 'POST', body: JSON.stringify(data) });
export const submitAssessment = (id, answers) => fetchApi(`/assessments/${id}/submit`, { method: 'POST', body: JSON.stringify({ answers }) });
