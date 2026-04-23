import { Link } from 'react-router-dom';
import { Search, MapPin, Calendar, TrendingUp } from 'lucide-react';
import { Button, LiveBadge, GlassCard, ScoreCounter } from '../components';
import { useState } from 'react';

export function Landing() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-pitch-black">
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-diagonal-stripes opacity-20" />
        <div className="absolute inset-0 bg-pitch-grid bg-pitch-grid opacity-10" />

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pitch-black/50 to-pitch-black" />

        <div className="absolute top-6 right-6 z-20">
          <Link to="/login">
            <Button variant="secondary" size="md">
              SIGN IN
            </Button>
          </Link>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <h1 className="font-display text-8xl md:text-9xl text-grass-neon mb-4 tracking-wider animate-count-up">
              Allians Arena 
            </h1>
            <p className="font-display text-4xl md:text-5xl text-line-white/80 mb-6">
              Football time 
            </p>
            <p className="text-xl text-line-white/60 font-sans max-w-2xl mx-auto mb-12">
              La plateforme premium de gestion de terrains et tournois de football.
              Performance. Données. Résultats.
            </p>

            <div className="max-w-3xl mx-auto mb-16">
              <div className="glass-card p-3 flex gap-3">
                <div className="flex-1 flex items-center gap-3 bg-pitch-black/50 rounded px-4">
                  <Search className="w-5 h-5 text-grass-neon" />
                  <input
                    type="text"
                    placeholder="Rechercher un terrain, une ville..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 bg-transparent text-line-white placeholder:text-gray-500 outline-none py-3 font-sans"
                  />
                </div>
                <Link to="/terrains">
                  <Button variant="primary" size="lg">
                    RECHERCHER
                  </Button>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <GlassCard className="text-center">
                <ScoreCounter
                  value={2400}
                  suffix="+"
                  className="text-5xl text-grass-neon block mb-2"
                />
                <p className="text-line-white/60 text-sm font-sans">Terrains</p>
              </GlassCard>

              <GlassCard className="text-center">
                <ScoreCounter
                  value={150}
                  suffix="+"
                  className="text-5xl text-grass-neon block mb-2"
                />
                <p className="text-line-white/60 text-sm font-sans">Tournois</p>
              </GlassCard>

              <GlassCard className="text-center">
                <ScoreCounter
                  value={48000}
                  suffix="+"
                  className="text-5xl text-grass-neon block mb-2"
                />
                <p className="text-line-white/60 text-sm font-sans">Réservations</p>
              </GlassCard>

              <GlassCard className="text-center">
                <ScoreCounter
                  value={87}
                  suffix="%"
                  className="text-5xl text-grass-neon block mb-2"
                />
                <p className="text-line-white/60 text-sm font-sans">Satisfaction</p>
              </GlassCard>
            </div>
          </div>
        </div>
      </div>

      <section className="py-20 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <LiveBadge />
            <h2 className="font-display text-4xl text-line-white">
              TOURNOIS EN DIRECT
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <GlassCard key={i} hover>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-display text-2xl text-line-white mb-1">
                      COUPE ELITE {i}
                    </h3>
                    <p className="text-line-white/60 text-sm font-sans">Phase de groupes</p>
                  </div>
                  <LiveBadge text="LIVE" />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between py-3 border-b border-white/10">
                    <span className="font-sans text-line-white">Équipe Alpha</span>
                    <span className="font-mono text-2xl font-bold text-grass-neon">
                      {i + 1}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <span className="font-sans text-line-white">Équipe Beta</span>
                    <span className="font-mono text-2xl font-bold text-grass-neon">
                      {i}
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-white/10">
                  <p className="text-line-white/40 text-xs font-mono">
                    75' • Stade Municipal
                  </p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-turf-dark/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-4xl text-line-white text-center mb-12">
            POURQUOI FOOTMANAGER PRO ?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <GlassCard>
              <div className="w-12 h-12 bg-grass-neon/20 rounded-lg flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-grass-neon" />
              </div>
              <h3 className="font-display text-2xl text-line-white mb-3">
                TERRAINS PREMIUM
              </h3>
              <p className="text-line-white/60 font-sans leading-relaxed">
                Accédez aux meilleurs terrains de votre région. Gazon naturel, synthétique
                ou salle, trouvez le terrain parfait pour votre match.
              </p>
            </GlassCard>

            <GlassCard>
              <div className="w-12 h-12 bg-grass-neon/20 rounded-lg flex items-center justify-center mb-4">
                <Calendar className="w-6 h-6 text-grass-neon" />
              </div>
              <h3 className="font-display text-2xl text-line-white mb-3">
                RÉSERVATION INSTANTANÉE
              </h3>
              <p className="text-line-white/60 font-sans leading-relaxed">
                Réservez votre créneau en quelques clics. Paiement sécurisé et confirmation
                immédiate par code unique.
              </p>
            </GlassCard>

            <GlassCard>
              <div className="w-12 h-12 bg-grass-neon/20 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-grass-neon" />
              </div>
              <h3 className="font-display text-2xl text-line-white mb-3">
                TOURNOIS & STATS
              </h3>
              <p className="text-line-white/60 font-sans leading-relaxed">
                Organisez des tournois professionnels avec gestion automatique des
                groupes, brackets et statistiques en temps réel.
              </p>
            </GlassCard>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-5xl text-line-white mb-6">
            PRÊT À COMMENCER ?
          </h2>
          <p className="text-xl text-line-white/60 font-sans mb-8">
            Rejoignez des milliers de joueurs et gestionnaires qui font confiance à
            FootManager Pro
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/register">
              <Button variant="primary" size="lg">
                CRÉER UN COMPTE
              </Button>
            </Link>
            <Link to="/terrains">
              <Button variant="secondary" size="lg">
                EXPLORER LES TERRAINS
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <footer className="py-12 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-display text-2xl text-grass-neon mb-4">
                FOOTMANAGER
              </h3>
              <p className="text-line-white/60 font-sans text-sm">
                La plateforme de référence pour la gestion de terrains et tournois de
                football.
              </p>
            </div>

            <div>
              <h4 className="font-sans font-bold text-line-white mb-4">Plateforme</h4>
              <ul className="space-y-2">
                <li>
                  <Link
                    to="/terrains"
                    className="text-line-white/60 hover:text-grass-neon transition-colors font-sans text-sm"
                  >
                    Terrains
                  </Link>
                </li>
                <li>
                  <Link
                    to="/tournois"
                    className="text-line-white/60 hover:text-grass-neon transition-colors font-sans text-sm"
                  >
                    Tournois
                  </Link>
                </li>
                <li>
                  <Link
                    to="/dashboard"
                    className="text-line-white/60 hover:text-grass-neon transition-colors font-sans text-sm"
                  >
                    Dashboard
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-sans font-bold text-line-white mb-4">Entreprise</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-line-white/60 hover:text-grass-neon transition-colors font-sans text-sm"
                  >
                    À propos
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-line-white/60 hover:text-grass-neon transition-colors font-sans text-sm"
                  >
                    Contact
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-line-white/60 hover:text-grass-neon transition-colors font-sans text-sm"
                  >
                    Carrières
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-sans font-bold text-line-white mb-4">Légal</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-line-white/60 hover:text-grass-neon transition-colors font-sans text-sm"
                  >
                    Confidentialité
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-line-white/60 hover:text-grass-neon transition-colors font-sans text-sm"
                  >
                    CGU
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-line-white/60 hover:text-grass-neon transition-colors font-sans text-sm"
                  >
                    Mentions légales
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 text-center">
            <p className="text-line-white/40 font-sans text-sm">
              © 2026 FootManager Pro. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
