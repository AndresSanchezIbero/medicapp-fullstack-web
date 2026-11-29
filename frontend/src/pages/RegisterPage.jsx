import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PhoneFrame from '../components/PhoneFrame';
import { useMedicApp } from '../context/MedicAppContext';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { registrarUsuario, mostrarMensaje } = useMedicApp();

  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [confirmacion, setConfirmacion] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password && confirmacion && password !== confirmacion) {
      mostrarMensaje('Las contraseñas ingresadas no coinciden.', 'error');
      return;
    }
    registrarUsuario(nombre || 'Emma', correo || 'usuario@hotmail.com');
    navigate('/home');
  };

  return (
    <PhoneFrame title="Crear Cuenta" backTo="/login">
      <form
        onSubmit={handleSubmit}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
          marginTop: '10px',
          flex: 1
        }}
      >
        <div className="form-group">
          <label className="form-label" htmlFor="reg-nombre">
            Nombre Completo
          </label>
          <input
            id="reg-nombre"
            type="text"
            className="form-input"
            placeholder="Ingrese nombre "
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="reg-correo">
            Correo
          </label>
          <input
            id="reg-correo"
            type="email"
            className="form-input"
            placeholder="Ingrese  su correo"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="reg-pass">
            Contraseña
          </label>
          <input
            id="reg-pass"
            type="password"
            className="form-input"
            placeholder="Ingrese contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="reg-confirm">
            Confirmacion contraseña
          </label>
          <input
            id="reg-confirm"
            type="password"
            className="form-input"
            placeholder="Confirme contraseña"
            value={confirmacion}
            onChange={(e) => setConfirmacion(e.target.value)}
            required
          />
        </div>

        <div style={{ marginTop: '24px' }}>
          <button type="submit" className="btn-mint btn-full">
            Crear cuenta
          </button>
        </div>
      </form>
    </PhoneFrame>
  );
}
