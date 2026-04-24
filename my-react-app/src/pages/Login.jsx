import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.email) errs.email = "L'email est requis.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Format d'email invalide.";
    if (!form.password) errs.password = "Le mot de passe est requis.";
    else if (form.password.length < 6)
      errs.password = "Minimum 6 caractères.";
    return errs;
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const errs = validate();
  if (Object.keys(errs).length > 0) {
    setErrors(errs);
    return;
  }

  setLoading(true);

  try {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    });

    const data = await res.json();

    console.log("LOGIN RESPONSE:", data);

    if (!res.ok) {
      setErrors({ api: data.message || "Erreur de connexion" });
      setLoading(false);
      return;
    }

    // 🔐 stockage sécurisé
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    setLoading(false);
    navigate("/dashboard");

  } catch (error) {
    setErrors({ api: "Erreur serveur" });
    setLoading(false);
  }
};
  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl p-8">

        <h1 className="text-2xl font-bold text-white mb-1">Reginia Digital<span className="text-violet-500">.</span>Solutions</h1>
        <p className="text-gray-500 text-sm mb-8">Plateforme de gestion de projets collaboratifs</p>

        {errors.api && (
          <div className="bg-red-900/30 border border-red-700 text-red-400 text-sm rounded-lg px-4 py-3 mb-4">
            {errors.api}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-4">
            <label className="block text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">
              Adresse email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={e => setForm({...form, email: e.target.value})}
              placeholder="vous@example.com"
              className={`w-full bg-gray-950 border rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors
                ${errors.email ? 'border-red-500' : 'border-gray-700 focus:border-violet-500'}`}
            />
            {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
          </div>

          <div className="mb-2">
            <label className="block text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">
              Mot de passe
            </label>
            <input
              type="password"
              value={form.password}
              onChange={e => setForm({...form, password: e.target.value})}
              placeholder="••••••••"
              className={`w-full bg-gray-950 border rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors
                ${errors.password ? 'border-red-500' : 'border-gray-700 focus:border-violet-500'}`}
            />
            {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
          </div>

          <div className="text-right mb-6">
            <a href="#" className="text-violet-400 text-xs hover:underline">Mot de passe oublié ?</a>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-violet-600 hover:bg-violet-700 disabled:bg-gray-700 disabled:text-gray-500 text-white font-medium py-3 rounded-xl transition-colors text-sm"
          >
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm mt-6">
          Pas encore de compte ?{' '}
          <Link to="/register" className="text-violet-400 font-medium hover:underline">
            Créer un compte
          </Link>
        </p>
      </div>
    </div>
  );
}