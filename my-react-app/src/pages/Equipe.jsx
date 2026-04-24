import { useState } from 'react';
import Layout from '../components/Layout';

const membresInitiaux = [
  { id: 1, nom: 'Reginia Zangue', email: 'reginia@digitalsolutions.cm', role: 'Administrateur', poste: 'Chef de projet', projets: 3, statut: 'En ligne' },
  { id: 2, nom: 'Amina Bello', email: 'amina@digitalsolutions.cm', role: 'Membre', poste: 'Développeur Frontend', projets: 2, statut: 'En ligne' },
  { id: 3, nom: 'Carlos Mendez', email: 'carlos@digitalsolutions.cm', role: 'Membre', poste: 'Développeur Backend', projets: 4, statut: 'Hors ligne' },
  { id: 4, nom: 'Fatima Diallo', email: 'fatima@digitalsolutions.cm', role: 'Membre', poste: 'Designer UI/UX', projets: 2, statut: 'En ligne' },
  { id: 5, nom: 'Kevin Nguyen', email: 'kevin@digitalsolutions.cm', role: 'Membre', poste: 'Chef de projet', projets: 1, statut: 'Hors ligne' },
];

const footerLinks = ['Nous contacter', 'Sécurité', 'Confidentialité', "Conditions d'utilisation", 'Politique anti-spam', 'RGPD'];

