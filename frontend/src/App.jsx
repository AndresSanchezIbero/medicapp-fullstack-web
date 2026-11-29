import React from 'react';
import { Routes, Route, NavLink, Navigate } from 'react-router-dom';
import { useMedicApp } from './context/MedicAppContext';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HomePage from './pages/HomePage';
import AgregarMedicamentosPage from './pages/AgregarMedicamentosPage';
import FarmaciasMapaPage from './pages/FarmaciasMapaPage';
import HistorialSolicitudesPage from './pages/HistorialSolicitudesPage';
import ExperienciaFeedbackPage from './pages/ExperienciaFeedbackPage';

export default function App() {
  const { backendOnline, notificacion } = useMedicApp();

  return (
    <div>
      <header className="top-demo-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <strong style={{ color: '#38E078', fontSize: '0.95rem' }}>MedicApp Full-Stack</strong>
          <span className={`status-badge ${backendOnline ? 'status-online' : 'status-offline'}`}>
            ● {backendOnline ? 'API Spring Boot Conectada (:8080)' : 'Modo Demo Local (Fallback Activo)'}
          </span>
        </div>

        <nav className="top-demo-links" aria-label="Navegación de pantallas Figma">
          <NavLink to="/login">1. Login</NavLink>
          <NavLink to="/registro">2. Crear Cuenta</NavLink>
          <NavLink to="/home">3. Home</NavLink>
          <NavLink to="/solicitar">4. Agregar Medicamentos</NavLink>
          <NavLink to="/farmacias">5. Farmacias / Mapa</NavLink>
          <NavLink to="/historial">6. Historial PDF</NavLink>
          <NavLink to="/experiencia">7. Experiencia</NavLink>
        </nav>
      </header>

      <main className="app-workspace">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/registro" element={<RegisterPage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/solicitar" element={<AgregarMedicamentosPage />} />
          <Route path="/farmacias" element={<FarmaciasMapaPage />} />
          <Route path="/historial" element={<HistorialSolicitudesPage />} />
          <Route path="/experiencia" element={<ExperienciaFeedbackPage />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </main>

      {notificacion && (
        <div className="toast-banner" role="status">
          {notificacion.texto}
        </div>
      )}
    </div>
  );
}
