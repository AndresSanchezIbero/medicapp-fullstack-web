import React, { createContext, useContext, useState, useEffect, useReducer } from 'react';
import { medicAppApi } from '../services/api';

const FALLBACK_MEDICAMENTOS = [
  { id: 1, nombre: 'Acetaminofen', concentracion: '20mg', presentacion: 'Tabletas recubiertas', categoria: 'Analgésico / Antipirético', requiereFormula: false },
  { id: 2, nombre: 'Metformina', concentracion: '500mg', presentacion: 'Tabletas de liberación estándar', categoria: 'Antidiabético Oral', requiereFormula: true },
  { id: 3, nombre: 'Insulina Glargina', concentracion: '100 UI/mL', presentacion: 'Lapicero / Vial inyectable', categoria: 'Insulinas y Análogos', requiereFormula: true },
  { id: 4, nombre: 'Loratadina', concentracion: '10mg', presentacion: 'Tabletas', categoria: 'Antihistamínico', requiereFormula: false },
  { id: 5, nombre: 'Losartan Potasico', concentracion: '50mg', presentacion: 'Tabletas recubiertas', categoria: 'Antihipertensivo', requiereFormula: true }
];

const FALLBACK_FARMACIAS = [
  {
    id: 1,
    nombre: 'Farmatodo',
    direccion: 'Cra. 15 # 85-32, Chapinero',
    localidad: 'Chapinero',
    latitud: 4.6712,
    longitud: -74.0548,
    estadoHorarioTexto: 'Hora Cierre 10pm',
    distanciaKm: 1.2,
    inventario: [
      { id: 1, stockDisponible: 120, disponible: true, medicamento: { id: 1, nombre: 'Acetaminofen', concentracion: '20mg' } },
      { id: 2, stockDisponible: 85, disponible: true, medicamento: { id: 2, nombre: 'Metformina', concentracion: '500mg' } },
      { id: 3, stockDisponible: 60, disponible: true, medicamento: { id: 4, nombre: 'Loratadina', concentracion: '10mg' } }
    ]
  },
  {
    id: 2,
    nombre: 'Drogueria San Jorge',
    direccion: 'Av. Suba # 106-45, Puente Largo',
    localidad: 'Suba',
    latitud: 4.6934,
    longitud: -74.0651,
    estadoHorarioTexto: 'Hora Apertura 9am',
    distanciaKm: 2.5,
    inventario: [
      { id: 4, stockDisponible: 90, disponible: true, medicamento: { id: 1, nombre: 'Acetaminofen', concentracion: '20mg' } },
      { id: 5, stockDisponible: 45, disponible: true, medicamento: { id: 2, nombre: 'Metformina', concentracion: '500mg' } },
      { id: 6, stockDisponible: 25, disponible: true, medicamento: { id: 3, nombre: 'Insulina Glargina', concentracion: '100 UI/mL' } }
    ]
  },
  {
    id: 3,
    nombre: 'Cruz Verde',
    direccion: 'Calle 53 # 45-18, Teusaquillo / Galerías',
    localidad: 'Teusaquillo',
    latitud: 4.6428,
    longitud: -74.0789,
    estadoHorarioTexto: 'Hora Cierre 11pm',
    distanciaKm: 3.1,
    inventario: [
      { id: 7, stockDisponible: 150, disponible: true, medicamento: { id: 1, nombre: 'Acetaminofen', concentracion: '20mg' } },
      { id: 8, stockDisponible: 110, disponible: true, medicamento: { id: 2, nombre: 'Metformina', concentracion: '500mg' } },
      { id: 9, stockDisponible: 40, disponible: true, medicamento: { id: 3, nombre: 'Insulina Glargina', concentracion: '100 UI/mL' } },
      { id: 10, stockDisponible: 75, disponible: true, medicamento: { id: 4, nombre: 'Loratadina', concentracion: '10mg' } }
    ]
  }
];

