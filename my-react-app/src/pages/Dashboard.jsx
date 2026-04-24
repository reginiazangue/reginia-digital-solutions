import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

const stats = [
  { label: 'Projets actifs', value: '8', sub: '+2 ce mois' },
  { label: 'Tâches en cours', value: '24', sub: '6 en retard' },
  { label: 'Membres', value: '12', sub: '3 en ligne' },
];

const projets = [
  { nom: 'Refonte Site Web', desc: 'Redesign complet du portail client', statut: 'En cours', membres: 5, progress: 68 },
  { nom: 'App Mobile RH', desc: 'Gestion des congés et absences', statut: 'Planifié', membres: 3, progress: 22 },
  { nom: 'API Paiement', desc: 'Intégration Stripe et facturation', statut: 'Terminé', membres: 4, progress: 100 },
  { nom: 'Dashboard Analytics', desc: 'Tableaux de bord temps réel', statut: 'En cours', membres: 2, progress: 45 },
];

const taches = [
  { nom: 'Créer la maquette UI', projet: 'refonte-site', done: true },
  { nom: "Intégrer l'API REST", projet: 'app-mobile-rh', done: false },
  { nom: 'Tests unitaires backend', projet: 'api-paiement', done: false },
  { nom: 'Déploiement staging', projet: 'dashboard-analytics', done: true },
];

const badgeStyle = {
  'En cours': 'bg-blue-100 text-blue-700',
  'Planifié': 'bg-gray-100 text-gray-600',
  'Terminé':  'bg-green-100 text-green-700',
};

const footerLinks = ['Nous contacter', 'Sécurité', 'Confidentialité', "Conditions d'utilisation", 'Politique anti-spam', 'RGPD'];

