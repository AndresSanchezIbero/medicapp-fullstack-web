import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PhoneFrame from '../components/PhoneFrame';
import { useMedicApp } from '../context/MedicAppContext';

export default function HistorialSolicitudesPage() {
  const navigate = useNavigate();
  const { solicitudes, user, mostrarMensaje } = useMedicApp();
  const [mostrarTodas, setMostrarTodas] = useState(false);

  const listaVisible = mostrarTodas ? solicitudes : solicitudes.slice(0, 6);

  const handleDescargarPDF = () => {
    const contenidoReporte = [
      '=============================================================',
      '        MEDICAPP COLOMBIA — REPORTE DE SOLICITUDES PDF       ',
      '=============================================================',
      `Paciente: ${user?.nombre || 'Emma'} (${user?.correo || 'usuario@hotmail.com'})`,
      `Fecha de generación: ${new Date().toLocaleString('es-CO')}`,
      '-------------------------------------------------------------',
      ...solicitudes.map(
        (s, i) =>
          `${i + 1}. Fecha: ${s.fechaEtiqueta} | Estado: ${s.estado} | Medicamentos: ${
            s.resumenMedicamentos
          } | Farmacia: ${s.farmaciaEntrega || 'Cruz Verde'}`
      ),
      '============================================================='
    ].join('\n');

    const blob = new Blob([contenidoReporte], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Historial_Solicitudes_MedicApp_${user?.nombre || 'Emma'}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    mostrarMensaje('Reporte PDF descargado exitosamente. Redirigiendo a Evaluación de Servicio...');
    setTimeout(() => {
      navigate('/experiencia');
    }, 900);
  };

  return (
    <PhoneFrame
      title="Historia de Solicitudes"
      backTo="/home"
      rightElement={
        <span title="Ayuda y soporte de solicitudes" style={{ fontSize: '1.05rem', cursor: 'pointer' }}>
          📹
        </span>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '4px' }}>
        {listaVisible.map((sol, index) => {
          const esReloj = index === 1;
          return (
            <div
              key={sol.id || index}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '14px',
                padding: '4px 0'
              }}
            >
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '11px',
                  background: '#f0f4f2',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.1rem',
                  color: '#121714',
                  flexShrink: 0
                }}
              >
                {esReloj ? '🕒' : '✔'}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <div style={{ fontWeight: 700, fontSize: '0.92rem', color: '#121714' }}>
                  {sol.fechaEtiqueta || 'Ene 25, 2026'}
                </div>
                <div style={{ fontSize: '0.78rem', color: '#638770' }}>
                  Estado: {sol.estado || 'Recibido'}
                </div>
                <div style={{ fontSize: '0.78rem', color: '#638770' }}>
                  {sol.resumenMedicamentos}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 'auto',
          paddingTop: '18px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px'
        }}
      >
        <button
          type="button"
          className="btn-mint"
          style={{ padding: '11px 20px', fontSize: '0.88rem' }}
          onClick={handleDescargarPDF}
        >
          Descargar PDF
        </button>

        <button
          type="button"
          className="btn-secondary"
          style={{ padding: '11px 20px', fontSize: '0.88rem' }}
          onClick={() => {
            setMostrarTodas((prev) => !prev);
            mostrarMensaje(
              mostrarTodas
                ? 'Mostrando solicitudes más recientes.'
                : `Mostrando la totalidad de ${solicitudes.length} solicitudes registradas.`
            );
          }}
        >
          Ver Mas
        </button>
      </div>
    </PhoneFrame>
  );
}