const FALLBACK_SOLICITUDES = [
  { id: 1, pacienteNombre: 'Emma', fechaEtiqueta: 'Ene 25, 2026', estado: 'Recibido', resumenMedicamentos: 'Metformina, Acetaminofen, Loratadina', farmaciaEntrega: 'Cruz Verde - Teusaquillo' },
  { id: 2, pacienteNombre: 'Emma', fechaEtiqueta: 'Ene 10, 2026', estado: 'Recibido', resumenMedicamentos: 'Metformina, Insulina', farmaciaEntrega: 'Farmatodo - Chapinero' },
  { id: 3, pacienteNombre: 'Emma', fechaEtiqueta: 'Dic 29, 2025', estado: 'Recibido', resumenMedicamentos: 'Insulina', farmaciaEntrega: 'Drogueria San Jorge - Suba' },
  { id: 4, pacienteNombre: 'Emma', fechaEtiqueta: 'Dic 15, 2025', estado: 'Recibido', resumenMedicamentos: 'Xanax, Adderall', farmaciaEntrega: 'Cruz Verde - Teusaquillo' },
  { id: 5, pacienteNombre: 'Emma', fechaEtiqueta: 'Dic 08, 2025', estado: 'Recibido', resumenMedicamentos: 'Adderall', farmaciaEntrega: 'Farmatodo - Chapinero' },
  { id: 6, pacienteNombre: 'Emma', fechaEtiqueta: 'Nov 25, 2025', estado: 'Recibido', resumenMedicamentos: 'Insulina', farmaciaEntrega: 'Drogueria San Jorge - Suba' }
];

const initialDraftItems = [
  {
    tempId: 'item-1',
    nombreMedicamento: 'Acetaminofen',
    concentracion: '20mg',
    cantidad: 30,
    unidad: 'pildoras',
    frecuencia: 'diario'
  },
  {
    tempId: 'item-2',
    nombreMedicamento: 'Metformina',
    concentracion: '500mg',
    cantidad: 60,
    unidad: 'pildoras',
    frecuencia: 'diario'
  }
];

function draftSolicitudReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM':
      return [...state, { ...action.payload, tempId: `item-${Date.now()}` }];
    case 'UPDATE_ITEM':
      return state.map((item) =>
        item.tempId === action.payload.tempId ? { ...item, ...action.payload } : item
      );
    case 'REMOVE_ITEM':
      return state.filter((item) => item.tempId !== action.payload);
    case 'RESET_DRAFT':
      return initialDraftItems;
    case 'CLEAR_ALL':
      return [];
    default:
      return state;
  }
}

const MedicAppContext = createContext(null);

