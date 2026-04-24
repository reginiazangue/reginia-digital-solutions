import { useState } from 'react';
import Layout from '../components/Layout';

const tachesInitiales = [
  { id: 1, titre: 'Créer la maquette UI', description: 'Design des écrans principaux', projet: 'Refonte Site Web', assignee: 'Reginia Zangue', statut: 'Terminé', echeance: '2026-04-10' },
  { id: 2, titre: "Intégrer l'API REST", description: 'Connexion frontend/backend', projet: 'App Mobile RH', assignee: 'Amina Bello', statut: 'En cours', echeance: '2026-04-20' },
  { id: 3, titre: 'Tests unitaires backend', description: 'Couvrir 80% du code', projet: 'API Paiement', assignee: 'Carlos Mendez', statut: 'À faire', echeance: '2026-04-25' },
  { id: 4, titre: 'Déploiement staging', description: 'Mise en ligne environnement test', projet: 'Dashboard Analytics', assignee: 'Reginia Zangue', statut: 'Terminé', echeance: '2026-04-05' },
  { id: 5, titre: 'Rédiger la documentation', description: 'Documenter les endpoints API', projet: 'API Paiement', assignee: 'Amina Bello', statut: 'À faire', echeance: '2026-04-30' },
  { id: 6, titre: 'Optimiser les requêtes SQL', description: 'Améliorer les performances DB', projet: 'Refonte Site Web', assignee: 'Carlos Mendez', statut: 'En cours', echeance: '2026-04-22' },
];

const statutConfig = {
  'À faire':  { bg: 'bg-gray-100',  text: 'text-gray-600',  dot: 'bg-gray-400'  },
  'En cours': { bg: 'bg-blue-100',  text: 'text-blue-700',  dot: 'bg-blue-500'  },
  'Terminé':  { bg: 'bg-green-100', text: 'text-green-700', dot: 'bg-green-500' },
};
const footerLinks = ['Nous contacter', 'Sécurité', 'Confidentialité', "Conditions d'utilisation", 'Politique anti-spam', 'RGPD'];

