import fs from "fs";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const filePath = "./data/users.json";

// lire users
const getUsers = () => {
  if (!fs.existsSync(filePath)) return [];
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data || "[]");
};

// sauvegarder users
const saveUsers = (users) => {
  fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
};

// ================= REGISTER =================
export const register = async (req, res) => {
  try {
    const { nom, email, password, role, adminCode } = req.body;

    if (!nom || !email || !password) {
      return res.status(400).json({ message: "Champs requis" });
    }

    const users = getUsers();

    const exist = users.find(u => u.email === email);
    if (exist) {
      return res.status(400).json({ message: "Email déjà utilisé" });
    }

    // 🔥 ROLE NORMALISÉ
    let finalRole = "Membre";

    // 🔐 ADMIN CHECK
    if (role === "admin") {
      if (adminCode !== "ADMIN123") {
        return res.status(403).json({ message: "Code admin incorrect" });
      }
      finalRole = "Administrateur";
    }

    const hashed = await bcrypt.hash(password, 10);

    const newUser = {
      id: Date.now(),
      nom,
      email,
      password: hashed,
      role: finalRole,
    };

    users.push(newUser);
    saveUsers(users);

    return res.status(201).json({
      message: "Compte créé avec succès",
      user: {
        nom,
        email,
        role: finalRole
      }
    });

  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// ================= LOGIN =================
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Champs requis" });
    }

    const users = getUsers();

    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(400).json({ message: "Utilisateur introuvable" });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(400).json({ message: "Mot de passe incorrect" });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.json({
      token,
      user: {
        id: user.id,
        nom: user.nom,
        email: user.email,
        role: user.role,
      },
    });

  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};