# Actividad 4 - Tecnología front end en la construcción de una aplicación web II

**Andres Camilo Sanchez Sanchez**  
Facultad de Ingeniería, Corporación Universitaria Iberoamericana  
`26102026_C2_202634`: Electiva - Desarrollo de aplicaciones web  
Docente: **DIANA TOQUICA**  
29 de noviembre de 2026  

---

## Enlaces Públicos de Verificación Académica

* **Repositorio Público en GitHub (Código Fuente Back-end, Front-end y Documentación):** [https://github.com/AndresSanchezIbero/medicapp-fullstack-web](https://github.com/AndresSanchezIbero/medicapp-fullstack-web)
* **Prototipo Funcional en Figma (7 Pantallas UI/UX de MedicApp):** [https://www.figma.com/design/nOidhNvEHzfShH2y4cZd4r/Actividad-2---An%C3%A1lisis-del-proyecto-para-realizar-una-aplicaci%C3%B3n-web?node-id=1-3](https://www.figma.com/design/nOidhNvEHzfShH2y4cZd4r/Actividad-2---An%C3%A1lisis-del-proyecto-para-realizar-una-aplicaci%C3%B3n-web?node-id=1-3)

---

## 1. Introducción

La evolución de la ingeniería de software orientada a la web ha consolidado el paradigma de las arquitecturas Cliente-Servidor desacopladas, en las cuales la responsabilidad del sistema se distribuye estratégicamente entre una capa de presentación interactiva (*Front-end*) y una capa de procesamiento, lógica de negocio y persistencia transaccional (*Back-end*) (Pérez Ibarra et al., 2021). Como se ha analizado a lo largo de los encuentros sincrónicos de la asignatura (Toquica Rodríguez, 2026), el *Front-end* no se limita a la apariencia estética o cromática de una interfaz, sino que cumple responsabilidades funcionales críticas: estructurar semánticamente el contenido mediante HTML5, definir la jerarquía visual, tipográfica y el diseño responsivo mediante CSS3, y dotar de comportamiento dinámico, validación preventiva de formularios, captura de eventos y comunicación asíncrona mediante JavaScript y bibliotecas reactivas como ReactJS (Regla, 2014; Valdivia Caballero, 2021).

En continuidad con la propuesta arquitectónica formulada en la Actividad 2 para el proyecto informático **`MedicApp`** —cuyo propósito es mitigar la crisis de desabastecimiento de medicamentos en Colombia permitiendo a pacientes y cuidadores consultar en tiempo real la disponibilidad de fármacos, geolocalizar dispensarios cercanos en Bogotá, radicar pedidos con posología exacta y descargar su historial en PDF—, el presente documento aborda la construcción e integración *Full-Stack* de la plataforma (Martínez Martínez, 2021; Sánchez Sánchez, 2026).

En la primera sección del desarrollo se definen rigurosamente, explicando qué son, cuál es su funcionalidad técnica e ilustrándolos con fragmentos reales implementados en `MedicApp`, los siete ejes tecnológicos requeridos: (a) Servicios REST documentados con Swagger / OpenAPI 3.0; (b) ReactJS y su arquitectura basada en componentes; (c) React Hooks (`useState`, `useContext`, `useEffect` y `useReducer`); (d) Context API para la gestión global del estado; (e) Peticiones HTTP asíncronas con Axios; (f) Rutas y navegación SPA mediante React Router; y (g) Estrategia de despliegue y publicación. Posteriormente, se presenta y explica de manera estructurada la arquitectura y codificación tanto del servidor *Back-end* (Java 17, Spring Boot 3, Spring Data JPA, base de datos H2 en memoria y manejo global de excepciones HTTP `400`, `404` y `500`) como del cliente *Front-end* (React 18 + Vite, tipografía oficial *Epilogue* y paleta verde menta `#38E078` fiel al prototipo de Figma).

---

## 2. Conceptualización Tecnológica Aplicada a MedicApp

### 2.1 REST con Swagger (OpenAPI 3.0)

* **¿Qué es?:** REST (*Representational State Transfer*) es un estilo arquitectónico para sistemas distribuidos sobre la web, propuesto por Fielding (2000), que modela los datos del dominio como *recursos* identificables mediante URIs únicas (por ejemplo, `/api/v1/medicamentos` o `/api/v1/solicitudes`) y los manipula de forma sin estado (*stateless*) utilizando los métodos estándar del protocolo HTTP (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) e intercambiando representaciones en formato JSON (*JavaScript Object Notation*). Por su parte, **Swagger** (implementado en Spring Boot 3 mediante la especificación *Springdoc OpenAPI 3.0*) es un marco de herramientas que inspecciona las anotaciones de los controladores REST en tiempo de ejecución para generar automáticamente una documentación técnica viva y una interfaz gráfica interactiva (*Swagger UI*) (Sadi & Yu, 2021; Pérez Ibarra et al., 2021).
* **¿Cuál es su funcionalidad?:** Su funcionalidad principal consiste en formalizar el contrato de comunicación entre el *Back-end* y el *Front-end*. A través de Swagger UI (`/swagger-ui.html`), los desarrolladores y evaluadores pueden visualizar todos los *endpoints* disponibles, conocer la estructura exacta de los objetos JSON de entrada (*Request Body*) y salida (*Response*), verificar los códigos de estado HTTP (`200 OK`, `201 Created`, `400 Bad Request`, `404 Not Found`, `500 Internal Server Error`) y ejecutar pruebas de integración directamente desde el navegador (Toquica Rodríguez, 2026).
* **Ejemplo aplicado en `MedicApp`:** En `SolicitudController.java`, se exponen y documentan con `@Tag`, `@Operation` y `@ApiResponses` los servicios para consultar el historial cronológico (Figura 6 de Figma) y radicar nuevas solicitudes de medicamentos (Figura 4 de Figma):

```java
// Archivo: backend/src/main/java/co/edu/ibero/medicapp/controller/SolicitudController.java
@RestController
@RequestMapping("/api/v1/solicitudes")
@Tag(name = "3. Solicitudes e Historial", description = "Endpoints para radicar pedidos y consultar historial")
public class SolicitudController {

    private final SolicitudService solicitudService;

    @PostMapping
    @Operation(summary = "Enviar una nueva solicitud de medicamentos",
               description = "Procesa y guarda una solicitud con cantidad, unidad y frecuencia.")
    @ApiResponses({
        @ApiResponse(responseCode = "201", description = "Solicitud creada y radicada exitosamente"),
        @ApiResponse(responseCode = "400", description = "Error de validación o lista vacía")
    })
    public ResponseEntity<SolicitudMedicamento> crearSolicitud(@Valid @RequestBody SolicitudRequestDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(solicitudService.crearSolicitud(dto));
    }
}
```

### 2.2 ReactJS

* **¿Qué es?:** ReactJS es una biblioteca declarativa de JavaScript de código abierto orientada a la construcción de interfaces de usuario interactivas mediante una arquitectura basada en componentes reutilizables y el uso de un DOM Virtual (*Virtual Document Object Model*) en memoria (Valdivia Caballero, 2021; Pérez Ibarra et al., 2021).
* **¿Cuál es su funcionalidad?:** Permite dividir una interfaz compleja en piezas independientes y encapsuladas llamadas componentes funcionales, los cuales reciben propiedades (`props`), administran su propio estado reactivo y retornan elementos visuales escritos en sintaxis JSX. Cuando los datos cambian, el algoritmo de reconciliación de React actualiza únicamente los nodos del DOM que sufrieron modificaciones, ofreciendo alto rendimiento y una experiencia de usuario (UX) fluida sin recargar la página completa (Martínez Martínez, 2021; Toquica Rodríguez, 2026).
* **Ejemplo aplicado en `MedicApp`:** Se construyó el componente reutilizable `PhoneFrame.jsx`, que encapsula el marco visual móvil del prototipo de Figma (barra de estado `10:45`, cabecera con flecha de retorno y barra inferior Android):

```jsx
// Archivo: frontend/src/components/PhoneFrame.jsx
export default function PhoneFrame({ title, backTo, rightElement, children }) {
  const navigate = useNavigate();
  return (
    <div className="phone-frame">
      <div className="mobile-statusbar"><span>10:45 💬</span><span>📶 📡 🔋</span></div>
      {title && (
        <div className="screen-header">
          {backTo ? <button className="back-btn" onClick={() => navigate(backTo)}>←</button> : <span />}
          <h1 className="screen-title">{title}</h1>
          <div>{rightElement}</div>
        </div>
      )}
      <div className="screen-body">{children}</div>
    </div>
  );
}
```

### 2.3 Hooks en React (`useState`, `useContext`, `useEffect` y `useReducer`)

* **¿Qué son y cuál es su funcionalidad?:** Los Hooks son funciones nativas de React que permiten a los componentes funcionales conectarse al estado reactivo, al ciclo de vida y al contexto global sin necesidad de escribir clases (Valdivia Caballero, 2021):
  1. **`useState`:** Declara variables de estado local reactivo. Al invocar su función actualizadora, React re-renderiza la vista automáticamente. En `ExperienciaFeedbackPage.jsx` (Figura 7) controla las respuestas `Sí o No` y las estrellas de 1 a 5:
     ```jsx
     const [entregadoATiempo, setEntregadoATiempo] = useState(true);
     const [facilesDeUsar, setFacilesDeUsar] = useState(true);
     const [estrellas, setEstrellas] = useState(5);
     ```
  2. **`useEffect`:** Ejecuta efectos secundarios asíncronos durante el ciclo de vida del componente (montaje, actualización o desmontaje). En `MedicAppContext.jsx` dispara la carga inicial de medicamentos, farmacias y solicitudes desde Spring Boot al montar la aplicación:
     ```jsx
     useEffect(() => {
       cargarDatosBackend(); // Ejecuta GET /medicamentos, GET /farmacias y GET /solicitudes
     }, []);
     ```
  3. **`useReducer`:** Administra estados complejos mediante una función reductora pura `(state, action) => newState`. En `MedicAppContext.jsx` gestiona la lista de medicamentos en borrador de la pantalla *"Agregar Medicamentos"* (Figura 4 de Figma) con las acciones `ADD_ITEM`, `UPDATE_ITEM` y `REMOVE_ITEM`:
     ```jsx
     function draftSolicitudReducer(state, action) {
       switch (action.type) {
         case 'ADD_ITEM':
           return [...state, { ...action.payload, tempId: `item-${Date.now()}` }];
         case 'UPDATE_ITEM':
           return state.map((item) => item.tempId === action.payload.tempId ? { ...item, ...action.payload } : item);
         case 'REMOVE_ITEM':
           return state.filter((item) => item.tempId !== action.payload);
         default:
           return state;
       }
     }
     const [draftItems, dispatchDraft] = useReducer(draftSolicitudReducer, initialDraftItems);
     ```
  4. **`useContext`:** Consume directamente el valor de un contexto global de React sin pasar `props` manualmente por cada nivel intermedio. En `MedicApp` se encapsula en el custom hook `useMedicApp()`:
     ```jsx
     export const useMedicApp = () => {
       const context = useContext(MedicAppContext);
       if (!context) throw new Error('useMedicApp debe utilizarse dentro de un MedicAppProvider');
       return context;
     };
     ```

### 2.4 Context API

* **¿Qué es?:** Es el mecanismo nativo de gestión de estado global de React compuesto por `createContext()`, un componente `<Provider>` y consumidores vía `useContext` (Valdivia Caballero, 2021).
* **¿Cuál es su funcionalidad?:** Centraliza en una única fuente de verdad el usuario autenticado (*"Hola, Emma!"*), el catálogo de medicamentos, las farmacias geolocalizadas en Bogotá, el borrador de la solicitud y el historial cronológico, permitiendo que un pedido creado en la Figura 4 se refleje de inmediato en la Figura 6.

### 2.5 Peticiones HTTP con Axios

* **¿Qué es?:** Axios es un cliente HTTP basado en promesas para JavaScript que simplifica las peticiones asíncronas RESTful desde el navegador hacia el servidor Back-end (Pérez Ibarra et al., 2021; Martínez Martínez, 2021).
* **¿Cuál es su funcionalidad?:** Transforma automáticamente los datos a formato JSON, permite definir una instancia con `baseURL` (`http://localhost:8080/api/v1`) y provee interceptores (`interceptors.response`) para capturar y estandarizar errores HTTP `400`, `404` y `500`.

### 2.6 Rutas y Navegación (`react-router-dom` v6)

* **¿Qué es y cuál es su funcionalidad?:** Es la librería estándar de enrutamiento declarativo en React que permite navegar entre las 7 pantallas del prototipo de Figma (`/login`, `/registro`, `/home`, `/solicitar`, `/farmacias`, `/historial` y `/experiencia`) mediante `<BrowserRouter>`, `<Routes>`, `<Route>` y el hook `useNavigate()` sin recargar el navegador.

### 2.7 Despliegue

* **¿Qué es y cuál es su funcionalidad?:** Es el proceso de compilación, empaquetado y publicación del código fuente en repositorios públicos de GitHub y entornos de ejecución (`mvn spring-boot:run` / `mvn clean package` para el servidor Java + H2 en el puerto `8080`, y `npm run build` con Vite para generar los activos estáticos optimizados del Front-end).

---

## 3. Arquitectura y Explicación del Código de la Aplicación Web (Back-End y Front-End)

### 3.1 Servidor Back-End (`backend/` — Java 17 + Spring Boot 3 + H2 + Swagger)

| Paquete / Archivo Back-end | Componentes Principales | Responsabilidad Técnica y Algorítmica en `MedicApp` |
| :--- | :--- | :--- |
| `config/` (`CorsConfig`, `OpenApiConfig`) | `WebMvcConfigurer`, `OpenAPI Bean` | Habilita peticiones CORS desde React (`:5173`) para `GET`, `POST`, `PUT`, `PATCH` y `DELETE`, y configura Swagger UI (`/swagger-ui.html`). |
| `entities/` (Entidades JPA y DTOs) | `Medicamento`, `Farmacia`, `InventarioFarmacia`, `SolicitudMedicamento`, `ItemSolicitud`, `FeedbackExperiencia` | Modela las tablas relacionales en H2 con `@Entity`, `@OneToMany` y `@ManyToOne`, validaciones `@NotBlank`, `@Min`, `@Max` y metadatos `@Schema`. |
| `repository/` (Acceso a Datos) | `MedicamentoRepository`, `FarmaciaRepository`, `SolicitudRepository`, `FeedbackRepository` | Interfaces `JpaRepository` con consultas JPQL para ordenar farmacias por distancia en km y filtrar sedes con `stockDisponible > 0`. |
| `services/` (Lógica de Negocio) | `MedicamentoService`, `FarmaciaService`, `SolicitudService`, `FeedbackService` | Algoritmos transaccionales (`@Transactional`): validación de stock, construcción de resúmenes de medicamentos y verificación de existencia. |
| `controller/` (Capa RESTful) | `MedicamentoController`, `FarmaciaController`, `SolicitudController`, `FeedbackController` | Expone los endpoints bajo `/api/v1/...` devolviendo códigos HTTP `200`, `201` y `204`. |
| `exception/` (Detección de Errores) | `GlobalExceptionHandler` (`@RestControllerAdvice`), `ApiErrorResponse` | Intercepta fallos de validación (`@Valid`), recursos no encontrados o excepciones internas devolviendo JSON limpio con códigos `400`, `404` y `500`. |
| `resources/` (`application.yml`, `data.sql`) | Configuración H2 y Semilla SQL | Inicializa `jdbc:h2:mem:medicappdb` y precarga fármacos (*Acetaminofén*, *Metformina*, *Insulina*, *Loratadina*), farmacias de Bogotá (*Farmatodo*, *San Jorge*, *Cruz Verde*) e historial de *Emma*. |

### 3.2 Cliente Front-End (`frontend/` — React 18 + Vite + Tipografía *Epilogue* + `#38E078`)

| Vista / Componente React | Nodo y Figura en Figma | Funcionalidad Front-end e Integración HTTP con el Back-end |
| :--- | :--- | :--- |
| `LoginPage.jsx` | Nodo `2:32` (Figura 1 - Login) | Fondo con iconografía médica de baja opacidad, emblema circular con cruz verde, validación de correo/contraseña y redirección a `/home` o `/registro`. |
| `RegisterPage.jsx` | Nodo `59:50` (Figura 2 - Crear Cuenta) | Formulario controlado con `useState` para Nombre Completo, Correo, Contraseña y Confirmación. |
| `HomePage.jsx` | Nodo `4:213` (Figura 3 - Home Dashboard) | Saludo dinámico (*"Hola, Emma!"*), cierre de sesión, 4 tarjetas con botones verde menta y botón flotante de chat de soporte rápido. |
| `AgregarMedicamentosPage.jsx` | Nodo `2:31` (Figura 4 - Agregar Medicamentos) | Buscador conectado a `GET /api/v1/medicamentos`, selector de 3 columnas (`1/2/3`, `pildora/dosis/inalacion`, `diario/semanal/mensual`), lista editable con `useReducer` y envío `POST /api/v1/solicitudes`. |
| `FarmaciasMapaPage.jsx` | Nodo `12:113` (Figura 5 - Geolocalización) | Mapa interactivo de Bogotá con buscador y zoom (`+`/`-`), lista de farmacias con stock y horarios, botón *"Navegar"* y filtros *"Distance"* y *"Medication"* (`GET /api/v1/farmacias`). |
| `HistorialSolicitudesPage.jsx` | Nodo `14:391` (Figura 6 - Historia de Solicitudes) | Lista cronológica (`GET /api/v1/solicitudes`), generación de comprobante con *"Descargar PDF"* y redirección a la evaluación de experiencia. |
| `ExperienciaFeedbackPage.jsx` | Nodo `14:308` (Figura 7 - Evaluación de Servicio) | Preguntas dicotómicas *"SI o No"*, selector interactivo de 1 a 5 estrellas doradas y envío con `POST /api/v1/feedback`. |

---

## 4. Bibliografía (Normas APA 7.ª Edición)

* Córcoles Tendero, J. E. (2015). *Diseño de interfaces web*. RA-MA Editorial.
* Fielding, R. T. (2000). *Architectural styles and the design of network-based software architectures* [Tesis doctoral, University of California, Irvine]. UCI Campus Repository.
* Hung, J. C., & Wang, C.-C. (2021). Exploring the website object layout of responsive web design: results of eye tracking evaluations. *Journal of Supercomputing*, *77*(1), 343–365. https://doi.org/10.1007/s11227-020-03283-1
* Martínez Martínez, A. (2021). *Proyecto feedback backend y frontend web* [Trabajo de grado, Universitat Jaume I]. Repositori Universitat Jaume I.
* Morris, M. V. (2008). Contribución de la planeación al desarrollo Web: los wireframes. *ACIMED*, *17*(3), 1–9.
* Pérez Ibarra, S. G., Quispe, J. R., Mullicundo, F. F., & Lamas, D. A. (2021, 15–16 de abril). *Herramientas y tecnologías para el desarrollo web desde el frontend y backend* [Objeto de conferencia]. XXIII Workshop de Investigadores en Ciencias de la Computación (WICC 2021), Chilecito, La Rioja, Argentina.
* Regla, P. D. (2014). *Diseño, contenidos y desarrollo del front-end del sitio web del proyecto auralizarte* [Trabajo de grado, Universidad Pública de Navarra]. Academica-e.
* Sadi, M. H., & Yu, E. (2021). RAPID: a knowledge-based assistant for designing web APIs. *Requirements Engineering*, *26*(2), 185–236. https://doi.org/10.1007/s00766-020-00340-4
* Sánchez Sánchez, A. C. (2026). *Actividad 2 - Propuesta proyecto informático: Plataforma web MedicApp* [Manuscrito inédito]. Facultad de Ingeniería, Corporación Universitaria Iberoamericana.
* Toquica Rodríguez, D. M. (2026, noviembre). *Encuentros sincrónicos Unidad 2: Demostración práctica de servidor Backend, pruebas de endpoints HTTP e integración con tecnologías Front-end* [Transcripciones de clases magistrales]. Curso Electiva - Desarrollo de aplicaciones web, Corporación Universitaria Iberoamericana.
* Valdivia Caballero, J. J. (2021). *Modelo de procesos para el desarrollo del front-end de aplicaciones web* [Tesis de maestría, Universidad Nacional Mayor de San Marcos]. Cybertesis UNMSM (pp. 5–40).
