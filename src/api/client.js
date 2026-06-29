import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || '';
const OAUTH_ISSUER = process.env.REACT_APP_OAUTH_ISSUER || 'http://localhost:8080';

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
});

export const oauthClient = axios.create({
  baseURL: OAUTH_ISSUER,
  headers: { 'Content-Type': 'application/json' },
});

export function getApiErrorMessage(error) {
  if (error.response?.data) {
    const data = error.response.data;
    if (typeof data === 'string') return data;
    if (data.message) return data.message;
    if (data.error) return typeof data.error === 'string' ? data.error : data.error.message;
    if (data.detail) return data.detail;
  }
  if (error.message) return error.message;
  return 'Произошла ошибка. Попробуйте снова.';
}
