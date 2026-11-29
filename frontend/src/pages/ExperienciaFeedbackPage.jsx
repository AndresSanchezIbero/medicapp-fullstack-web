import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PhoneFrame from '../components/PhoneFrame';
import { useMedicApp } from '../context/MedicAppContext';

export default function ExperienciaFeedbackPage() {
  const navigate = useNavigate();
  const { registrarFeedbackServicio } = useMedicApp();

  const [entregadoATiempo, setEntregadoATiempo] = useState(true);
  const [facilesDeUsar, setFacilesDeUsar] = useState(true);
  const [estrellas, setEstrellas] = useState(5);
  const [comentarios, setComentarios] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    await registrarFeedbackServicio({
      entregadoATiempo,
      facilesDeUsar,
      estrellas,
      comentarios
    });
    navigate('/home');
  };

  return (
    <PhoneFrame>
      <div>
        <button
          type="button"
          className="back-btn"
          onClick={() => navigate('/home')}
          aria-label="Regresar al Home"
        >
          ←
        </button>
      </div>

      <div>
        <h1 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#121714' }}>
          ¿Como fue tu experiencia?
        </h1>
        <p style={{ fontSize: '0.82rem', color: '#495a50', marginTop: '8px', lineHeight: 1.45 }}>
          Nos encantaría recibir tus comentarios sobre cómo podemos mejorar nuestros servicios.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: 1 }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 700, fontSize: '0.88rem', color: '#121714' }}>SI o No</span>
            <div style={{ display: 'flex', gap: '6px' }}>
              <button
                type="button"
                onClick={() => setEntregadoATiempo(true)}
                style={{
                  padding: '4px 12px',
                  borderRadius: '999px',
                  border: '1px solid #38e078',
                  background: entregadoATiempo ? '#38e078' : '#ffffff',
                  fontWeight: 700,
                  fontSize: '0.76rem',
                  cursor: 'pointer'
                }}
              >
                Sí
              </button>
              <button
                type="button"
                onClick={() => setEntregadoATiempo(false)}
                style={{
                  padding: '4px 12px',
                  borderRadius: '999px',
                  border: '1px solid #dce5df',
                  background: !entregadoATiempo ? '#ffd6d6' : '#ffffff',
                  fontWeight: 700,
                  fontSize: '0.76rem',
                  cursor: 'pointer'
                }}
              >
                No
              </button>
            </div>
          </div>
          <p style={{ fontSize: '0.78rem', color: '#638770', marginTop: '3px' }}>
            Los medicamentos fueron entregados a tiempo.
          </p>
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 700, fontSize: '0.88rem', color: '#121714' }}>SI o No</span>
            <div style={{ display: 'flex', gap: '6px' }}>
              <button
                type="button"
                onClick={() => setFacilesDeUsar(true)}
                style={{
                  padding: '4px 12px',
                  borderRadius: '999px',
                  border: '1px solid #38e078',
                  background: facilesDeUsar ? '#38e078' : '#ffffff',
                  fontWeight: 700,
                  fontSize: '0.76rem',
                  cursor: 'pointer'
                }}
              >
                Sí
              </button>
              <button
                type="button"
                onClick={() => setFacilesDeUsar(false)}
                style={{
                  padding: '4px 12px',
                  borderRadius: '999px',
                  border: '1px solid #dce5df',
                  background: !facilesDeUsar ? '#ffd6d6' : '#ffffff',
                  fontWeight: 700,
                  fontSize: '0.76rem',
                  cursor: 'pointer'
                }}
              >
                No
              </button>
            </div>
          </div>
          <p style={{ fontSize: '0.78rem', color: '#638770', marginTop: '3px' }}>
            Los medicamentos son faciles de usar
          </p>
        </div>

        <div>
          <div style={{ display: 'flex', gap: '6px', fontSize: '1.35rem', marginBottom: '4px' }}>
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                onClick={() => setEstrellas(star)}
                style={{
                  cursor: 'pointer',
                  color: star <= estrellas ? '#FFC107' : '#d5ded9',
                  transition: 'transform 0.15s'
                }}
                role="button"
                aria-label={`Calificar con ${star} estrellas`}
              >
                ★
              </span>
            ))}
          </div>
          <div style={{ fontWeight: 700, fontSize: '0.86rem', color: '#121714' }}>
            1-5 Estrellas
          </div>
          <p style={{ fontSize: '0.78rem', color: '#638770', marginTop: '2px' }}>
            En general, ¿cómo calificaría el servicio?
          </p>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="feedback-comments">
            Comentarios adicionales
          </label>
          <textarea
            id="feedback-comments"
            rows={4}
            className="form-textarea"
            style={{ background: '#f0f2f5', border: 'none', resize: 'none' }}
            placeholder="Escribe tus sugerencias o comentarios sobre MedicApp..."
            value={comentarios}
            onChange={(e) => setComentarios(e.target.value)}
          />
        </div>

        <div style={{ marginTop: 'auto' }}>
          <button type="submit" className="btn-mint btn-full">
            <span>➢</span>
            <span>Enviar comentarios</span>
          </button>
          <p
            style={{
              textAlign: 'center',
              fontSize: '0.75rem',
              color: '#638770',
              marginTop: '10px'
            }}
          >
            Gracias por tomarte el tiempo para brindar tus comentarios.
          </p>
        </div>
      </form>
    </PhoneFrame>
  );
}
