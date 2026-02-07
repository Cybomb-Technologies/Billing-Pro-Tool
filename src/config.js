<<<<<<< HEAD
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api-billing-app.cybomb.com/api';
=======
export const API_BASE_URL = 'https://test.cybomb.com/api';
>>>>>>> 3aceb55f272735a995b9787704ab8414d3921b42
export const SERVER_URL = API_BASE_URL.replace('/api', '');
export default { API_BASE_URL, SERVER_URL };
