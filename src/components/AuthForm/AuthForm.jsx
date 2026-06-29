import { useState } from 'react';
import './AuthForm.css';

function FormField({ id, label, type = 'text', value, onChange, error, autoComplete, placeholder }) {
  return (
    <div className={`form-field${error ? ' form-field--error' : ''}`}>
      <label htmlFor={id} className="form-field__label">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        className="form-field__input"
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        placeholder={placeholder}
      />
      {error && <span className="form-field__error">{error}</span>}
    </div>
  );
}

export function LoginForm({ onSubmit, loading }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!email.trim()) nextErrors.email = 'Введите email';
    if (!password) nextErrors.password = 'Введите пароль';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onSubmit({ email: email.trim(), password });
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      <FormField
        id="login-email"
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={errors.email}
        autoComplete="email"
        placeholder="you@example.com"
      />
      <FormField
        id="login-password"
        label="Пароль"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={errors.password}
        autoComplete="current-password"
        placeholder="••••••••"
      />
      <button type="submit" className="auth-form__submit" disabled={loading}>
        {loading ? 'Вход…' : 'Войти'}
      </button>
    </form>
  );
}

export function RegisterForm({ onSubmit, loading }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!email.trim()) {
      nextErrors.email = 'Введите email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Некорректный email';
    }

    if (!password) {
      nextErrors.password = 'Введите пароль';
    } else if (password.length < 8) {
      nextErrors.password = 'Пароль должен содержать минимум 8 символов';
    }

    if (!confirmPassword) {
      nextErrors.confirmPassword = 'Подтвердите пароль';
    } else if (password !== confirmPassword) {
      nextErrors.confirmPassword = 'Пароли не совпадают';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSubmit({ email: email.trim(), password });
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      <FormField
        id="register-email"
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={errors.email}
        autoComplete="email"
        placeholder="you@example.com"
      />
      <FormField
        id="register-password"
        label="Пароль"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={errors.password}
        autoComplete="new-password"
        placeholder="Минимум 8 символов"
      />
      <FormField
        id="register-confirm-password"
        label="Подтверждение пароля"
        type="password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        error={errors.confirmPassword}
        autoComplete="new-password"
        placeholder="Повторите пароль"
      />
      <button type="submit" className="auth-form__submit" disabled={loading}>
        {loading ? 'Регистрация…' : 'Создать аккаунт'}
      </button>
    </form>
  );
}
