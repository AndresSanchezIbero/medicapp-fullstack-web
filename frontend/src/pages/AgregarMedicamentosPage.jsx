import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PhoneFrame from '../components/PhoneFrame';
import { useMedicApp } from '../context/MedicAppContext';

export default function AgregarMedicamentosPage() {
  const navigate = useNavigate();
  const {
    medicamentos,
    draftItems,
    dispatchDraft,
    enviarSolicitudMedicamentos,
    mostrarMensaje
  } = useMedicApp();

  const [nombreInput, setNombreInput] = useState('');
  const [concentracionInput, setConcentracionInput] = useState('500mg');
  const [cantidadIndex, setCantidadIndex] = useState(1);
  const [unidadIndex, setUnidadIndex] = useState(1);
  const [frecuenciaIndex, setFrecuenciaIndex] = useState(1);
  const [editandoId, setEditandoId] = useState(null);

  const cantidadesOpciones = ['1', '2', '3'];
  const unidadesOpciones = ['pildora', 'dosis', 'inalacion'];
  const frecuenciasOpciones = ['diario', 'semanal', 'mensual'];

  const handleAgregarALista = () => {
    const nombreLimpio = nombreInput.trim() || 'Loratadina';
    const medCatalogo = medicamentos.find((m) =>
      m.nombre.toLowerCase().includes(nombreLimpio.toLowerCase())
    );
    const concentracionFinal = medCatalogo ? medCatalogo.concentracion : concentracionInput;
    const cantidadMultiplicada = Number(cantidadesOpciones[cantidadIndex]) * 15;

    if (editandoId) {
      dispatchDraft({
        type: 'UPDATE_ITEM',
        payload: {
          tempId: editandoId,
          nombreMedicamento: nombreLimpio,
          concentracion: concentracionFinal,
          cantidad: cantidadMultiplicada,
          unidad: unidadesOpciones[unidadIndex],
          frecuencia: frecuenciasOpciones[frecuenciaIndex]
        }
      });
      mostrarMensaje(`Medicamento "${nombreLimpio}" actualizado en tu lista.`);
      setEditandoId(null);
    } else {
      dispatchDraft({
        type: 'ADD_ITEM',
        payload: {
          nombreMedicamento: nombreLimpio,
          concentracion: concentracionFinal,
          cantidad: cantidadMultiplicada,
          unidad: unidadesOpciones[unidadIndex],
          frecuencia: frecuenciasOpciones[frecuenciaIndex]
        }
      });
      mostrarMensaje(`"${nombreLimpio}" agregado a la lista de solicitud.`);
    }
    setNombreInput('');
  };

  const handleOmitir = () => {
    setNombreInput('');
    setEditandoId(null);
    mostrarMensaje('Selección actual omitida.');
  };

  const handleEditarItem = (item) => {
    setEditandoId(item.tempId);
    setNombreInput(item.nombreMedicamento);
    setConcentracionInput(item.concentracion);
    mostrarMensaje(`Editando dosis de ${item.nombreMedicamento}. Ajusta el selector y presiona Agregar A Lista.`);
  };

  const handleEnviarSolicitud = async () => {
    const ok = await enviarSolicitudMedicamentos('Cruz Verde - Teusaquillo');
    if (ok) {
      navigate('/historial');
    }
  };

  return (
    <PhoneFrame title="Agregar Medicamentos" backTo="/home">
      <div className="form-group">
        <label className="form-label" htmlFor="med-search">
          Medication
        </label>
        <input
          id="med-search"
          type="text"
          list="catalogo-medicamentos"
          className="form-input"
          placeholder="Ingrese Nombre Del Medicamento"
          value={nombreInput}
          onChange={(e) => setNombreInput(e.target.value)}
        />
        <datalist id="catalogo-medicamentos">
          {medicamentos.map((m) => (
            <option key={m.id} value={m.nombre}>
              {m.concentracion} — {m.presentacion}
            </option>
          ))}
        </datalist>
      </div>

      <div
        style={{
          marginTop: '6px',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          userSelect: 'none'
        }}
      >
        {[0, 1, 2].map((rowIndex) => {
          const isMiddleSelected = rowIndex === 1;
          return (
            <div
              key={rowIndex}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr',
                textAlign: 'center',
                padding: '9px 10px',
                borderRadius: '10px',
                background: isMiddleSelected ? '#f0f4f2' : 'transparent',
                fontWeight: isMiddleSelected ? 700 : 500,
                fontSize: '0.86rem',
                color: isMiddleSelected ? '#121714' : '#8da696'
              }}
            >
              <span
                onClick={() => setCantidadIndex(rowIndex)}
                style={{
                  cursor: 'pointer',
                  color: cantidadIndex === rowIndex ? '#121714' : '#8da696',
                  fontWeight: cantidadIndex === rowIndex ? 800 : 500
                }}
              >
                {cantidadesOpciones[rowIndex]}
              </span>
              <span
                onClick={() => setUnidadIndex(rowIndex)}
                style={{
                  cursor: 'pointer',
                  color: unidadIndex === rowIndex ? '#121714' : '#8da696',
                  fontWeight: unidadIndex === rowIndex ? 800 : 500
                }}
              >
                {unidadesOpciones[rowIndex]}
              </span>
              <span
                onClick={() => setFrecuenciaIndex(rowIndex)}
                style={{
                  cursor: 'pointer',
                  color: frecuenciaIndex === rowIndex ? '#121714' : '#8da696',
                  fontWeight: frecuenciaIndex === rowIndex ? 800 : 500
                }}
              >
                {frecuenciasOpciones[rowIndex]}
              </span>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', marginTop: '4px' }}>
        <button
          type="button"
          className="btn-mint"
          style={{ flex: 1, padding: '11px 16px' }}
          onClick={handleAgregarALista}
        >
          {editandoId ? 'Guardar Cambios' : 'Agregar A Lista'}
        </button>
        <button
          type="button"
          className="btn-secondary"
          style={{ padding: '11px 22px' }}
          onClick={handleOmitir}
        >
          Omitir
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '8px' }}>
        {draftItems.map((item, idx) => (
          <div
            key={item.tempId || idx}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              padding: '6px 2px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '10px',
                  background: idx % 2 === 0 ? '#f4f7f5' : '#ffe8e8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.35rem',
                  border: '1px solid #dce5df'
                }}
              >
                💊
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.93rem', color: '#121714' }}>
                  {item.nombreMedicamento}
                </div>
                <div style={{ fontSize: '0.8rem', color: '#638770', marginTop: '2px' }}>
                  {item.concentracion}, {item.cantidad} {item.unidad}, {item.frecuencia}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button
                type="button"
                onClick={() => handleEditarItem(item)}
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
                Editar
              </button>
              <button
                type="button"
                onClick={() => dispatchDraft({ type: 'REMOVE_ITEM', payload: item.tempId })}
                title="Quitar de la lista"
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#c94a4a',
                  cursor: 'pointer',
                  fontSize: '0.9rem'
                }}
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 'auto', paddingTop: '18px' }}>
        <button type="button" className="btn-mint btn-full" onClick={handleEnviarSolicitud}>
          Enviar Solicitud
        </button>
      </div>
    </PhoneFrame>
  );
}
