# SaludCentral

Aplicación web para centralizar la gestión de servicios de salud: el usuario ingresa, selecciona su EPS y gestiona sus citas médicas y órdenes médicas desde un solo lugar.

Proyecto académico — Desarrollo de aplicaciones web, Corporación Universitaria Iberoamericana.

| Carpeta | Tecnología | Descripción |
|---|---|---|
| `microservicio-salud/` | Spring Boot 3.3 · Java 17 · MySQL | API REST de usuarios, citas y órdenes médicas (documentada con Swagger) |
| `frontend-saludcentral/` | React 18 · Vite · React Router · Axios | Interfaz web responsive |

## Requisitos

- Java 17 y Maven 3.9+
- MySQL 8 (usuario `root` / clave `root` por defecto, configurable)
- Node.js 18+ y npm

## 1. Ejecutar el back-end

```bash
cd microservicio-salud
mvn spring-boot:run
```

- API: `http://localhost:8080/api`
- **Swagger UI:** `http://localhost:8080/swagger-ui.html`
- Especificación OpenAPI (JSON): `http://localhost:8080/v3/api-docs`

La base de datos `microservicio_salud` se crea sola. Variables de entorno opcionales:

| Variable | Por defecto |
|---|---|
| `DB_URL` | `jdbc:mysql://localhost:3306/microservicio_salud?...` |
| `DB_USER` / `DB_PASSWORD` | `root` / `root` |
| `PORT` | `8080` |
| `CORS_ORIGINS` | `http://localhost:5173` (separar varios con coma) |

## 2. Ejecutar el front-end

```bash
cd frontend-saludcentral
cp .env.example .env      # en Windows: copy .env.example .env
npm install
npm run dev
```

Abrir `http://localhost:5173`.

## 3. Datos de prueba

1. Regístrate como **Médico** (ej. documento `2000`, especialidad Medicina general).
2. Cierra sesión y regístrate como **Paciente** (ej. documento `1000`).
3. Como paciente: elige EPS → **Mis citas** → **Agendar cita** con el médico creado.
4. Ingresa como médico (`2000`) → **Agenda** → **Emitir orden** para esa cita.
5. Ingresa como paciente → **Mis órdenes** para ver la orden.

> El ingreso es de demostración (solo con número de documento) porque el back-end aún no maneja contraseñas.

## Funcionalidades

**Paciente:** registro e ingreso, selección de EPS y régimen, panel con resumen, agendar/consultar/filtrar/cancelar citas, consultar órdenes médicas (búsqueda y filtro por tipo).

**Médico:** agenda de citas asignadas, emisión de órdenes médicas (asociadas o no a una cita), listado de órdenes emitidas.

## Conceptos aplicados en el front-end

| Concepto | Dónde |
|---|---|
| Context API + `useContext` | `src/context/AuthContext.jsx` (sesión y EPS compartidas) |
| `useState` | Formularios y filtros en todas las páginas |
| `useEffect` | Carga de datos al montar (`Dashboard.jsx`, `Orders.jsx`, `Agenda.jsx`) |
| `useReducer` | Estado de citas: `src/reducers/appointmentsReducer.js` en `Appointments.jsx` y `Agenda.jsx` |
| Axios | Instancia + interceptor de errores en `src/api/axiosClient.js`; endpoints en `src/api/services.js` |
| Rutas y navegación | `src/App.jsx` (rutas públicas, protegidas y por rol), `ProtectedRoute.jsx`, `NavLink` en `Layout.jsx` |
| REST con Swagger | `microservicio-salud/.../config/OpenApiConfig.java` y anotaciones `@Tag`/`@Operation` en los controladores |

## Despliegue

**Back-end (Render, Railway u otro con Docker):** usar el `Dockerfile` de `microservicio-salud/`, crear una base MySQL y definir `DB_URL`, `DB_USER`, `DB_PASSWORD` y `CORS_ORIGINS` con la URL del front.

**Front-end (Vercel o Netlify):** directorio raíz `frontend-saludcentral`, comando `npm run build`, carpeta de salida `dist`, variable `VITE_API_URL=https://<url-del-backend>/api`. Ya incluye `vercel.json` y `public/_redirects` para que las rutas de React funcionen al recargar.
