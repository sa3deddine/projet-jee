import { useState, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button, Input } from '../components';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await signIn(email, password);
      navigate('/');
    } catch (err) {
      setError('Email ou mot de passe incorrect');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-pitch-black flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-diagonal-stripes opacity-30" />
      <div className="absolute inset-0 bg-pitch-grid bg-pitch-grid opacity-20" />

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <h1 className="font-display text-6xl text-grass-neon mb-2 tracking-wider">
            FOOTMANAGER
          </h1>
          <p className="text-line-white/60 font-sans">PRO</p>
        </div>

        <div className="glass-card">
          <h2 className="font-display text-3xl text-line-white mb-6">
            CONNEXION
          </h2>

          {error && (
            <div className="mb-6 p-4 rounded bg-ember-orange/10 border border-ember-orange/30">
              <p className="text-ember-orange text-sm font-sans">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              type="email"
              label="Email"
              placeholder="votre@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              type="password"
              label="Mot de passe"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              isLoading={loading}
            >
              SE CONNECTER
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-line-white/60 font-sans text-sm">
              Pas encore de compte ?{' '}
              <Link
                to="/register"
                className="text-grass-neon hover:underline font-bold"
              >
                Créer un compte
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
