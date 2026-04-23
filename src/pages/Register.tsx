import { useState, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button, Input } from '../components';
import { UserRole } from '../types/database';

export function Register() {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    password: '',
    confirmPassword: '',
    role: 'JOUEUR' as UserRole,
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      return;
    }

    if (formData.password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères');
      return;
    }

    setLoading(true);

    try {
      await signUp(formData.email, formData.password, {
        nom: formData.nom,
        prenom: formData.prenom,
        telephone: formData.telephone,
        role: formData.role,
      });
      navigate('/login');
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Une erreur est survenue';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-pitch-black flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-diagonal-stripes opacity-30" />
      <div className="absolute inset-0 bg-pitch-grid bg-pitch-grid opacity-20" />

      <div className="w-full max-w-2xl relative z-10 py-8">
        <div className="text-center mb-8">
          <h1 className="font-display text-6xl text-grass-neon mb-2 tracking-wider">
            FOOTMANAGER
          </h1>
          <p className="text-line-white/60 font-sans">PRO</p>
        </div>

        <div className="glass-card">
          <h2 className="font-display text-3xl text-line-white mb-6">
            CRÉER UN COMPTE
          </h2>

          {error && (
            <div className="mb-6 p-4 rounded bg-ember-orange/10 border border-ember-orange/30">
              <p className="text-ember-orange text-sm font-sans">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                type="text"
                name="prenom"
                label="Prénom"
                placeholder="Jean"
                value={formData.prenom}
                onChange={handleChange}
                required
              />

              <Input
                type="text"
                name="nom"
                label="Nom"
                placeholder="Dupont"
                value={formData.nom}
                onChange={handleChange}
                required
              />
            </div>

            <Input
              type="email"
              name="email"
              label="Email"
              placeholder="votre@email.com"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <Input
              type="tel"
              name="telephone"
              label="Téléphone (optionnel)"
              placeholder="+33 6 12 34 56 78"
              value={formData.telephone}
              onChange={handleChange}
            />

            <div>
              <label className="block text-sm font-sans font-medium text-line-white mb-2">
                Type de compte
              </label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded bg-turf-dark text-line-white border border-white/10 focus:border-grass-neon focus:ring-2 focus:ring-grass-neon/20 focus:outline-none transition-all duration-200"
              >
                <option value="JOUEUR">Joueur</option>
                <option value="RESPONSABLE_CLUB">Responsable de Club</option>
                <option value="GESTIONNAIRE">Gestionnaire de Terrain</option>
                <option value="ARBITRE">Arbitre</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                type="password"
                name="password"
                label="Mot de passe"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <Input
                type="password"
                name="confirmPassword"
                label="Confirmer le mot de passe"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              isLoading={loading}
            >
              CRÉER MON COMPTE
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-line-white/60 font-sans text-sm">
              Déjà un compte ?{' '}
              <Link
                to="/login"
                className="text-grass-neon hover:underline font-bold"
              >
                Se connecter
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
