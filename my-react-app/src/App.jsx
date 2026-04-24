import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Projets from './pages/Projets';
import Taches from './pages/Taches';
import Profil from './pages/Profil';
import Equipe from './pages/Equipe';


export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/projets" element={<Projets />} />
      <Route path="/taches" element={<Taches />} />
      <Route path="/profil" element={<Profil />} />
      <Route path="/equipe" element={<Equipe />} />
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}