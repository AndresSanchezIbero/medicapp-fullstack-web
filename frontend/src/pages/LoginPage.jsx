import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMedicApp } from '../context/MedicAppContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const { loginUsuario, mostrarMensaje } = useMedicApp();

  const [correo, setCorreo] = useState('usuariohotmail.com');
  const [password, setPassword] = useState('**************');

  const handleLogin = (e) => {
    e.preventDefault();
    loginUsuario(correo, 'Emma');
    navigate('/home');
  };

  return (
    <div
      className="phone-frame"
      style={{
        background: 'linear-gradient(180deg, #b8d3c8 0%, #c4ddd3 50%, #b5cfc4 100%)',
        position: 'relative'
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.14,
          fontSize: '2.1rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          placeItems: 'center',
          pointerEvents: 'none',
          userSelect: 'none'
        }}
      >
        <span>💊</span><span>🩺</span><span>💉</span><span>❤️</span>
        <span>🏥</span><span>💊</span><span>🩺</span><span>🩹</span>
        <span>💉</span><span>❤️</span><span>💊</span><span>🩺</span>
        <span>🩺</span><span>💊</span><span>🏥</span><span>💉</span>
        <span>💊</span><span>🩹</span><span>🩺</span><span>❤️</span>
      </div>

      <div
        className="screen-body"
        style={{
          position: 'relative',
          zIndex: 2,
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: '42px'
        }}
      >
        <h1
          style={{
            fontSize: '2.2rem',
            fontWeight: 800,
            color: '#121714',
            letterSpacing: '-0.5px',
            marginBottom: '6px'
          }}
        >
          MedicApp
        </h1>

        <div
          style={{
            width: '148px',
            height: '148px',
            borderRadius: '50%',
            background: 'linear-gradient(180deg, #ffffff 0%, #d7f2e3 55%, #1d7a5f 100%)',
            border: '4px solid #1d352d',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 10px 24px rgba(0,0,0,0.15)',
            marginBottom: '18px'
          }}
        >
          <div
            style={{
              width: '74px',
              height: '74px',
              borderRadius: '50%',
              border: '3.5px solid #1d352d',
              background: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2.3rem',
              color: '#2dc653',
              fontWeight: 800
            }}
          >
            ✚
          </div>
        </div>

        <h2
          style={{
            fontSize: '1.65rem',
            fontWeight: 800,
            color: '#121714',
            marginBottom: '12px'
          }}
        >
          Login
        </h2>

        <form
          onSubmit={handleLogin}
          style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '14px' }}
        >
          <input
            type="text"
            className="form-input"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            placeholder="usuariohotmail.com"
            aria-label="Correo electrónico"
            required
          />

          <input
            type="password"
            className="form-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="**************"
            aria-label="Contraseña"
            required
          />

          <div style={{ textAlign: 'left', marginTop: '-4px' }}>
            <button
              type="button"
              onClick={() =>
                mostrarMensaje('Se ha enviado un enlace de recuperación a tu correo registrado.')
              }
              style={{
                background: 'none',
                border: 'none',
                color: '#1a66cc',
                textDecoration: 'underline',
                fontSize: '0.78rem',
                cursor: 'pointer',
                fontFamily: 'inherit'
              }}
            >
              ¿Olvido su contraseña?
            </button>
          </div>

          <button type="submit" className="btn-mint btn-full" style={{ marginTop: '6px' }}>
            Login
          </button>

          <button
            type="button"
            onClick={() => navigate('/registro')}
            className="btn-secondary btn-full"
            style={{ background: '#ffffff', border: 'none', boxShadow: '0 3px 10px rgba(0,0,0,0.08)' }}
          >
            Crear Cuenta
          </button>
        </form>
      </div>
    </div>
  );
}
