import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PhoneFrame from '../components/PhoneFrame';
import { useMedicApp } from '../context/MedicAppContext';

export default function FarmaciasMapaPage() {
  const navigate = useNavigate();
  const { farmacias, filtrarFarmaciasPorMedicamento, mostrarMensaje } = useMedicApp();

  const [busquedaMapa, setBusquedaMapa] = useState('');
  const [zoomLevel, setZoomLevel] = useState(12);
  const [filtroActivo, setFiltroActivo] = useState('Distance');
  const [farmaciaSeleccionada, setFarmaciaSeleccionada] = useState(null);

  const handleBuscarEnMapa = (e) => {
    const val = e.target.value;
    setBusquedaMapa(val);
    filtrarFarmaciasPorMedicamento(val);
  };

  const handleActivarFiltro = (tipo) => {
    setFiltroActivo(tipo);
    if (tipo === 'Distance') {
      filtrarFarmaciasPorMedicamento('');
      mostrarMensaje('Farmacias ordenadas por menor distancia a tu ubicación en Bogotá.');
    } else {
      filtrarFarmaciasPorMedicamento('Metformina');
      setBusquedaMapa('Metformina');
      mostrarMensaje('Filtrando farmacias con stock disponible de Metformina.');
    }
  };

  const handleNavegar = (farmacia) => {
    setFarmaciaSeleccionada(farmacia);
    mostrarMensaje(
      `Iniciando ruta GPS hacia ${farmacia.nombre} (${farmacia.direccion || 'Bogotá'}) — Stock verificado.`
    );
  };

  return (
    <PhoneFrame>
      <div
        style={{
          margin: '-18px -20px 6px -20px',
          height: '305px',
          background: 'linear-gradient(160deg, #cbe6ef 0%, #e1f1d8 45%, #f3efe2 100%)',
          position: 'relative',
          overflow: 'hidden',
          borderBottom: '1px solid #dce5df'
        }}
      >
        <svg
          viewBox="0 0 400 300"
          style={{
            width: '100%',
            height: '100%',
            position: 'absolute',
            inset: 0,
            transform: `scale(${1 + (zoomLevel - 12) * 0.08})`,
            transition: 'transform 0.25s ease'
          }}
        >
          <path d="M 60 0 Q 150 140 130 300" stroke="#7fc8f8" strokeWidth="8" fill="none" opacity="0.6" />
          <path d="M 0 110 L 400 165" stroke="#ffffff" strokeWidth="4" fill="none" />
          <path d="M 190 0 L 160 300" stroke="#ffd166" strokeWidth="3.5" fill="none" />
          <path d="M 85 45 L 330 250" stroke="#ffffff" strokeWidth="3" fill="none" />

          <text x="165" y="95" fontSize="9" fill="#52655b" fontWeight="700">SUBA</text>
          <text x="235" y="118" fontSize="9" fill="#52655b" fontWeight="700">USAQUÉN</text>
          <text x="115" y="138" fontSize="9" fill="#52655b" fontWeight="700">ENGATIVÁ</text>
          <text x="175" y="128" fontSize="13" fill="#1e352b" fontWeight="800">Bogotá</text>
          <text x="112" y="185" fontSize="8" fill="#52655b" fontWeight="700">FONTIBÓN</text>
          <text x="170" y="218" fontSize="8" fill="#52655b" fontWeight="700">TEUSAQUILLO</text>
          <text x="115" y="242" fontSize="8" fill="#52655b" fontWeight="700">KENNEDY</text>
          <text x="155" y="262" fontSize="8" fill="#52655b" fontWeight="700">PUENTE ARANDA</text>

          <circle cx="220" cy="145" r="8" fill="#38e078" stroke="#121714" strokeWidth="2" />
          <circle cx="170" cy="90" r="8" fill="#38e078" stroke="#121714" strokeWidth="2" />
          <circle cx="188" cy="205" r="8" fill="#38e078" stroke="#121714" strokeWidth="2" />
        </svg>

        <button
          type="button"
          onClick={() => navigate('/home')}
          aria-label="Volver al Home"
          style={{
            position: 'absolute',
            top: '14px',
            left: '14px',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.9)',
            border: '1px solid #dce5df',
            fontSize: '1.1rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.12)'
          }}
        >
          ←
        </button>

        <div
          style={{
            position: 'absolute',
            top: '56px',
            left: '16px',
            right: '16px',
            background: '#ffffff',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            padding: '8px 12px',
            boxShadow: '0 4px 14px rgba(0,0,0,0.12)'
          }}
        >
          <span style={{ marginRight: '8px', color: '#638770' }}>🔍</span>
          <input
            type="text"
            value={busquedaMapa}
            onChange={handleBuscarEnMapa}
            placeholder="Buscar medicamento con stock en Bogotá..."
            style={{
              border: 'none',
              outline: 'none',
              width: '100%',
              fontFamily: 'inherit',
              fontSize: '0.85rem'
            }}
          />
        </div>

        <div
          style={{
            position: 'absolute',
            right: '14px',
            bottom: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px'
          }}
        >
          <button
            type="button"
            onClick={() => setZoomLevel((z) => Math.min(z + 1, 16))}
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '10px',
              background: '#ffffff',
              border: '1px solid #dce5df',
              fontWeight: 800,
              fontSize: '1.1rem',
              cursor: 'pointer'
            }}
          >
            +
          </button>
          <button
            type="button"
            onClick={() => setZoomLevel((z) => Math.max(z - 1, 9))}
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '10px',
              background: '#ffffff',
              border: '1px solid #dce5df',
              fontWeight: 800,
              fontSize: '1.1rem',
              cursor: 'pointer'
            }}
          >
            −
          </button>
          <button
            type="button"
            onClick={() => setZoomLevel(12)}
            title="Centrar ubicación"
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '10px',
              background: '#ffffff',
              border: '1px solid #dce5df',
              fontSize: '0.95rem',
              cursor: 'pointer'
            }}
          >
            ➤
          </button>
        </div>
      </div>

      <h2
        style={{
          textAlign: 'center',
          fontSize: '0.96rem',
          fontWeight: 700,
          color: '#495a50',
          marginTop: '4px'
        }}
      >
        Farmacias
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {farmacias.slice(0, 4).map((farm) => (
          <div
            key={farm.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              padding: '4px 0'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '10px',
                  background: '#f0f4f2',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.15rem'
                }}
              >
                💊
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.92rem', color: '#121714' }}>
                  {farm.nombre}
                </div>
                <div style={{ fontSize: '0.78rem', color: '#638770', marginTop: '2px' }}>
                  {farm.estadoHorarioTexto || `Hora Cierre ${farm.horarioCierre || '10pm'}`}
                </div>
              </div>
            </div>

            <button
              type="button"
              className="btn-mint"
              style={{ padding: '7px 16px', fontSize: '0.82rem' }}
              onClick={() => handleNavegar(farm)}
            >
              Navegar
            </button>
          </div>
        ))}
      </div>

      {farmaciaSeleccionada && (
        <div
          style={{
            background: '#f2faf5',
            border: '1px solid #38e078',
            borderRadius: '12px',
            padding: '10px 12px',
            fontSize: '0.78rem',
            color: '#1e352b'
          }}
        >
          <strong>📍 Ruta activa a {farmaciaSeleccionada.nombre}:</strong>{' '}
          {farmaciaSeleccionada.direccion} ({farmaciaSeleccionada.distanciaKm || 1.5} km). Stock
          confirmado en tiempo real.
        </div>
      )}

      <div style={{ marginTop: 'auto', paddingTop: '8px' }}>
        <div
          style={{
            textAlign: 'center',
            fontSize: '0.85rem',
            fontWeight: 700,
            color: '#495a50',
            marginBottom: '10px'
          }}
        >
          Filtrar Por
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            type="button"
            onClick={() => handleActivarFiltro('Distance')}
            className="btn-secondary"
            style={{
              padding: '8px 18px',
              fontSize: '0.82rem',
              background: filtroActivo === 'Distance' ? '#dcefe3' : '#f0f4f2',
              borderColor: filtroActivo === 'Distance' ? '#38e078' : 'transparent'
            }}
          >
            Distance
          </button>
          <button
            type="button"
            onClick={() => handleActivarFiltro('Medication')}
            className="btn-secondary"
            style={{
              padding: '8px 18px',
              fontSize: '0.82rem',
              background: filtroActivo === 'Medication' ? '#dcefe3' : '#f0f4f2',
              borderColor: filtroActivo === 'Medication' ? '#38e078' : 'transparent'
            }}
          >
            Medication
          </button>
        </div>
      </div>
    </PhoneFrame>
  );
}
