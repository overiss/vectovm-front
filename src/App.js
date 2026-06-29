import { BrowserRouter, Navigate, Route, Routes, Link } from 'react-router-dom';
import AuthPage from './pages/AuthPage/AuthPage';
import OAuthCallback from './pages/OAuthCallback/OAuthCallback';
import './App.css';

function HomePage() {
  return (
    <div className="home-page">
      <h1>vectoVM</h1>
      <p>Панель управления — в разработке</p>
      <Link to="/auth">Выйти / Войти</Link>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/oauth/callback" element={<OAuthCallback />} />
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<Navigate to="/auth" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
