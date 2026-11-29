-- =================================================================================
-- PRECARGA INICIAL DE DATOS (SEED) - MEDICAPP COLOMBIA (BOGOTÁ D.C.)
-- Alineado con el prototipo de Figma (Actividad 2 & 4 - Iberoamericana)
-- =================================================================================

-- 1. MEDICAMENTOS ESENCIALES
MERGE INTO medicamentos (id, nombre, concentracion, presentacion, categoria, requiere_formula, descripcion) KEY(id) VALUES
(1, 'Acetaminofen', '20mg', 'Tabletas recubiertas', 'Analgésico / Antipirético', false, 'Medicamento para alivio de dolor leve a moderado y estados febriles.'),
(2, 'Metformina', '500mg', 'Tabletas de liberación estándar', 'Antidiabético Oral', true, 'Control glucémico de primera línea para pacientes con Diabetes Mellitus Tipo 2.'),
(3, 'Insulina Glargina', '100 UI/mL', 'Lapicero / Vial inyectable', 'Insulinas y Análogos', true, 'Insulina basal de acción prolongada para control continuo de glucemia.'),
(4, 'Loratadina', '10mg', 'Tabletas', 'Antihistamínico', false, 'Alivio sintomático de rinitis alérgica y urticaria crónica.'),
(5, 'Losartan Potasico', '50mg', 'Tabletas recubiertas', 'Antihipertensivo', true, 'Tratamiento de hipertensión arterial esencial y protección renal.'),
(6, 'Salbutamol', '100mcg', 'Inhalador presurizado', 'Broncodilatador', true, 'Alivio del broncoespasmo en asma bronquial y EPOC.');

-- 2. FARMACIAS Y DISPENSARIOS EN BOGOTÁ (Alineadas con Figura 5 de Figma)
MERGE INTO farmacias (id, nombre, direccion, localidad, latitud, longitud, horario_apertura, horario_cierre, estado_horario_texto, telefono, distancia_km) KEY(id) VALUES
(1, 'Farmatodo', 'Cra. 15 # 85-32, Chapinero', 'Chapinero', 4.6712, -74.0548, '07:00', '22:00', 'Hora Cierre 10pm', '601-7428000', 1.2),
(2, 'Drogueria San Jorge', 'Av. Suba # 106-45, Puente Largo', 'Suba', 4.6934, -74.0651, '09:00', '20:00', 'Hora Apertura 9am', '601-6124500', 2.5),
(3, 'Cruz Verde', 'Calle 53 # 45-18, Teusaquillo / Galerías', 'Teusaquillo', 4.6428, -74.0789, '07:00', '23:00', 'Hora Cierre 11pm', '601-4865000', 3.1),
(4, 'Audifarma Dispensario EPS', 'Av. El Dorado # 68B-85, Fontibón', 'Fontibón', 4.6589, -74.1095, '06:30', '19:00', 'Hora Cierre 7pm', '601-5874000', 4.6),
(5, 'Colsubsidio Drogueria', 'Cra. 68 # 13-50, Puente Aranda', 'Puente Aranda', 4.6361, -74.1152, '08:00', '21:00', 'Hora Cierre 9pm', '601-7457900', 5.0);

-- 3. INVENTARIO Y STOCK POR FARMACIA
MERGE INTO inventario_farmacias (id, farmacia_id, medicamento_id, stock_disponible, disponible) KEY(id) VALUES
(1, 1, 1, 120, true),
(2, 1, 2, 85, true),
(3, 1, 4, 60, true),
(4, 2, 1, 90, true),
(5, 2, 2, 45, true),
(6, 2, 3, 25, true),
(7, 3, 1, 150, true),
(8, 3, 2, 110, true),
(9, 3, 3, 40, true),
(10, 3, 4, 75, true),
(11, 4, 3, 55, true),
(12, 4, 5, 130, true),
(13, 5, 6, 30, true),
(14, 5, 2, 0, false);

-- 4. HISTORIAL DE SOLICITUDES PREVIAS (Alineadas con Figura 6 de Figma para la paciente Emma)
MERGE INTO solicitudes (id, paciente_nombre, paciente_correo, fecha_solicitud, fecha_etiqueta, estado, resumen_medicamentos, farmacia_entrega) KEY(id) VALUES
(1, 'Emma', 'usuario@hotmail.com', '2026-01-25 10:15:00', 'Ene 25, 2026', 'Recibido', 'Metformina, Acetaminofen, Loratadina', 'Cruz Verde - Teusaquillo'),
(2, 'Emma', 'usuario@hotmail.com', '2026-01-10 09:30:00', 'Ene 10, 2026', 'Recibido', 'Metformina, Insulina Glargina', 'Farmatodo - Chapinero'),
(3, 'Emma', 'usuario@hotmail.com', '2025-12-29 14:20:00', 'Dic 29, 2025', 'Recibido', 'Insulina Glargina', 'Drogueria San Jorge - Suba'),
(4, 'Emma', 'usuario@hotmail.com', '2025-12-15 11:10:00', 'Dic 15, 2025', 'Recibido', 'Losartan Potasico, Salbutamol', 'Audifarma Dispensario EPS');

-- 5. ÍTEMS DETALLADOS DE LAS SOLICITUDES PRECARGADAS (Alineados con Figura 4 de Figma)
MERGE INTO items_solicitud (id, solicitud_id, nombre_medicamento, concentracion, cantidad, unidad, frecuencia) KEY(id) VALUES
(1, 1, 'Acetaminofen', '20mg', 30, 'pildoras', 'diario'),
(2, 1, 'Metformina', '500mg', 60, 'pildoras', 'diario'),
(3, 1, 'Loratadina', '10mg', 15, 'pildoras', 'diario'),
(4, 2, 'Metformina', '500mg', 60, 'pildoras', 'diario'),
(5, 2, 'Insulina Glargina', '100 UI/mL', 2, 'dosis', 'diario'),
(6, 3, 'Insulina Glargina', '100 UI/mL', 1, 'dosis', 'diario'),
(7, 4, 'Losartan Potasico', '50mg', 30, 'pildoras', 'diario'),
(8, 4, 'Salbutamol', '100mcg', 2, 'inhalacion', 'diario');

-- 6. RETROALIMENTACIÓN / FEEDBACK INICIAL (Alineado con Figura 7 de Figma)
MERGE INTO feedbacks (id, paciente_nombre, entregado_a_tiempo, faciles_de_usar, estrellas, comentarios, fecha_registro) KEY(id) VALUES
(1, 'Emma', true, true, 5, 'Excelente plataforma, pude verificar en tiempo real que Cruz Verde tenía mi Metformina e Insulina antes de salir de casa.', '2026-01-26 16:00:00');

ALTER TABLE medicamentos ALTER COLUMN id RESTART WITH 10;
ALTER TABLE farmacias ALTER COLUMN id RESTART WITH 10;
ALTER TABLE inventario_farmacias ALTER COLUMN id RESTART WITH 20;
ALTER TABLE solicitudes ALTER COLUMN id RESTART WITH 10;
ALTER TABLE items_solicitud ALTER COLUMN id RESTART WITH 20;
ALTER TABLE feedbacks ALTER COLUMN id RESTART WITH 10;
