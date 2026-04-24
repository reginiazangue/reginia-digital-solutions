import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nom: "",
    email: "",
    password: "",
    confirm: "",
    role: "membre",
    adminCode: ""
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // ================= VALIDATION =================
  const validate = () => {
    const errs = {};

    if (!form.nom.trim()) errs.nom = "Le nom est obligatoire";

    if (!form.email) errs.email = "L'email est obligatoire";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Email invalide";

    if (!form.password)
      errs.password = "Le mot de passe est obligatoire";
    else if (form.password.length < 6)
      errs.password = "Minimum 6 caractères";

    if (!form.confirm)
      errs.confirm = "Confirmation obligatoire";
    else if (form.confirm !== form.password)
      errs.confirm = "Les mots de passe ne correspondent pas";

    if (form.role === "admin" && !form.adminCode)
      errs.adminCode = "Code admin obligatoire";

    return errs;
  };

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (!res.ok) {
        setErrors({ api: data.message });
        setLoading(false);
        return;
      }

      setLoading(false);
      navigate("/login");

    } catch (err) {
      setErrors({ api: "Erreur serveur" });
      setLoading(false);
    }
  };

  // ================= UI =================
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white">

      <form onSubmit={handleSubmit} className="bg-gray-900 p-6 rounded-xl w-96">

        <h1 className="text-xl mb-4">Créer un compte</h1>

        {errors.api && (
          <p className="text-red-500 mb-2">{errors.api}</p>
        )}

        {/* NOM */}
        <input
          placeholder="Nom complet"
          className="w-full p-2 mb-1 bg-gray-800"
          onChange={(e) =>
            setForm({ ...form, nom: e.target.value })
          }
        />
        {errors.nom && (
          <p className="text-red-500 text-sm">{errors.nom}</p>
        )}

        {/* EMAIL */}
        <input
          placeholder="Email"
          className="w-full p-2 mb-1 bg-gray-800"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email}</p>
        )}

        {/* ROLE */}
        <select
          className="w-full p-2 mb-2 bg-gray-800"
          value={form.role}
          onChange={(e) =>
            setForm({ ...form, role: e.target.value })
          }
        >
          <option value="membre">Membre</option>
          <option value="admin">Administrateur</option>
        </select>

        {/* ADMIN CODE */}
        {form.role === "admin" && (
          <>
            <input
              placeholder="Code administrateur"
              className="w-full p-2 mb-1 bg-gray-800"
              onChange={(e) =>
                setForm({ ...form, adminCode: e.target.value })
              }
            />
            {errors.adminCode && (
              <p className="text-red-500 text-sm">
                {errors.adminCode}
              </p>
            )}
          </>
        )}

        {/* PASSWORD */}
        <input
          type="password"
          placeholder="Mot de passe"
          className="w-full p-2 mb-1 bg-gray-800"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />
        {errors.password && (
          <p className="text-red-500 text-sm">{errors.password}</p>
        )}

        {/* CONFIRM */}
        <input
          type="password"
          placeholder="Confirmer mot de passe"
          className="w-full p-2 mb-2 bg-gray-800"
          onChange={(e) =>
            setForm({ ...form, confirm: e.target.value })
          }
        />
        {errors.confirm && (
          <p className="text-red-500 text-sm">{errors.confirm}</p>
        )}

        {/* BUTTON */}
        <button
          type="submit"
          className="w-full bg-blue-600 p-2 mt-2"
        >
          {loading ? "Enregistrement..." : "Enregistrer"}
        </button>

        {/* LOGIN LINK */}
        <p className="text-sm mt-2">
          Déjà inscrit ?{" "}
          <Link to="/login" className="text-blue-400">
            Connexion
          </Link>
        </p>

      </form>
    </div>
  );
}