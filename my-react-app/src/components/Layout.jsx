import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const navItems = ['Dashboard', 'Projets', 'Tâches', 'Équipe', 'Profil'];

const navRoutes = {
  'Dashboard': '/dashboard',
  'Projets': '/projets',
  'Tâches': '/taches',
  'Équipe': '/equipe',
  'Profil': '/profil',
};

export default function Layout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem('user') || '{"nom":"Reginia Zangue","role":"Administrateur"}');
  const initiales = user.nom?.split(' ').map(n => n[0]).join('').toUpperCase() || 'RZ';
  const activeNav = Object.keys(navRoutes).find(k => navRoutes[k] === location.pathname) || 'Dashboard';

  const handleNav = (item) => {
    navigate(navRoutes[item]);
    setMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-white overflow-hidden" style={{ fontFamily: "'Outfit', sans-serif" }}>

      {/* Fond noir quand menu ouvert sur mobile */}
      {menuOpen && (
        <div className="fixed inset-0 bg-black/50 z-20 lg:hidden" onClick={() => setMenuOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-30
        w-56 bg-gray-900 flex flex-col py-6 px-4
        transition-transform duration-300
        ${menuOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 flex-shrink-0
      `}>
        <div className="text-xl font-bold text-white mb-8 px-2 tracking-tight">
          Reginia Digital<span className="text-blue-400">.</span>Sol
        </div>
        <nav className="flex flex-col gap-1 flex-1">
          {navItems.map(item => (
            <button
              key={item}
              onClick={() => handleNav(item)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left
                ${activeNav === item ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current flex-shrink-0" />
              {item}
            </button>
          ))}
        </nav>
        <div className="border-t border-gray-700 pt-4">
          <div className="flex items-center gap-3 px-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
              {initiales}
            </div>
            <div>
              <div className="text-sm text-white font-medium leading-tight">{user.nom}</div>
              <div className="text-xs text-gray-400">{user.role}</div>
            </div>
          </div>
          <button onClick={handleLogout} className="w-full text-left px-3 py-2 text-xs text-gray-400 hover:text-red-400 hover:bg-red-900/20 rounded-lg transition-colors">
            Déconnexion
          </button>
        </div>
      </aside>

      {/* Contenu */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Barre hamburger mobile */}
        <div className="lg:hidden bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
          <button onClick={() => setMenuOpen(true)} className="p-2 rounded-lg text-gray-600 hover:bg-gray-100">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div className="text-base font-bold text-gray-900">Reginia Digital<span className="text-blue-500">.</span>Sol</div>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-xs font-bold text-white">
            {initiales}
          </div>
        </div>

        {/* Contenu principal */}
        <main className="flex-1 overflow-y-auto bg-gray-50">
          {children}
        </main>

      </div>
    </div>
  );
}