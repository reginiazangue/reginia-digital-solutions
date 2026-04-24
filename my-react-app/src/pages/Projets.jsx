import { useState } from 'react';
import Layout from '../components/Layout';

const projetsInitiaux = [
  { id: 1, titre: 'Refonte Site Web', description: 'Redesign complet du portail client', statut: 'En cours', membres: 5, progress: 68, date: '2026-03-15' },
  { id: 2, titre: 'App Mobile RH', description: 'Gestion des congés et absences', statut: 'Planifié', membres: 3, progress: 22, date: '2026-04-01' },
  { id: 3, titre: 'API Paiement', description: 'Intégration Stripe et facturation', statut: 'Terminé', membres: 4, progress: 100, date: '2026-02-10' },
  { id: 4, titre: 'Dashboard Analytics', description: 'Tableaux de bord temps réel', statut: 'En cours', membres: 2, progress: 45, date: '2026-04-10' },
];

const badgeStyle = {
  'En cours': 'bg-blue-100 text-blue-700',
  'Planifié': 'bg-gray-100 text-gray-600',
  'Terminé':  'bg-green-100 text-green-700',
};

const footerLinks = ['Nous contacter', 'Sécurité', 'Confidentialité', "Conditions d'utilisation", 'Politique anti-spam', 'RGPD'];

export default function Projets() {
  const [projets, setProjets] = useState(projetsInitiaux);
  const [search, setSearch] = useState('');
  const [filtre, setFiltre] = useState('Tous');
  const [showModal, setShowModal] = useState(false);
  const [editProjet, setEditProjet] = useState(null);
  const [form, setForm] = useState({ titre: '', description: '', statut: 'Planifié' });
  const [errors, setErrors] = useState({});

  const user = JSON.parse(localStorage.getItem('user') || '{"nom":"Reginia Zangue","role":"Membre"}');
  const isAdmin = user.role === 'Administrateur';

  const projetsFiltres = projets.filter(p => {
    const matchSearch = p.titre.toLowerCase().includes(search.toLowerCase()) ||
                        p.description.toLowerCase().includes(search.toLowerCase());
    const matchFiltre = filtre === 'Tous' || p.statut === filtre;
    return matchSearch && matchFiltre;
  });

  const validate = () => {
    const errs = {};
    if (!form.titre.trim()) errs.titre = 'Le titre est requis.';
    if (!form.description.trim()) errs.description = 'La description est requise.';
    return errs;
  };

  const openCreate = () => {
    setEditProjet(null);
    setForm({ titre: '', description: '', statut: 'Planifié' });
    setErrors({});
    setShowModal(true);
  };

  const openEdit = (p) => {
    setEditProjet(p);
    setForm({ titre: p.titre, description: p.description, statut: p.statut });
    setErrors({});
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    if (editProjet) {
      setProjets(projets.map(p => p.id === editProjet.id ? { ...p, ...form } : p));
    } else {
      setProjets([...projets, {
        id: Date.now(), ...form, membres: 1, progress: 0,
        date: new Date().toISOString().split('T')[0],
      }]);
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Supprimer ce projet ?')) {
      setProjets(projets.filter(p => p.id !== id));
    }
  };

  return (
    <Layout>
      {/* Topbar */}
      <div className="bg-white border-b border-gray-200 px-4 lg:px-8 py-4 flex items-center justify-between sticky top-0 z-10">
        <div>
          <h1 className="text-lg lg:text-xl font-bold text-gray-900 tracking-tight">Projets</h1>
          <p className="text-xs text-gray-400 mt-0.5">{projets.length} projets au total</p>
        </div>
        {/* Bouton visible pour TOUS */}
        <button
          onClick={openCreate}
          className="bg-blue-600 hover:bg-blue-700 text-white text-xs lg:text-sm font-semibold px-3 lg:px-5 py-2 lg:py-2.5 rounded-xl transition-colors shadow-sm"
        >
          + Nouveau projet
        </button>
      </div>

      <div className="p-4 lg:p-8">

        {/* Recherche + Filtres */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <input
            type="text"
            placeholder="Rechercher un projet..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="flex-1 bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-blue-400 transition-colors placeholder-gray-400"
          />
          <div className="flex gap-2 flex-wrap">
            {['Tous', 'En cours', 'Planifié', 'Terminé'].map(f => (
              <button
                key={f}
                onClick={() => setFiltre(f)}
                className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors whitespace-nowrap
                  ${filtre === f
                    ? 'bg-blue-600 text-white'
                    : 'bg-white border border-gray-200 text-gray-500 hover:border-blue-400 hover:text-blue-600'}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Liste projets */}
        {projetsFiltres.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <div className="text-4xl mb-3">📂</div>
            <p className="text-sm">Aucun projet trouvé</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {projetsFiltres.map(p => (
              <div key={p.id} className="bg-white border border-gray-200 hover:border-blue-400 hover:shadow-md rounded-2xl p-5 transition-all group">
                <div className="flex items-start justify-between mb-2">
                  <div className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">{p.titre}</div>
                  <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold flex-shrink-0 ml-2 ${badgeStyle[p.statut]}`}>
                    {p.statut}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mb-4 leading-relaxed">{p.description}</p>
                <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
                  <span>{p.membres} membres</span>
                  <span className="font-medium text-gray-600">{p.progress}%</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden mb-4">
                  <div className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full" style={{ width: `${p.progress}%` }} />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">{p.date}</span>
                  {/* Modifier/Supprimer — ADMIN SEULEMENT */}
                  {isAdmin && (
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(p)}
                        className="text-xs px-3 py-1.5 bg-gray-100 hover:bg-blue-100 hover:text-blue-600 text-gray-600 rounded-lg transition-colors font-medium">
                        Modifier
                      </button>
                      <button onClick={() => handleDelete(p.id)}
                        className="text-xs px-3 py-1.5 bg-gray-100 hover:bg-red-100 hover:text-red-600 text-gray-600 rounded-lg transition-colors font-medium">
                        Supprimer
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal création/édition */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-5">
              {editProjet ? 'Modifier le projet' : 'Nouveau projet'}
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">Titre</label>
                <input type="text" value={form.titre} onChange={e => setForm({...form, titre: e.target.value})}
                  placeholder="Nom du projet"
                  className={`w-full border rounded-xl px-4 py-3 text-sm text-gray-800 outline-none transition-colors ${errors.titre ? 'border-red-400' : 'border-gray-200 focus:border-blue-400'}`}
                />
                {errors.titre && <p className="text-red-400 text-xs mt-1">{errors.titre}</p>}
              </div>
              <div className="mb-4">
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">Description</label>
                <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})}
                  placeholder="Décrivez le projet..." rows={3}
                  className={`w-full border rounded-xl px-4 py-3 text-sm text-gray-800 outline-none transition-colors resize-none ${errors.description ? 'border-red-400' : 'border-gray-200 focus:border-blue-400'}`}
                />
                {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description}</p>}
              </div>
              <div className="mb-6">
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">Statut</label>
                <select value={form.statut} onChange={e => setForm({...form, statut: e.target.value})}
                  className="w-full border border-gray-200 focus:border-blue-400 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none transition-colors">
                  <option>Planifié</option>
                  <option>En cours</option>
                  <option>Terminé</option>
                </select>
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setShowModal(false)}
                  className="flex-1 py-3 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors font-medium">
                  Annuler
                </button>
                <button type="submit"
                  className="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors">
                  {editProjet ? 'Enregistrer' : 'Créer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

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