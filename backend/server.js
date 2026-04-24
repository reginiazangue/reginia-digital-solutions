import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// 🔥 ROUTE ROOT (AJOUT ICI)
app.get("/", (req, res) => {
  res.send("🔥 Backend API is running");
});

// routes
app.use('/api/auth', authRoutes);

// serveur
app.listen(5000, () => {
  console.log('Serveur lancé sur http://localhost:5000');
});