export default function Taches() {
  const [taches, setTaches] = useState(tachesInitiales);
  const [search, setSearch] = useState('');
  const [filtre, setFiltre] = useState('Tous');
  const [showModal, setShowModal] = useState(false);
  const [editTache, setEditTache] = useState(null);
  const [form, setForm] = useState({
    titre: '', description: '', projet: '', assignee: '', statut: 'À faire', echeance: ''
  });
  const [errors, setErrors] = useState({});

  const user = JSON.parse(localStorage.getItem('user') || '{"nom":"Reginia Zangue","role":"Administrateur"}');
  const isAdmin = user.role === 'Administrateur';

  const tachesFiltrees = taches.filter(t => {
    const matchSearch = t.titre.toLowerCase().includes(search.toLowerCase()) ||
                        t.projet.toLowerCase().includes(search.toLowerCase()) ||
                        t.assignee.toLowerCase().includes(search.toLowerCase());
    const matchFiltre = filtre === 'Tous' || t.statut === filtre;
    return matchSearch && matchFiltre;
  });

  const validate = () => {
    const errs = {};
    if (!form.titre.trim()) errs.titre = 'Le titre est requis.';
    if (!form.projet.trim()) errs.projet = 'Le projet est requis.';
    if (!form.assignee.trim()) errs.assignee = "L'assigné est requis.";
    if (!form.echeance) errs.echeance = "L'échéance est requise.";
    return errs;
  };

  const openCreate = () => {
    setEditTache(null);
    setForm({ titre: '', description: '', projet: '', assignee: '', statut: 'À faire', echeance: '' });
    setErrors({});
    setShowModal(true);
  };

  const openEdit = (t) => {
    setEditTache(t);
    setForm({ titre: t.titre, description: t.description, projet: t.projet, assignee: t.assignee, statut: t.statut, echeance: t.echeance });
    setErrors({});
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    if (editTache) {
      setTaches(taches.map(t => t.id === editTache.id ? { ...t, ...form } : t));
    } else {
      setTaches([...taches, { id: Date.now(), ...form }]);
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Supprimer cette tâche ?')) {
      setTaches(taches.filter(t => t.id !== id));
    }
  };

  const changeStatut = (id, statut) => {
    setTaches(taches.map(t => t.id === id ? { ...t, statut } : t));
  };

  const inputClass = (err) =>
    `w-full border rounded-xl px-4 py-3 text-sm text-gray-800 outline-none transition-colors
    ${err ? 'border-red-400' : 'border-gray-200 focus:border-blue-400'}`;

  return (
    <Layout>
      {/* Topbar */}
      <div className="bg-white border-b border-gray-200 px-4 lg:px-8 py-4 flex items-center justify-between sticky top-0 z-10">
        <div>
          <h1 className="text-lg lg:text-xl font-bold text-gray-900 tracking-tight">Tâches</h1>
          <p className="text-xs text-gray-400 mt-0.5">{taches.length} tâches au total</p>
        </div>
        {isAdmin && (
          <button
            onClick={openCreate}
            className="bg-blue-600 hover:bg-blue-700 text-white text-xs lg:text-sm font-semibold px-3 lg:px-5 py-2 lg:py-2.5 rounded-xl transition-colors shadow-sm"
          >
            + Nouvelle tâche
          </button>
        )}
      </div>

      <div className="p-4 lg:p-8">

        {/* Recherche + Filtres */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <input
            type="text"
            placeholder="Rechercher une tâche, projet, assigné..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="flex-1 bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-blue-400 transition-colors placeholder-gray-400"
          />
          <div className="flex gap-2 flex-wrap">
            {['Tous', 'À faire', 'En cours', 'Terminé'].map(f => (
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

        {/* Stats rapides */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {['À faire', 'En cours', 'Terminé'].map(s => (
            <div key={s} className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3 shadow-sm">
              <div className={`w-3 h-3 rounded-full flex-shrink-0 ${statutConfig[s].dot}`} />
              <div>
                <div className="text-2xl font-bold text-gray-900">
                  {taches.filter(t => t.statut === s).length}
                </div>
                <div className="text-xs text-gray-400">{s}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Liste tâches */}
        {tachesFiltrees.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <div className="text-4xl mb-3">📋</div>
            <p className="text-sm">Aucune tâche trouvée</p>
          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
            {tachesFiltrees.map((t, i) => (
              <div
                key={t.id}
                className={`flex flex-wrap lg:flex-nowrap items-center gap-3 px-4 lg:px-6 py-4 hover:bg-gray-50 transition-colors
                  ${i < tachesFiltrees.length - 1 ? 'border-b border-gray-100' : ''}`}
              >
                {/* Dot statut */}
                <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${statutConfig[t.statut].dot}`} />

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className={`text-sm font-semibold ${t.statut === 'Terminé' ? 'line-through text-gray-400' : 'text-gray-900'}`}>
                    {t.titre}
                  </div>
                  <div className="text-xs text-gray-400 mt-0.5">{t.description}</div>
                </div>

                {/* Projet — caché sur mobile */}
                <span className="hidden md:block text-xs text-gray-500 bg-gray-100 px-2.5 py-1 rounded-lg font-medium">
                  {t.projet}
                </span>

                {/* Assigné — caché sur mobile */}
                <div className="hidden md:flex items-center gap-1.5">
                  <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {t.assignee.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </div>
                  <span className="text-xs text-gray-500">{t.assignee.split(' ')[0]}</span>
                </div>

                {/* Échéance — caché sur mobile */}
                <span className="hidden lg:block text-xs text-gray-400">{t.echeance}</span>

                {/* Statut select */}
                <select
                  value={t.statut}
                  onChange={e => changeStatut(t.id, e.target.value)}
                  className={`text-xs font-semibold px-2.5 py-1 rounded-lg border-0 outline-none cursor-pointer flex-shrink-0
                    ${statutConfig[t.statut].bg} ${statutConfig[t.statut].text}`}
                >
                  <option>À faire</option>
                  <option>En cours</option>
                  <option>Terminé</option>
                </select>

                {/* Actions — admin seulement */}
                {isAdmin && (
                  <div className="flex gap-1.5 flex-shrink-0">
                    <button onClick={() => openEdit(t)}
                      className="text-xs px-3 py-1.5 bg-gray-100 hover:bg-blue-100 hover:text-blue-600 text-gray-600 rounded-lg transition-colors font-medium">
                      Modifier
                    </button>
                    <button onClick={() => handleDelete(t.id)}
                      className="text-xs px-3 py-1.5 bg-gray-100 hover:bg-red-100 hover:text-red-600 text-gray-600 rounded-lg transition-colors font-medium">
                      Supprimer
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 max-h-[90vh] overflow-y-auto">
            <h2 className="text-lg font-bold text-gray-900 mb-5">
              {editTache ? 'Modifier la tâche' : 'Nouvelle tâche'}
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">Titre</label>
                <input type="text" value={form.titre} onChange={e => setForm({...form, titre: e.target.value})}
                  placeholder="Nom de la tâche" className={inputClass(errors.titre)} />
                {errors.titre && <p className="text-red-400 text-xs mt-1">{errors.titre}</p>}
              </div>
              <div className="mb-4">
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">Description</label>
                <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})}
                  placeholder="Décrivez la tâche..." rows={2}
                  className="w-full border border-gray-200 focus:border-blue-400 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none resize-none transition-colors" />
              </div>
              <div className="mb-4">
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">Projet</label>
                <input type="text" value={form.projet} onChange={e => setForm({...form, projet: e.target.value})}
                  placeholder="Nom du projet" className={inputClass(errors.projet)} />
                {errors.projet && <p className="text-red-400 text-xs mt-1">{errors.projet}</p>}
              </div>
              <div className="mb-4">
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">Assigné à</label>
                <input type="text" value={form.assignee} onChange={e => setForm({...form, assignee: e.target.value})}
                  placeholder="Nom du membre" className={inputClass(errors.assignee)} />
                {errors.assignee && <p className="text-red-400 text-xs mt-1">{errors.assignee}</p>}
              </div>
              <div className="mb-4">
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">Statut</label>
                <select value={form.statut} onChange={e => setForm({...form, statut: e.target.value})}
                  className="w-full border border-gray-200 focus:border-blue-400 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none transition-colors">
                  <option>À faire</option>
                  <option>En cours</option>
                  <option>Terminé</option>
                </select>
              </div>
              <div className="mb-6">
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">Échéance</label>
                <input type="date" value={form.echeance} onChange={e => setForm({...form, echeance: e.target.value})}
                  className={inputClass(errors.echeance)} />
                {errors.echeance && <p className="text-red-400 text-xs mt-1">{errors.echeance}</p>}
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setShowModal(false)}
                  className="flex-1 py-3 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors font-medium">
                  Annuler
                </button>
                <button type="submit"
                  className="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors">
                  {editTache ? 'Enregistrer' : 'Créer'}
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