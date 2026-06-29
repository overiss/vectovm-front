import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LoginForm, RegisterForm } from '../../components/AuthForm/AuthForm';
import { login, register, getApiErrorMessage } from '../../api/auth';
import './AuthPage.css';

const TABS = {
  login: 'login',
  register: 'register',
};

export default function AuthPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(TABS.login);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const clearAlerts = () => {
    setMessage(null);
    setError(null);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    clearAlerts();
  };

  const handleLogin = async (credentials) => {
    setLoading(true);
    clearAlerts();
    try {
      const result = await login(credentials);
      if (result?.redirecting) return;
      navigate('/');
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (credentials) => {
    setLoading(true);
    clearAlerts();
    try {
      await register(credentials);
      setMessage('Аккаунт создан. Войдите с вашими данными.');
      setActiveTab(TABS.login);
    } catch (err) {
      const status = err.response?.status;
      if (status === 409) {
        setError('Этот email уже зарегистрирован');
      } else {
        setError(getApiErrorMessage(err));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-page__glow auth-page__glow--left" />
      <div className="auth-page__glow auth-page__glow--right" />

      <div className="auth-page__container">
        <header className="auth-page__brand">
          <div className="auth-page__logo">
            <span className="auth-page__logo-mark">V</span>
          </div>
          <h1 className="auth-page__title">vectoVM</h1>
          <p className="auth-page__subtitle">
            Быстрое развёртывание софта на виртуальных машинах
          </p>
        </header>

        <div className="auth-card">
          <div className="auth-card__tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === TABS.login}
              className={`auth-card__tab${activeTab === TABS.login ? ' auth-card__tab--active' : ''}`}
              onClick={() => handleTabChange(TABS.login)}
            >
              Вход
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === TABS.register}
              className={`auth-card__tab${activeTab === TABS.register ? ' auth-card__tab--active' : ''}`}
              onClick={() => handleTabChange(TABS.register)}
            >
              Регистрация
            </button>
          </div>

          {message && <div className="auth-alert auth-alert--success">{message}</div>}
          {error && <div className="auth-alert auth-alert--error">{error}</div>}

          <div className="auth-card__content">
            {activeTab === TABS.login ? (
              <LoginForm onSubmit={handleLogin} loading={loading} />
            ) : (
              <RegisterForm onSubmit={handleRegister} loading={loading} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
