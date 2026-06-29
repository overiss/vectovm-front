import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { apiClient } from '../../api/client';
import './OAuthCallback.css';

const API_URL = process.env.REACT_APP_API_URL || '';

export default function OAuthCallback() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [error, setError] = useState(null);

  useEffect(() => {
    const code = searchParams.get('code');
    const state = searchParams.get('state');
    const oauthError = searchParams.get('error');

    if (oauthError) {
      setError(searchParams.get('error_description') || oauthError);
      return;
    }

    if (!code) {
      setError('Код авторизации не получен');
      return;
    }

    const savedState = sessionStorage.getItem('oauth_state');
    if (state && savedState && state !== savedState) {
      setError('Неверный state. Попробуйте войти снова.');
      return;
    }

    const verifier = sessionStorage.getItem('pkce_verifier');
    sessionStorage.removeItem('oauth_state');
    sessionStorage.removeItem('pkce_verifier');

    if (API_URL && verifier) {
      apiClient
        .post('/api/auth/callback', { code, code_verifier: verifier })
        .then(() => navigate('/', { replace: true }))
        .catch(() => setError('Не удалось завершить авторизацию'));
      return;
    }

    navigate('/', { replace: true });
  }, [searchParams, navigate]);

  if (error) {
    return (
      <div className="oauth-callback">
        <div className="oauth-callback__card">
          <p className="oauth-callback__error">{error}</p>
          <button
            type="button"
            className="oauth-callback__link"
            onClick={() => navigate('/auth', { replace: true })}
          >
            Вернуться к входу
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="oauth-callback">
      <div className="oauth-callback__card">
        <div className="oauth-callback__spinner" />
        <p className="oauth-callback__text">Завершение входа…</p>
      </div>
    </div>
  );
}