export default function Equipe() {
  const [membres, setMembres] = useState(membresInitiaux);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editMembre, setEditMembre] = useState(null);
  const [form, setForm] = useState({ nom: '', email: '', role: 'Membre', poste: '' });
  const [errors, setErrors] = useState({});

  const user = JSON.parse(localStorage.getItem('user') || '{"nom":"Reginia Zangue","role":"Administrateur"}');
  const isAdmin = user.role === 'Administrateur';

  const membresFiltres = membres.filter(m =>
    m.nom.toLowerCase().includes(search.toLowerCase()) ||
    m.email.toLowerCase().includes(search.toLowerCase()) ||
    m.poste.toLowerCase().includes(search.toLowerCase())
  );

  const validate = () => {
    const errs = {};
    if (!form.nom.trim()) errs.nom = 'Le nom est requis.';
    if (!form.email.trim()) errs.email = "L'email est requis.";
    if (!form.poste.trim()) errs.poste = 'Le poste est requis.';
    return errs;
  };

  const openCreate = () => {
    setEditMembre(null);
    setForm({ nom: '', email: '', role: 'Membre', poste: '' });
    setErrors({});
    setShowModal(true);
  };

  const openEdit = (m) => {
    setEditMembre(m);
    setForm({ nom: m.nom, email: m.email, role: m.role, poste: m.poste });
    setErrors({});
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    if (editMembre) {
      setMembres(membres.map(m => m.id === editMembre.id ? { ...m, ...form } : m));
    } else {
      setMembres([...membres, { id: Date.now(), ...form, projets: 0, statut: 'Hors ligne' }]);
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Supprimer ce membre ?')) {
      setMembres(membres.filter(m => m.id !== id));
    }
  };

  const inputClass = (err) =>
    `w-full border rounded-xl px-4 py-3 text-sm text-gray-800 outline-none transition-colors
    ${err ? 'border-red-400' : 'border-gray-200 focus:border-blue-400'}`;

  return (
    <Layout>
      {/* Topbar */}
      <div className="bg-white border-b border-gray-200 px-4 lg:px-8 py-4 flex items-center justify-between sticky top-0 z-10">
        <div>
          <h1 className="text-lg lg:text-xl font-bold text-gray-900 tracking-tight">Équipe</h1>
          <p className="text-xs text-gray-400 mt-0.5">{membres.length} membres au total</p>
        </div>
        {isAdmin && (
          <button onClick={openCreate}
            className="bg-blue-600 hover:bg-blue-700 text-white text-xs lg:text-sm font-semibold px-3 lg:px-5 py-2 lg:py-2.5 rounded-xl transition-colors shadow-sm">
            + Ajouter un membre
          </button>
        )}
      </div>

      <div className="p-4 lg:p-8">

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white border border-gray-200 rounded-2xl p-4 lg:p-5 shadow-sm">
            <div className="text-xs text-gray-400 uppercase tracking-widest mb-2">Total</div>
            <div className="text-3xl font-bold text-gray-900">{membres.length}</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-2xl p-4 lg:p-5 shadow-sm">
            <div className="text-xs text-gray-400 uppercase tracking-widest mb-2">En ligne</div>
            <div className="text-3xl font-bold text-green-600">
              {membres.filter(m => m.statut === 'En ligne').length}
            </div>
          </div>
          <div className="bg-white border border-gray-200 rounded-2xl p-4 lg:p-5 shadow-sm">
            <div className="text-xs text-gray-400 uppercase tracking-widest mb-2">Admins</div>
            <div className="text-3xl font-bold text-blue-600">
              {membres.filter(m => m.role === 'Administrateur').length}
            </div>
          </div>
        </div>

        {/* Recherche */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Rechercher un membre..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-blue-400 transition-colors placeholder-gray-400"
          />
        </div>

        {/* Liste desktop — tableau */}
        <div className="hidden md:block bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="grid grid-cols-12 px-6 py-3 bg-gray-50 border-b border-gray-100 text-xs text-gray-400 uppercase tracking-widest font-medium">
            <div className="col-span-4">Membre</div>
            <div className="col-span-3">Poste</div>
            <div className="col-span-2">Rôle</div>
            <div className="col-span-1">Projets</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>
          {membresFiltres.map((m, i) => (
            <div key={m.id} className={`grid grid-cols-12 items-center px-6 py-4 hover:bg-gray-50 transition-colors ${i < membresFiltres.length - 1 ? 'border-b border-gray-100' : ''}`}>
              <div className="col-span-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                  {m.nom.split(' ').map(n => n[0]).join('').toUpperCase()}
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">{m.nom}</div>
                  <div className="text-xs text-gray-400">{m.email}</div>
                </div>
              </div>
              <div className="col-span-3 text-sm text-gray-600">{m.poste}</div>
              <div className="col-span-2">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${m.role === 'Administrateur' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>
                  {m.role}
                </span>
              </div>
              <div className="col-span-1 flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${m.statut === 'En ligne' ? 'bg-green-500' : 'bg-gray-300'}`} />
                <span className="text-sm font-medium text-gray-900">{m.projets}</span>
              </div>
              <div className="col-span-2 flex justify-end gap-1.5">
                {isAdmin && (
                  <>
                    <button onClick={() => openEdit(m)}
                      className="text-xs px-3 py-1.5 bg-gray-100 hover:bg-blue-100 hover:text-blue-600 text-gray-600 rounded-lg transition-colors font-medium">
                      Modifier
                    </button>
                    <button onClick={() => handleDelete(m.id)}
                      className="text-xs px-3 py-1.5 bg-gray-100 hover:bg-red-100 hover:text-red-600 text-gray-600 rounded-lg transition-colors font-medium">
                      Supprimer
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Liste mobile — cartes */}
        <div className="md:hidden flex flex-col gap-3">
          {membresFiltres.map(m => (
            <div key={m.id} className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
                  {m.nom.split(' ').map(n => n[0]).join('').toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-gray-900">{m.nom}</div>
                  <div className="text-xs text-gray-400 truncate">{m.email}</div>
                </div>
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${m.statut === 'En ligne' ? 'bg-green-500' : 'bg-gray-300'}`} />
              </div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-gray-500">{m.poste}</span>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${m.role === 'Administrateur' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>
                  {m.role}
                </span>
              </div>
              {isAdmin && (
                <div className="flex gap-2 pt-3 border-t border-gray-100">
                  <button onClick={() => openEdit(m)}
                    className="flex-1 text-xs py-2 bg-gray-100 hover:bg-blue-100 hover:text-blue-600 text-gray-600 rounded-lg transition-colors font-medium">
                    Modifier
                  </button>
                  <button onClick={() => handleDelete(m.id)}
                    className="flex-1 text-xs py-2 bg-gray-100 hover:bg-red-100 hover:text-red-600 text-gray-600 rounded-lg transition-colors font-medium">
                    Supprimer
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-5">
              {editMembre ? 'Modifier le membre' : 'Ajouter un membre'}
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">Nom complet</label>
                <input type="text" value={form.nom} onChange={e => setForm({...form, nom: e.target.value})}
                  placeholder="Nom du membre" className={inputClass(errors.nom)} />
                {errors.nom && <p className="text-red-400 text-xs mt-1">{errors.nom}</p>}
              </div>
              <div className="mb-4">
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">Email</label>
                <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                  placeholder="email@digitalsolutions.cm" className={inputClass(errors.email)} />
                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
              </div>
              <div className="mb-4">
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">Poste</label>
                <input type="text" value={form.poste} onChange={e => setForm({...form, poste: e.target.value})}
                  placeholder="Ex: Développeur Frontend" className={inputClass(errors.poste)} />
                {errors.poste && <p className="text-red-400 text-xs mt-1">{errors.poste}</p>}
              </div>
              <div className="mb-6">
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">Rôle</label>
                <select value={form.role} onChange={e => setForm({...form, role: e.target.value})}
                  className="w-full border border-gray-200 focus:border-blue-400 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none transition-colors">
                  <option>Membre</option>
                  <option>Administrateur</option>
                </select>
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setShowModal(false)}
                  className="flex-1 py-3 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors font-medium">
                  Annuler
                </button>
                <button type="submit"
                  className="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors">
                  {editMembre ? 'Enregistrer' : 'Ajouter'}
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