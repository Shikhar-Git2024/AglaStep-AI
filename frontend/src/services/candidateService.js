import { fetchApi } from './api';

export const getCandidateProfile = () => fetchApi('/candidates/me');
export const updateCandidateProfile = (data) => fetchApi('/candidates/me', { method: 'PUT', body: JSON.stringify(data) });
export const setTargetCompanyAndRole = (targetCompany, targetRole) => fetchApi('/candidates/target', { method: 'POST', body: JSON.stringify({ targetCompany, targetRole }) });
