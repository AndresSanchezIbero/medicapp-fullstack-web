# Matriz de Historias de Usuario de Mantenimiento y Evolución de Software — MedicApp Full-Stack Web

**Asignatura:** Mantenimiento de Software (26102026_C2_202634)  
**Docente:** Ing. Rogelio Vásquez Bernal, Mg.  
**Institución:** Corporación Universitaria Iberoamericana (IBERO) — Facultad de Ingeniería  
**Estándares de Referencia:** Guía SWEBOK v3.0 (Cap. 5), Norma ISO/IEC/IEEE 14764:2022 y Pro Git (Chacon & Straub, 2021).  

## Equipo de Trabajo Colaborativo en Git / GitHub

| Rol en el Flujo GitFlow | Nombre Completo | Usuario GitHub | Correo Institucional |
| :--- | :--- | :--- | :--- |
| **Autor Principal / Arquitecto Full-Stack** | Andrés Camilo Sánchez Sánchez | [@AndresSanchezIbero](https://github.com/AndresSanchezIbero) | sanc209@estudiante.ibero.edu.co |
| **Colaboradora Técnica TI / Co-Desarrolladora** | Angie Ortiz | [@Angieortiz93](https://github.com/Angieortiz93) | ortizr6@estudiante.ibero.edu.co |

---

## Especificación de las 5 Historias de Usuario (HU) Implementadas

### HU-01: Catálogo de Medicamentos con Stock en Tiempo Real y Documentación OpenAPI 3 (Swagger)
* **Rama asignada:** eature/HU-01-catalogo-medicamentos-swagger
* **Responsable de implementación:** Andrés Camilo Sánchez Sánchez (@AndresSanchezIbero)
* **Categoría de Mantenimiento (ISO/IEC/IEEE 14764):** **Mantenimiento Adaptativo y Preventivo**
* **Descripción (Formato Ágil):** *Como* paciente o cuidador que consulta la plataforma MedicApp, *quiero* visualizar el catálogo actualizado de medicamentos con su concentración, presentación y estado de stock, respaldado por contratos REST documentados en Swagger OpenAPI 3.0, *para* prevenir errores de integración Cliente-Servidor y garantizar la trazabilidad técnica de la API.
* **Criterios de Aceptación y Componentes Modificados:**
  1. Configuración de CorsConfig.java y OpenApiConfig.java para habilitar la interoperabilidad CORS y la interfaz interactiva en /swagger-ui.html.
  2. Precarga automatizada en data.sql con medicamentos críticos (*Acetaminofén*, *Metformina*, *Insulina Glargina*, *Loratadina*, *Losartán*, *Omeprazol*) e inventarios asociados.
  3. Implementación de MedicamentoService.java y MedicamentoController.java (GET /api/v1/medicamentos).

---

### HU-02: Geolocalización de Farmacias Cercanas y Filtros Dinámicos por Distancia y Medicamento
* **Rama asignada:** eature/HU-02-geolocalizacion-farmacias-filtros
* **Responsable de implementación:** Angie Ortiz (@Angieortiz93)
* **Categoría de Mantenimiento (ISO/IEC/IEEE 14764):** **Mantenimiento Perfectivo / Evolutivo**
* **Descripción (Formato Ágil):** *Como* usuario que requiere reclamar una fórmula médica en Bogotá, *quiero* consultar el mapa de farmacias cercanas (*Farmatodo*, *Droguería San Jorge*, *Cruz Verde*) y filtrar en tiempo real por distancia (Distance) y medicamento disponible (Medication), *para* acudir únicamente a dispensarios con existencias confirmadas y evitar desplazamientos fallidos.
* **Criterios de Aceptación y Componentes Modificados:**
  1. Implementación en Back-end de FarmaciaService.java y FarmaciaController.java (GET /api/v1/farmacias con filtro opcional medicamentoId).
  2. Construcción de la vista interactiva FarmaciasMapaPage.jsx en React 18 con tarjetas de horario, dirección, distancia en kilómetros y estado de stock.

---

### HU-03: Autenticación, Validación Posológica y Manejo Global de Excepciones HTTP
* **Rama asignada:** eature/HU-03-autenticacion-y-solicitud-posologia
* **Responsable de implementación:** Andrés Camilo Sánchez Sánchez (@AndresSanchezIbero)
* **Categoría de Mantenimiento (ISO/IEC/IEEE 14764):** **Mantenimiento Correctivo y Preventivo**
* **Descripción (Formato Ágil):** *Como* paciente autenticado en MedicApp, *quiero* registrar solicitudes de medicamentos seleccionando posología estructurada (cantidad, unidad: *píldora/dosis/inhalación*, y frecuencia: *diario/semanal/mensual*) con validación estricta de errores (400 Bad Request, 404 Not Found, 500 Internal Server Error), *para* evitar solicitudes vacías o inconsistencias transaccionales en la base de datos.
* **Criterios de Aceptación y Componentes Modificados:**
  1. Implementación de GlobalExceptionHandler.java, ApiErrorResponse.java, BadRequestException.java y ResourceNotFoundException.java (@RestControllerAdvice).
  2. Implementación de SolicitudService.java y SolicitudController.java (POST /api/v1/solicitudes y GET /api/v1/solicitudes).
  3. Desarrollo de las vistas LoginPage.jsx, RegisterPage.jsx, HomePage.jsx y AgregarMedicamentosPage.jsx.

---

### HU-04: Historial Cronológico de Solicitudes y Generación de Comprobante en PDF
* **Rama asignada:** eature/HU-04-historial-solicitudes-comprobante-pdf
* **Responsable de implementación:** Angie Ortiz (@Angieortiz93)
* **Categoría de Mantenimiento (ISO/IEC/IEEE 14764):** **Mantenimiento Perfectivo / Evolutivo**
* **Descripción (Formato Ágil):** *Como* paciente usuario del sistema, *quiero* consultar el historial cronológico de mis solicitudes previas con su estado de procesamiento (*"Estado: Recibido"*) y descargar un comprobante estructurado en PDF, *para* contar con un soporte verificable al momento de reclamar mis medicamentos en el dispensario.
* **Criterios de Aceptación y Componentes Modificados:**
  1. Desarrollo de la pantalla HistorialSolicitudesPage.jsx con listado de solicitudes, fecha, código de radicado y ventana de previsualización/descarga de comprobante PDF.
  2. Integración y enrutamiento completo de vistas en App.jsx mediante eact-router-dom v6.

---

### HU-05: Módulo de Retroalimentación del Usuario y Métricas de Calidad del Mantenimiento
* **Rama asignada:** eature/HU-05-retroalimentacion-metricas-mantenimiento
* **Responsable de implementación:** Angie Ortiz (@Angieortiz93) y Andrés Camilo Sánchez Sánchez (@AndresSanchezIbero)
* **Categoría de Mantenimiento (ISO/IEC/IEEE 14764):** **Mantenimiento Perfectivo y Preventivo (Evaluación de Calidad y Documentación)**
* **Descripción (Formato Ágil):** *Como* equipo de mantenimiento de software, *queremos* incorporar un módulo de evaluación de experiencia del usuario (encuesta dicotómica *Sí/No*, calificación de 1 a 5 estrellas y comentarios) junto con la documentación técnica de versionamiento en el repositorio, *para* medir el indicador de satisfacción del usuario y reducir la tasa de incidencias post-despliegue.
* **Criterios de Aceptación y Componentes Modificados:**
  1. Implementación de FeedbackService.java y FeedbackController.java (POST /api/v1/feedback y GET /api/v1/feedback).
  2. Desarrollo de la vista ExperienciaFeedbackPage.jsx en React 18.
  3. Actualización integral de README.md y docs/HISTORIAS_DE_USUARIO_MANTENIMIENTO.md con la trazabilidad del flujo GitFlow.
