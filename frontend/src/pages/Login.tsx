import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [infoMessage, setInfoMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setInfoMessage('');

    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    if (password.trim().length < 4) {
      setError('Password must be at least 4 characters long.');
      return;
    }

    setError('');
    // Simulated login: redirect directly to the movie catalogue
    navigate('/movies');
  };

  const handleRegisterPlaceholder = () => {
    setError('');
    setInfoMessage('Registration is a placeholder for now. Use any valid email & password to log in.');
  };

  return (
    <main className="page page-center">
      <div className="card auth-card">
        <h1 className="page-title">Sign In</h1>
        <p className="page-subtitle">
          Book your seats for the latest blockbusters.
        </p>

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && <p className="alert alert-error">{error}</p>}
          {infoMessage && <p className="alert alert-info">{infoMessage}</p>}

          <button type="submit" className="btn btn-primary btn-full">
            Login
          </button>
        </form>

        <p className="auth-footer">
          Don&apos;t have an account?{' '}
          <button
            type="button"
            className="link-button"
            onClick={handleRegisterPlaceholder}
          >
            Register
          </button>
        </p>
      </div>
    </main>
  );
}