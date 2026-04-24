import { useState } from 'react';
import Layout from '../components/Layout';
const footerLinks = ['Nous contacter', 'Sécurité', 'Confidentialité', "Conditions d'utilisation", 'Politique anti-spam', 'RGPD'];

export default function Profil() {
  const user = JSON.parse(localStorage.getItem('user') || '{"nom":"Reginia Zangue","role":"Administrateur"}');
  const initiales = user.nom?.split(' ').map(n => n[0]).join('').toUpperCase() || 'RZ';
  const isAdmin = user.role === 'Administrateur';

  const [form, setForm] = useState({
    nom: user.nom || '',
    email: user.email || 'reginia@digitalsolutions.cm',
    telephone: user.telephone || '+237 6XX XXX XXX',
    poste: user.poste || 'Chef de projet',
  });
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem('user', JSON.stringify({ ...user, ...form }));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <Layout>
      {/* Topbar */}
      <div className="bg-white border-b border-gray-200 px-4 lg:px-8 py-4 sticky top-0 z-10">
        <h1 className="text-lg lg:text-xl font-bold text-gray-900 tracking-tight">Mon profil</h1>
        <p className="text-xs text-gray-400 mt-0.5">Gérez vos informations personnelles</p>
      </div>

      <div className="p-4 lg:p-8 max-w-2xl">

        {/* Avatar */}
        <div className="bg-white border border-gray-200 rounded-2xl p-5 lg:p-6 mb-6 shadow-sm">
          <div className="flex items-center gap-4 lg:gap-5">
            <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-xl lg:text-2xl font-bold text-white flex-shrink-0">
              {initiales}
            </div>
            <div>
              <div className="text-lg lg:text-xl font-bold text-gray-900">{user.nom}</div>
              <div className="text-sm text-gray-500 mt-0.5">{form.email}</div>
              <span className={`inline-block mt-2 text-xs font-semibold px-3 py-1 rounded-full
                ${isAdmin ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>
                {user.role}
              </span>
            </div>
          </div>
        </div>

        {/* Badge admin */}
        {isAdmin && (
          <div className="bg-blue-50 border border-blue-200 rounded-2xl px-4 lg:px-5 py-3 mb-6 flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />
            <p className="text-sm text-blue-700 font-medium">
              Vous êtes administrateur — vous pouvez modifier et supprimer tous les projets et tâches.
            </p>
          </div>
        )}

        {/* Formulaire */}
        <div className="bg-white border border-gray-200 rounded-2xl p-5 lg:p-6 shadow-sm">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-5">
            Informations personnelles
          </h2>

          {saved && (
            <div className="bg-green-50 border border-green-200 text-green-700 text-sm rounded-xl px-4 py-3 mb-5">
              Profil mis à jour avec succès !
            </div>
          )}

          <form onSubmit={handleSave}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">Nom complet</label>
                <input
                  type="text"
                  value={form.nom}
                  onChange={e => setForm({...form, nom: e.target.value})}
                  className="w-full border border-gray-200 focus:border-blue-400 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">Téléphone</label>
                <input
                  type="text"
                  value={form.telephone}
                  onChange={e => setForm({...form, telephone: e.target.value})}
                  className="w-full border border-gray-200 focus:border-blue-400 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none transition-colors"
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={e => setForm({...form, email: e.target.value})}
                className="w-full border border-gray-200 focus:border-blue-400 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none transition-colors"
              />
            </div>

            <div className="mb-4">
              <label className="block text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">Poste</label>
              <input
                type="text"
                value={form.poste}
                onChange={e => setForm({...form, poste: e.target.value})}
                className="w-full border border-gray-200 focus:border-blue-400 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none transition-colors"
              />
            </div>

            <div className="mb-6">
              <label className="block text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">Rôle</label>
              <input
                type="text"
                value={user.role}
                disabled
                className="w-full border border-gray-100 rounded-xl px-4 py-3 text-sm text-gray-400 bg-gray-50 cursor-not-allowed"
              />
              <p className="text-xs text-gray-400 mt-1">Le rôle ne peut pas être modifié ici.</p>
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              Sauvegarder les modifications
            </button>
          </form>
        </div>

        {/* Zone danger admin */}
        {isAdmin && (
          <div className="bg-white border border-red-200 rounded-2xl p-5 lg:p-6 mt-6 shadow-sm">
            <h2 className="text-sm font-bold text-red-600 uppercase tracking-widest mb-2">
              Zone dangereuse
            </h2>
            <p className="text-xs text-gray-400 mb-4">
              Ces actions sont irréversibles. Réservées aux administrateurs.
            </p>
            <button
              onClick={() => {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                window.location.href = '/login';
              }}
              className="text-sm text-red-500 hover:text-red-700 border border-red-200 hover:bg-red-50 px-5 py-2.5 rounded-xl transition-colors font-medium"
            >
              Déconnexion forcée
            </button>
          </div>
        )}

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