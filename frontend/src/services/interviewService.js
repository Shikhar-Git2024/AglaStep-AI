import { fetchApi } from './api';

export const createInterviewSession = (targetCompany, targetRole) => fetchApi('/interviews', { method: 'POST', body: JSON.stringify({ targetCompany, targetRole }) });
export const submitInterviewAnswer = (sessionId, questionId, answer) => fetchApi(`/interviews/${sessionId}/answer`, { method: 'POST', body: JSON.stringify({ questionId, answer }) });
