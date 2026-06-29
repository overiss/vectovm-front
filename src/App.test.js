import { render, screen } from '@testing-library/react';
import AuthPage from './pages/AuthPage/AuthPage';
import { MemoryRouter } from 'react-router-dom';

test('renders auth page with login and register tabs', () => {
  render(
    <MemoryRouter>
      <AuthPage />
    </MemoryRouter>
  );
  expect(screen.getByRole('heading', { name: /vectovm/i })).toBeInTheDocument();
  expect(screen.getByRole('tab', { name: /вход/i })).toBeInTheDocument();
  expect(screen.getByRole('tab', { name: /регистрация/i })).toBeInTheDocument();
});
