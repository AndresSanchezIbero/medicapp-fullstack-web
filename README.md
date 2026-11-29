# MedicApp — Plataforma Web Full-Stack de Consulta de Disponibilidad y Geolocalización Farmacéutica

![Java 17](https://img.shields.io/badge/Java-17-007396?logo=openjdk&logoColor=white)
![Spring Boot 3](https://img.shields.io/badge/Spring_Boot-3.2.x-6DB33F?logo=springboot&logoColor=white)
![React 18](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite&logoColor=white)
![Swagger OpenAPI](https://img.shields.io/badge/Swagger-OpenAPI_3.0-85EA2D?logo=swagger&logoColor=black)
![H2 Database](https://img.shields.io/badge/Database-H2_In--Memory-003B57)

**MedicApp** es una solución tecnológica web Full-Stack diseñada para mitigar el impacto de la crisis de desabastecimiento y distribución de medicamentos en Colombia. Su propósito principal es permitir a pacientes, familiares y cuidadores **consultar en tiempo real la disponibilidad de medicamentos y la ubicación exacta de farmacias o dispensarios cercanos con stock disponible antes de salir de casa**, evitando desplazamientos innecesarios, largas filas en puntos de atención de las EPS y pérdidas de tiempo y dinero.

---

## 1. Propósito y Funcionalidades Clave

La plataforma se fundamenta en el diseño interactivo prototipado en **Figma** ([Actividad 2 - Análisis del proyecto para realizar una aplicación web](https://www.figma.com/design/nOidhNvEHzfShH2y4cZd4r/Actividad-2---An%C3%A1lisis-del-proyecto-para-realizar-una-aplicaci%C3%B3n-web?node-id=1-3)) y abarca cuatro pilares funcionales:

1. **Acceso y Panel Principal (`Login`, `Crear Cuenta` y `Home Dashboard`):** Autenticación de usuarios y panel central personalizado (*"Hola, Emma!"*) con acceso directo a los módulos principales y asistente de soporte rápido.
2. **Validación de Disponibilidad y Carga de Fármacos (`Agregar Medicamentos`):** Buscador de medicamentos (ej. *Acetaminofén*, *Metformina*, *Insulina*, *Loratadina*), selector de posología en 3 columnas (cantidad, unidad: *píldora / dosis / inhalación*, y frecuencia: *diario / semanal / mensual*), edición de ítems y envío de solicitudes.
3. **Geolocalización y Stock por Farmacia (`Farmacias Cercanas`):** Visualización de dispensarios en Bogotá (*Farmatodo*, *Droguería San Jorge*, *Cruz Verde*) con horarios de apertura/cierre, validación de existencias en tiempo real y filtros rápidos por distancia (`Distance`) y medicamento (`Medication`).
4. **Seguimiento, Historial PDF y Calidad (`Historia de Solicitudes` y `Retroalimentación`):** Registro cronológico de solicitudes previas con estado (*"Estado: Recibido"*), generación/descarga de comprobante en PDF y evaluación de la experiencia del servicio (preguntas `Sí / No`, calificación de 1 a 5 estrellas y comentarios adicionales).

---

## 2. Arquitectura Cliente-Servidor y Estructura del Monorepo

El sistema implementa una arquitectura **Cliente-Servidor desacoplada** comunicada mediante una **API RESTful** sobre el protocolo **HTTP/HTTPS** con intercambio de payloads en formato **JSON**:

```text
medicapp-fullstack-web/
├── backend/                  # API RESTful en Java 17 + Spring Boot 3
│   ├── src/main/java/.../
│   │   ├── config/           # Configuración CORS, OpenAPI/Swagger y DataSeeder inicial
│   │   ├── controller/       # Controladores REST (@RestController) documentados con Swagger
│   │   ├── entities/         # Entidades JPA (@Entity), DTOs y Enums del dominio
│   │   ├── exception/        # Manejo global de excepciones (@ControllerAdvice: 400, 404, 500)
│   │   ├── repository/       # Interfaces Spring Data JPA (@Repository)
│   │   └── services/         # Lógica de negocio, validación de stock y transacciones (@Service)
│   ├── src/main/resources/
│   │   └── application.yml   # Configuración de servidor (puerto 8080), H2 y Springdoc
│   └── pom.xml               # Dependencias Maven del Back-end
├── frontend/                 # SPA en React 18 + Vite
│   ├── src/
│   │   ├── components/       # Componentes reutilizables (Navbar, tarjetas, modales)
│   │   ├── context/          # Estado global con Context API + useReducer / useState / useEffect
│   │   ├── pages/            # Vistas alineadas con Figma (Login, Registro, Home, Solicitud, Mapa, Historial, Feedback)
│   │   ├── services/         # Cliente HTTP Axios (api.js) con interceptores y manejo de errores
│   │   ├── App.jsx           # Configuración de rutas con react-router-dom
│   │   └── main.jsx          # Punto de entrada de React y estilos (tipografía Epilogue y acentos #38E078 / verde menta)
│   └── package.json          # Dependencias NPM del Front-end
├── docs/                     # Documentación académica (Actividad 4 en formato Normas APA 7.ª edición)
├── .gitignore                # Exclusión de binarios, node_modules, target y variables de entorno
└── README.md                 # Documentación general del repositorio
```

---

## 3. Stack Tecnológico

| Capa | Tecnología | Propósito en `MedicApp` |
| :--- | :--- | :--- |
| **Back-end** | **Java 17 + Spring Boot 3** | Construcción del servidor web y exposición de endpoints RESTful (`/api/v1/...`). |
| **Persistencia** | **Spring Data JPA + H2 Database** | Base de datos relacional en memoria con precarga automática de fármacos, farmacias y solicitudes. |
| **Documentación API** | **Springdoc OpenAPI 3 / Swagger UI** | Documentación interactiva de contratos REST, métodos HTTP y códigos de estado (`200`, `201`, `400`, `404`, `500`). |
| **Front-end** | **React 18 + Vite** | Interfaz de usuario reactiva basada en componentes con tipografía *Epilogue* y paleta verde menta. |
| **Estado y Rutas** | **Context API + Hooks + React Router v6** | Gestión centralizada del estado (`useState`, `useEffect`, `useContext`, `useReducer`) y navegación SPA. |
| **Cliente HTTP** | **Axios** | Consumo asíncrono de la API REST del Back-end con manejo centralizado de respuestas y errores. |

---

## 4. Instrucciones de Instalación y Ejecución Local

### Prerrequisitos
* **Java JDK 17** o superior y **Maven 3.8+** (o usar el wrapper incluido).
* **Node.js 18+** y **npm**.

### 4.1 Levantar el Servidor Back-end (Spring Boot)

1. Abrir una terminal y ubicarse en la carpeta `backend`:
   ```bash
   cd backend
   ```
2. Compilar y ejecutar la aplicación con Maven:
   ```bash
   mvn spring-boot:run
   ```
3. Una vez iniciado en `http://localhost:8080`, estarán disponibles los siguientes recursos:
   * **API Base URL:** `http://localhost:8080/api/v1`
   * **Swagger UI (Documentación Interactiva):** `http://localhost:8080/swagger-ui.html`
   * **OpenAPI JSON Spec:** `http://localhost:8080/v3/api-docs`
   * **Consola H2 Database:** `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:medicappdb`, Usuario: `sa`, Contraseña: *vacía*)

### 4.2 Levantar el Cliente Front-end (React + Vite)

1. Abrir una segunda terminal y ubicarse en la carpeta `frontend`:
   ```bash
   cd frontend
   ```
2. Instalar las dependencias del proyecto:
   ```bash
   npm install
   ```
3. Iniciar el servidor de desarrollo de Vite:
   ```bash
   npm run dev
   ```
4. Abrir en el navegador la dirección indicada (por defecto `http://localhost:5173`).

---

## 5. Autor e Información Académica

* **Autor:** Andrés Camilo Sánchez Sánchez
* **Institución:** Corporación Universitaria Iberoamericana — Facultad de Ingeniería
* **Asignatura:** Electiva - Desarrollo de aplicaciones web
* **Docente:** Diana Marcela Toquica Rodríguez
* **Repositorio Público:** [https://github.com/AndresSanchezIbero/medicapp-fullstack-web](https://github.com/AndresSanchezIbero/medicapp-fullstack-web)

---

## 6. Proceso de Mantenimiento Colaborativo y Control de Versiones (Actividad 4 — IBERO)

En el marco del módulo **Mantenimiento de Software** (orientado por el **Ing. Rogelio Vásquez Bernal, Mg.**), este repositorio implementa un flujo de trabajo colaborativo basado en **GitFlow** (main $\leftarrow$ develop $\leftarrow$ eature/HU-01..05) aplicando las categorías de mantenimiento del estándar **ISO/IEC/IEEE 14764:2022** y la guía **SWEBOK v3.0**:

| Código HU | Rama en Git / GitHub | Categoría de Mantenimiento | Responsable Técnico | Estado |
| :---: | :--- | :--- | :--- | :---: |
| **HU-01** | eature/HU-01-catalogo-medicamentos-swagger | Adaptativo y Preventivo | @AndresSanchezIbero | ✅ Integrada en develop y main |
| **HU-02** | eature/HU-02-geolocalizacion-farmacias-filtros | Perfectivo / Evolutivo | @Angieortiz93 | ✅ Integrada en develop y main |
| **HU-03** | eature/HU-03-autenticacion-y-solicitud-posologia | Correctivo y Preventivo | @AndresSanchezIbero | ✅ Integrada en develop y main |
| **HU-04** | eature/HU-04-historial-solicitudes-comprobante-pdf | Perfectivo / Evolutivo | @Angieortiz93 | ✅ Integrada en develop y main |
| **HU-05** | eature/HU-05-retroalimentacion-metricas-mantenimiento | Perfectivo y Métricas de Calidad | @Angieortiz93 & @AndresSanchezIbero | ✅ Integrada en develop y main |

Para consultar el detalle técnico de cada Historia de Usuario y sus criterios de aceptación, véase [docs/HISTORIAS_DE_USUARIO_MANTENIMIENTO.md](docs/HISTORIAS_DE_USUARIO_MANTENIMIENTO.md).
