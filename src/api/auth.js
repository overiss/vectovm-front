import { apiClient, oauthClient, getApiErrorMessage } from './client';
import { loginViaOAuthAuthorize } from '../utils/oauth';

const API_URL = process.env.REACT_APP_API_URL || '';

export async function register({ email, password }) {
  if (API_URL) {
    const { data } = await apiClient.post('/api/signup', { email, password });
    return data;
  }

  const { data } = await oauthClient.post('/api/v1/users', { email, password });
  return data;
}

export async function login({ email, password }) {
  if (API_URL) {
    const { data } = await apiClient.post('/api/auth/login', { email, password });
    return data;
  }

  await loginViaOAuthAuthorize({ email, password });
  return { redirecting: true };
}

export { getApiErrorMessage };
