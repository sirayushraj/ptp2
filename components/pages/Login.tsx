import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../../context';
import { useTheme } from '../../context/themeContext';
import Card from '../shared/Card';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { dispatch } = useData();
  const { themeConfig } = useTheme();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'Admin1234' && password === 'password') {
      setError('');
      dispatch({ type: 'LOGIN' });
      // Redirect to onboarding instead of dashboard
      navigate('/onboarding');
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="min-h-screen w-full relative text-text-primary flex items-center justify-center p-4">
      {/* Theme-specific Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          ...themeConfig.backgroundStyle,
          backgroundAttachment: 'fixed', // Ensure background doesn't scroll
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover'
        }}
      />
      <div className="relative z-10 w-full max-w-sm animate-fade-in-up">
        <h1 className="text-4xl font-bold text-center mb-8 text-text-primary">FinTrack Pro</h1>
        <Card className="bg-white/50 backdrop-blur-xl">
          <form onSubmit={handleLogin} className="space-y-6">
            <h2 className="text-2xl font-bold text-center text-text-primary">Welcome</h2>
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-text-secondary mb-1">
                Username
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-white/10 border border-border rounded-lg px-3 py-2 text-text-primary focus:ring-accent focus:border-accent outline-none transition-all"
                required
              />
            </div>
            <div>
              <label htmlFor="password"className="block text-sm font-medium text-text-secondary mb-1">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/10 border border-border rounded-lg px-3 py-2 text-text-primary focus:ring-accent focus:border-accent outline-none transition-all"
                required
              />
            </div>
            {error && <p className="text-danger text-sm text-center">{error}</p>}
            <div className="pt-2">
              <button type="submit" className="w-full bg-accent text-white font-bold py-2.5 px-6 rounded-lg hover:bg-accent/80 transition-all transform hover:scale-105 shadow-lg hover:shadow-accent/50">
                Login
              </button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Login;