import { fetchApi } from './api';

export const getPreparationPlan = () => fetchApi('/preparation');
export const getRecommendations = () => fetchApi('/recommendations');
