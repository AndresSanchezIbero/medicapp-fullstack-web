import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PhoneFrame from '../components/PhoneFrame';
import { useMedicApp } from '../context/MedicAppContext';

export default function HomePage() {
  const navigate = useNavigate();
  const { user, cerrarSesion, mostrarMensaje } = useMedicApp();
  const [chatAbierto, setChatAbierto] = useState(false);

  const handleLogout = () => {
    cerrarSesion();
    navigate('/login');
  };

  const menuCards = [
    {
      id: 'solicitar',
      titulo: 'Solicitar Medicamentos',
      boton: 'Solicitar Ahora →',
      ruta: '/solicitar',
      bgVisual: 'linear-gradient(135deg, #2b3a42 0%, #7d8e95 100%)',
      iconoVisual: '💊'
    },
    {
      id: 'historial',
      titulo: 'Historial de Solicitudes',
      boton: 'Ver Ahora →',
      ruta: '/historial',
      bgVisual: 'linear-gradient(135deg, #7c3f2c 0%, #c87a5b 100%)',
      iconoVisual: '📋'
    },
    {
      id: 'farmacias',
      titulo: 'Farmacias Cercanas',
      boton: 'Encontrar Ahora →',
      ruta: '/farmacias',
      bgVisual: 'linear-gradient(135deg, #8a5a36 0%, #d4a373 100%)',
      iconoVisual: '🏥'
    },
    {
      id: 'soporte',
      titulo: 'Contacto y Soporte',
      boton: 'Llamar Ahora →',
      ruta: null,
      bgVisual: 'linear-gradient(135deg, #1f2421 0%, #5e6963 100%)',
      iconoVisual: '📞'
    }
  ];

  return (
    <PhoneFrame>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '2px'
        }}
      >
        <div
          style={{
            width: '38px',
            height: '38px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #d4a373, #6d4c41)',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 700,
            fontSize: '0.95rem'
          }}
          title="Foto de perfil del paciente"
        >
          👩🏽
        </div>

        <button
          type="button"
          onClick={handleLogout}
          style={{
            background: 'none',
            border: 'none',
            fontWeight: 700,
            fontSize: '0.84rem',
            color: '#121714',
            cursor: 'pointer',
            fontFamily: 'inherit'
          }}
        >
          Cerrar sesion
        </button>
      </div>

      <div style={{ marginTop: '4px' }}>
        <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#121714' }}>Home</h1>
        <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#121714', marginTop: '8px' }}>
          Hola, {user?.nombre || 'Emma'}!
        </h2>
        <p style={{ fontSize: '0.85rem', color: '#4a5d52', marginTop: '6px' }}>
          ¿Como podemos ayudarte hoy?
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', marginTop: '8px' }}>
        {menuCards.map((card) => (
          <div
            key={card.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '14px',
              padding: '6px 0'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
              <span style={{ fontSize: '0.84rem', color: '#638770', fontWeight: 500 }}>
                {card.titulo}
              </span>
              <button
                type="button"
                className="btn-mint"
                style={{ padding: '8px 16px', fontSize: '0.82rem' }}
                onClick={() => {
                  if (card.ruta) {
                    navigate(card.ruta);
                  } else {
                    setChatAbierto(true);
                    mostrarMensaje('Conectando con línea prioritaria de soporte farmacéutico EPS...');
                  }
                }}
              >
                {card.boton}
              </button>
            </div>

            <div
              style={{
                width: '132px',
                height: '66px',
                borderRadius: '12px',
                background: card.bgVisual,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.75rem',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }}
            >
              {card.iconoVisual}
            </div>
          </div>
        ))}
      </div>

      {chatAbierto && (
        <div
          style={{
            background: '#f2faf5',
            border: '1px solid #38e078',
            borderRadius: '14px',
            padding: '12px 14px',
            fontSize: '0.82rem',
            marginTop: '6px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
            <span>💬 Asistente de Soporte MedicApp</span>
            <button
              type="button"
              onClick={() => setChatAbierto(false)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontWeight: 700 }}
            >
              ✕
            </button>
          </div>
          <p style={{ marginTop: '6px', color: '#394b41' }}>
            Línea de atención EPS 24/7: <strong>01-8000-910-555</strong>. También puedes calificar tu
            experiencia reciente.
          </p>
          <button
            type="button"
            onClick={() => navigate('/experiencia')}
            className="btn-mint"
            style={{ marginTop: '8px', padding: '6px 12px', fontSize: '0.78rem' }}
          >
            Ir a Evaluar Experiencia →
          </button>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 'auto', paddingTop: '10px' }}>
        <button
          type="button"
          onClick={() => setChatAbierto((prev) => !prev)}
          aria-label="Abrir chat de soporte rápido"
          style={{
            width: '54px',
            height: '44px',
            borderRadius: '14px',
            background: '#38e078',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.25rem',
            cursor: 'pointer',
            boxShadow: '0 6px 16px rgba(56, 224, 120, 0.35)'
          }}
        >
          💬
        </button>
      </div>
    </PhoneFrame>
  );
}