export default function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{"nom":"Reginia Zangue","role":"Membre"}');
  const today = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const fadeIn = (delay = 0) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(20px)',
    transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
  });

  return (
    <Layout>
      {/* Topbar */}
      <div className="bg-white border-b border-gray-200 px-4 lg:px-8 py-4 flex items-center justify-between sticky top-0 z-10">
        <div>
          <h1 className="text-lg lg:text-xl font-bold text-gray-900 tracking-tight">
            Bonjour, {user.nom?.split(' ')[0]} 👋
          </h1>
          <p className="text-xs text-gray-400 mt-0.5 capitalize hidden lg:block">{today}</p>
        </div>
        <button
          onClick={() => navigate('/projets')}
          className="bg-blue-600 hover:bg-blue-700 text-white text-xs lg:text-sm font-semibold px-3 lg:px-5 py-2 lg:py-2.5 rounded-xl transition-colors shadow-sm"
        >
          + Nouveau projet
        </button>
      </div>

      <div className="p-4 lg:p-8">

        {/* Texte de présentation — fond blanc avec effet */}
        <div style={fadeIn(0.1)} className="mb-8 bg-white border border-gray-200 rounded-2xl p-6 lg:p-8 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-xs text-blue-600 font-semibold uppercase tracking-widest">Plateforme active</span>
          </div>
          <h2 style={fadeIn(0.2)} className="text-xl lg:text-2xl font-bold text-gray-900 mb-2 tracking-tight">
            Bienvenue sur <span className="text-blue-600">Reginia Digital Solutions</span>
          </h2>
          <p style={fadeIn(0.3)} className="text-sm text-gray-500 leading-relaxed max-w-2xl mb-5">
            Votre espace centralisé pour piloter les projets, coordonner les équipes et suivre l'avancement des tâches. Gérez vos projets collaboratifs avec efficacité depuis Douala, Cameroun.
          </p>
          <div className="flex flex-wrap gap-3">
            {[
              { icon: '🚀', label: 'Projets gérés', value: '8' },
              { icon: '✅', label: 'Tâches complétées', value: '12' },
              { icon: '👥', label: 'Membres actifs', value: '5' },
              { icon: '📍', label: 'Localisation', value: 'Douala' },
            ].map((item, i) => (
              <div
                key={i}
                style={fadeIn(0.4 + i * 0.1)}
                className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5"
              >
                <span className="text-base">{item.icon}</span>
                <div>
                  <div className="text-xs text-gray-400">{item.label}</div>
                  <div className="text-sm font-bold text-gray-900">{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div style={fadeIn(0.5)} className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {stats.map(s => (
            <div key={s.label} className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
              <div className="text-xs text-gray-400 uppercase tracking-widest font-medium mb-3">{s.label}</div>
              <div className="text-4xl font-bold text-gray-900 tracking-tight leading-none">{s.value}</div>
              <div className="text-xs text-blue-600 font-medium mt-2">{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Projets */}
        <h2 style={fadeIn(0.6)} className="text-xs text-gray-400 uppercase tracking-widest font-semibold mb-4">Projets récents</h2>
        <div style={fadeIn(0.65)} className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
          {projets.map(p => (
            <div key={p.nom} className="bg-white border border-gray-200 hover:border-blue-400 hover:shadow-md rounded-2xl p-5 cursor-pointer transition-all group">
              <div className="flex items-start justify-between mb-2">
                <div className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">{p.nom}</div>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${badgeStyle[p.statut]}`}>{p.statut}</span>
              </div>
              <p className="text-xs text-gray-500 mb-4 leading-relaxed">{p.desc}</p>
              <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
                <span>{p.membres} membres</span>
                <span className="font-medium text-gray-600">{p.progress}%</span>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full" style={{ width: `${p.progress}%` }} />
              </div>
            </div>
          ))}
        </div>

        {/* Tâches */}
        <h2 style={fadeIn(0.7)} className="text-xs text-gray-400 uppercase tracking-widest font-semibold mb-4">Tâches récentes</h2>
        <div style={fadeIn(0.75)} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
          {taches.map((t, i) => (
            <div key={i} className={`flex items-center gap-4 px-4 lg:px-6 py-4 text-sm hover:bg-gray-50 transition-colors ${i < taches.length - 1 ? 'border-b border-gray-100' : ''}`}>
              <div className={`w-4 h-4 rounded flex-shrink-0 border-2 flex items-center justify-center ${t.done ? 'bg-blue-600 border-blue-600' : 'border-gray-300'}`}>
                {t.done && (
                  <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 10 10">
                    <path d="M1.5 5l2.5 2.5 4.5-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </div>
              <span className={`flex-1 font-medium ${t.done ? 'line-through text-gray-300' : 'text-gray-800'}`}>{t.nom}</span>
              <span className="text-xs text-gray-400 font-mono bg-gray-100 px-2 py-0.5 rounded-lg hidden sm:block">{t.projet}</span>
            </div>
          ))}
        </div>

      </div>

      {/* Footer */}
      <footer className="bg-gray-900 px-4 lg:px-8 pt-6 pb-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 pb-4 border-b border-gray-700">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-xs text-gray-400">
            <div className="text-base font-bold text-white">
              Reginia Digital<span className="text-blue-400">.</span>Sol
            </div>
            <span className="hidden sm:block text-gray-600">|</span>
            <span className="flex items-center gap-1.5">📧 reginia@digitalsolutions.cm</span>
            <span className="flex items-center gap-1.5">📞 +237 651 689 445</span>
            <span className="flex items-center gap-1.5">📍 Douala, Cameroun</span>
          </div>
          <div className="flex items-center gap-3">
            <a href="#" className="w-8 h-8 rounded-lg bg-gray-800 hover:bg-blue-600 flex items-center justify-center text-gray-400 hover:text-white transition-colors text-xs font-bold">in</a>
            <a href="#" className="w-8 h-8 rounded-lg bg-gray-800 hover:bg-blue-500 flex items-center justify-center text-gray-400 hover:text-white transition-colors text-xs font-bold">𝕏</a>
            <a href="#" className="w-8 h-8 rounded-lg bg-gray-800 hover:bg-red-600 flex items-center justify-center text-gray-400 hover:text-white transition-colors text-xs font-bold">▶</a>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 py-3 border-b border-gray-700">
          {footerLinks.map(link => (
            <a key={link} href="#" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">{link}</a>
          ))}
        </div>
        <div className="pt-3 text-center text-xs text-gray-500">
          © 2026 Digital Solutions — Douala, Cameroun. Tous droits réservés.
        </div>
      </footer>

    </Layout>
  );
}