export const MedicAppProvider = ({ children }) => {
  const [user, setUser] = useState({
    nombre: 'Emma',
    correo: 'usuario@hotmail.com',
    autenticado: true
  });

  const [medicamentos, setMedicamentos] = useState(FALLBACK_MEDICAMENTOS);
  const [farmacias, setFarmacias] = useState(FALLBACK_FARMACIAS);
  const [solicitudes, setSolicitudes] = useState(FALLBACK_SOLICITUDES);
  const [loading, setLoading] = useState(false);
  const [backendOnline, setBackendOnline] = useState(false);
  const [notificacion, setNotificacion] = useState(null);

  const [draftItems, dispatchDraft] = useReducer(draftSolicitudReducer, initialDraftItems);

  const mostrarMensaje = (texto, tipo = 'success') => {
    setNotificacion({ texto, tipo });
    setTimeout(() => setNotificacion(null), 4000);
  };

  const cargarDatosBackend = async () => {
    setLoading(true);
    try {
      const [medsRes, farmRes, solRes] = await Promise.all([
        medicAppApi.getMedicamentos(),
        medicAppApi.getFarmacias(),
        medicAppApi.getSolicitudes()
      ]);
      setMedicamentos(medsRes.data);
      setFarmacias(farmRes.data);
      setSolicitudes(solRes.data);
      setBackendOnline(true);
    } catch (err) {
      setBackendOnline(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarDatosBackend();
  }, []);

  const loginUsuario = (correoInput, nombreInput = 'Emma') => {
    const nombreLimpio = nombreInput || (correoInput.includes('@') ? 'Emma' : correoInput);
    setUser({
      nombre: nombreLimpio,
      correo: correoInput || 'usuario@hotmail.com',
      autenticado: true
    });
    mostrarMensaje(`Bienvenida a MedicApp, ${nombreLimpio}!`, 'success');
  };

  const registrarUsuario = (nombreCompleto, correo) => {
    const primerNombre = nombreCompleto ? nombreCompleto.trim().split(' ')[0] : 'Emma';
    setUser({
      nombre: primerNombre,
      correo: correo || 'usuario@hotmail.com',
      autenticado: true
    });
    mostrarMensaje(`Cuenta creada exitosamente para ${nombreCompleto}`, 'success');
  };

  const cerrarSesion = () => {
    setUser((prev) => ({ ...prev, autenticado: false }));
  };

  const filtrarFarmaciasPorMedicamento = async (medicamentoQuery) => {
    try {
      const res = await medicAppApi.getFarmacias(medicamentoQuery);
      setFarmacias(res.data);
      setBackendOnline(true);
    } catch {
      if (!medicamentoQuery) {
        setFarmacias(FALLBACK_FARMACIAS);
      } else {
        const q = medicamentoQuery.toLowerCase();
        setFarmacias(
          FALLBACK_FARMACIAS.filter((f) =>
            f.inventario.some(
              (inv) => inv.medicamento.nombre.toLowerCase().includes(q) && inv.stockDisponible > 0
            )
          )
        );
      }
    }
  };

  const enviarSolicitudMedicamentos = async (farmaciaSeleccionada = 'Cruz Verde - Teusaquillo') => {
    if (draftItems.length === 0) {
      mostrarMensaje('Agrega al menos un medicamento a la lista antes de enviar.', 'error');
      return false;
    }

    const payload = {
      pacienteNombre: user.nombre || 'Emma',
      pacienteCorreo: user.correo || 'usuario@hotmail.com',
      farmaciaEntrega: farmaciaSeleccionada,
      items: draftItems.map((it) => ({
        nombreMedicamento: it.nombreMedicamento,
        concentracion: it.concentracion || '500mg',
        cantidad: Number(it.cantidad) || 30,
        unidad: it.unidad || 'pildoras',
        frecuencia: it.frecuencia || 'diario'
      }))
    };

    try {
      const res = await medicAppApi.crearSolicitud(payload);
      setSolicitudes((prev) => [res.data, ...prev]);
      setBackendOnline(true);
      mostrarMensaje('Solicitud enviada y registrada en el servidor Backend (HTTP 201).', 'success');
      return true;
    } catch {
      const nuevaLocal = {
        id: Date.now(),
        pacienteNombre: payload.pacienteNombre,
        fechaEtiqueta: 'Hoy, 2026',
        estado: 'Recibido',
        resumenMedicamentos: payload.items.map((i) => i.nombreMedicamento).join(', '),
        farmaciaEntrega: payload.farmaciaEntrega
      };
      setSolicitudes((prev) => [nuevaLocal, ...prev]);
      mostrarMensaje('Solicitud registrada en el historial de MedicApp.', 'success');
      return true;
    }
  };

  const registrarFeedbackServicio = async (feedbackPayload) => {
    try {
      await medicAppApi.enviarFeedback({
        pacienteNombre: user.nombre || 'Emma',
        ...feedbackPayload
      });
      setBackendOnline(true);
      mostrarMensaje('¡Gracias! Tus comentarios fueron guardados en el servidor (HTTP 201).', 'success');
      return true;
    } catch {
      mostrarMensaje('¡Gracias por calificar tu experiencia en MedicApp!', 'success');
      return true;
    }
  };

  return (
    <MedicAppContext.Provider
      value={{
        user,
        medicamentos,
        farmacias,
        solicitudes,
        draftItems,
        dispatchDraft,
        loading,
        backendOnline,
        notificacion,
        mostrarMensaje,
        cargarDatosBackend,
        loginUsuario,
        registrarUsuario,
        cerrarSesion,
        filtrarFarmaciasPorMedicamento,
        enviarSolicitudMedicamentos,
        registrarFeedbackServicio
      }}
    >
      {children}
    </MedicAppContext.Provider>
  );
};

export const useMedicApp = () => {
  const context = useContext(MedicAppContext);
  if (!context) {
    throw new Error('useMedicApp debe utilizarse dentro de un MedicAppProvider');
  }
  return context;
};
