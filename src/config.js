export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api-billing-app.cybomb.com/api';
export const SERVER_URL = API_BASE_URL.replace('/api', '');
export default { API_BASE_URL, SERVER_URL };
