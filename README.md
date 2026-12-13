# Sistema Web Configurable para la Gestión Académica

Aplicación web modular para apoyar la administración de los procesos académicos de una institución educativa. El sistema organiza sus funcionalidades en módulos de frontend y servicios de backend expuestos mediante una API REST, con PostgreSQL como sistema de gestión de base de datos.

## 1. Funcionalidades y módulos

La interfaz está organizada en los siguientes módulos:

| Módulo | Descripción |
|---|---|
| Panel principal (`dashboard`) | Punto de entrada y accesos a las áreas del sistema. |
| Usuarios y permisos (`users`) | Interfaz para administrar usuarios, roles y permisos. |
| Personas y perfiles (`people`) | Gestión de perfiles de estudiantes y docentes. |
| Períodos y asignaturas (`academic-offer`) | Administración de períodos académicos y asignaturas. |
| Grupos académicos (`groups`) | Organización de grupos, asignaturas, períodos y docentes. |
| Matrículas (`enrollments`) | Interfaz de gestión de matrículas. |
| Evaluaciones (`evaluations`) | Interfaz para administrar evaluaciones y resultados. |
| Mis grupos (`my-groups`) | Consulta de grupos asociados al perfil docente. |
| Mi información académica (`my-academic-info`) | Consulta de información académica del estudiante. |
| Configuración institucional (`institution`) | Administración de parámetros institucionales. |

El módulo de autenticación (`auth`) gestiona el inicio de sesión y la recuperación de la sesión. La navegación entre los módulos se centraliza en `frontend/src/App.jsx` y los accesos se presentan desde el Dashboard.

**Estado funcional:** las pantallas y la navegación de los módulos están implementadas. Algunas interfaces todavía utilizan datos locales o de demostración; por tanto, no todas las operaciones de registro, consulta, edición y eliminación están conectadas a la persistencia de PostgreSQL.

## 2. Tecnologías

### Frontend

- JavaScript y JSX.
- React 19.3.1.
- React DOM 19.3.1.
- Vite 8.3.6.
- CSS.

### Backend y persistencia

- Node.js.
- Express 5.3.0.
- PostgreSQL (entorno de desarrollo verificado con PostgreSQL 18.7).
- `pg` 8.23.1 para la conexión con PostgreSQL.
- `dotenv` 18.0.9 para cargar variables de entorno.
- `bcryptjs` 3.0.3 y `jsonwebtoken` 9.0.3, utilizados por el componente de autenticación.
- `cors` 2.8.6.
- `nodemon` 3.1.11 como dependencia de desarrollo del backend.

### Herramientas de desarrollo

- Git y GitHub.
- Visual Studio Code.
- ESLint y Prettier en el frontend.

## 3. Arquitectura y organización

La solución separa la interfaz, los servicios HTTP y el acceso a datos.

### Frontend

El frontend está desarrollado con React. Sus módulos se encuentran en `frontend/src/modules/`; los componentes compartidos están en `frontend/src/components/`. Los archivos `App.jsx`, `App.css` e `index.css` coordinan la aplicación y sus estilos generales.

### Backend

El backend utiliza Express y organiza responsabilidades en las siguientes capas:

- `routes/`: declara las rutas de la API.
- `controllers/`: recibe solicitudes y prepara respuestas HTTP.
- `services/`: concentra la lógica de aplicación.
- `repositories/`: contiene operaciones de acceso a datos.
- `models/`: representa entidades utilizadas por la aplicación.
- `middlewares/`: incluye middleware, entre ellos el de autenticación.
- `config/`: contiene la configuración de conexión con PostgreSQL.

El punto de entrada de Express es `backend/src/app.js`; el servidor se inicia desde `backend/server.js` en el puerto 3000.

### Base de datos

La aplicación utiliza PostgreSQL y el esquema `public`. En la instancia de desarrollo revisada se identificaron 14 tablas: `personas`, `estudiantes`, `docentes`, `asignaturas`, `periodos_academicos`, `grupos_academicos`, `matriculas`, `evaluaciones`, `calificaciones`, `usuarios`, `roles`, `permisos`, `usuario_rol` y `rol_permiso`.

El modelo utiliza claves primarias, claves foráneas, restricciones de integridad, índices y secuencias. La estructura observada en el entorno de desarrollo contiene 82 columnas y 16 restricciones de clave foránea.

## 4. API REST

El backend declara los siguientes prefijos de rutas:

| Prefijo | Recurso |
|---|---|
| `/api/auth` | Autenticación y consulta de sesión. |
| `/api/estudiantes` | Estudiantes. |
| `/api/docentes` | Docentes. |
| `/api/asignaturas` | Asignaturas. |
| `/api/matriculas` | Matrículas. |
| `/api/periodos-academicos` | Períodos académicos. |
| `/api/grupos-academicos` | Grupos académicos. |
| `/api/evaluaciones` | Evaluaciones. |
| `/api/calificaciones` | Calificaciones. |

Las rutas académicas declaran operaciones HTTP GET, POST, PUT y DELETE. Las rutas de autenticación incluyen operaciones POST y GET. La existencia de una ruta no implica que todas sus operaciones hayan sido verificadas funcionalmente ni que todas las pantallas del frontend tengan persistencia conectada.

El middleware de manejo de errores está incorporado en `backend/src/app.js`. Express utiliza `cors` y el análisis de cuerpos JSON.

## 5. Requisitos previos

- Node.js y npm instalados.
- PostgreSQL instalado y en ejecución.
- Una base de datos PostgreSQL configurada para la aplicación.
- Git para clonar el repositorio.

El entorno de desarrollo utilizado para verificar el proyecto trabajó con Node.js 26.14.0 y PostgreSQL 18.7.

## 6. Clonar el repositorio

```bash
git clone https://github.com/fredy2013/sistema-web-gestion-academica.git
cd sistema-web-gestion-academica
```

## 7. Configurar la base de datos y las variables de entorno

La conexión de PostgreSQL se configura en `backend/.env`. Crear ese archivo localmente y definir las variables siguientes con los datos de la instalación:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=gestion_academica_db
DB_USER=usuario_postgres
DB_PASSWORD=contraseña_local
JWT_SECRET=secreto_aleatorio_largo_y_privado
```

Los valores anteriores son ejemplos de configuración; deben sustituirse por los valores propios del entorno. `JWT_SECRET` debe ser un secreto aleatorio y privado. No reutilizar los valores de ejemplo.

No publicar `backend/.env`, contraseñas, tokens ni otros secretos en Git. El archivo `.gitignore` del proyecto excluye los archivos `.env*`.

### Nota sobre el esquema SQL disponible

El archivo `database/esquema_academico.sql` contiene instrucciones de creación y adaptación del modelo académico. Entre ellas hay sentencias `ALTER TABLE` que requieren que existan previamente las tablas `estudiantes`, `docentes`, `asignaturas` y `matriculas`. Por ello, este archivo no constituye por sí solo un instalador completo desde una base de datos vacía. Antes de ejecutarlo en otra instalación, se debe disponer de la estructura inicial requerida y revisar el orden de aplicación de los scripts.

## 8. Instalar y ejecutar el backend

Abrir una terminal en la carpeta del proyecto y ejecutar:

```bash
cd backend
npm install
npm run dev
```

El servidor de desarrollo utiliza Nodemon y escucha en el puerto 3000:

```text
http://localhost:3000
```

Para iniciar el backend sin Nodemon:

```bash
npm start
```

Mantener la terminal del backend abierta mientras se utiliza la aplicación.

## 9. Instalar y ejecutar el frontend

Abrir una segunda terminal en la carpeta principal del proyecto y ejecutar:

```bash
cd frontend
npm install
npm run dev
```

Vite inicia la aplicación de desarrollo en:

```text
http://localhost:5173
```

Mantener abierta la terminal del frontend mientras se utiliza la aplicación.

## 10. Compilar y comprobar el frontend

Desde la carpeta `frontend`:

```bash
npm run build
```

El proyecto también dispone de los siguientes comandos:

```bash
npm run lint
npm run preview
npm run format:check
```

`npm run build` genera la compilación de producción. `npm run lint` ejecuta ESLint; `npm run preview` permite previsualizar la compilación y `npm run format:check` comprueba el formato con Prettier.

## 11. Estado de integración y verificaciones realizadas

En el entorno local se comprobaron los siguientes aspectos:

- Inicio de sesión con el perfil administrador y recuperación de la sesión al actualizar la aplicación.
- Navegación desde el Dashboard hacia los diez módulos visibles y retorno al panel principal.
- Respuesta HTTP 200 del frontend en `http://localhost:5173/`.
- Respuesta HTTP 200 de la ruta `http://localhost:3000/api/estudiantes` durante la comprobación local.
- Compilación del frontend mediante `npm run build`.
- Existencia de las 14 tablas y consulta de columnas y relaciones en PostgreSQL.
- Publicación del código fuente en GitHub, rama `main`, commit `e003439`.

Estas verificaciones corresponden a las pruebas efectivamente realizadas en el entorno de desarrollo. No representan una validación completa de todas las operaciones CRUD ni de todos los flujos entre módulos. Varias interfaces continúan usando datos locales de demostración y la conexión integral de todas sus operaciones a PostgreSQL permanece como trabajo de desarrollo.

## 12. Repositorio

Repositorio de código fuente:

https://github.com/fredy2013/sistema-web-gestion-academica

La rama principal de trabajo es `main`.

## 13. Estructura general del proyecto

```text
SistemaWebGestionAcademica/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── repositories/
│   │   ├── routes/
│   │   └── services/
│   ├── server.js
│   ├── package.json
│   └── .env                 # configuración local; no publicar
├── database/
│   └── esquema_academico.sql
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── modules/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
├── .gitignore
└── README.md
```

---

**Nota de mantenimiento:** mantener este documento actualizado cuando cambien las dependencias, rutas de la API, variables de entorno, estructura de la base de datos o instrucciones de ejecución.

## Prototipo de Machine Learning – Recomendaciones académicas

El proyecto incorpora un prototipo de Machine Learning orientado al análisis del desempeño académico y la generación de recomendaciones de apoyo para los estudiantes.

### Tecnología utilizada

- **TensorFlow.js:** biblioteca de JavaScript utilizada para construir, entrenar y ejecutar el modelo de Machine Learning.
- **JavaScript y React:** tecnologías utilizadas para implementar la funcionalidad y su interfaz dentro del frontend.

### Funcionamiento

El prototipo utiliza una red neuronal que procesa tres indicadores académicos:

- Promedio académico (escala de 0 a 5).
- Porcentaje de evaluaciones aprobadas (0 a 100 %).
- Variación de las calificaciones (-4 a +4).

A partir de estos indicadores, el modelo genera una de las siguientes clasificaciones:

1. Desempeño satisfactorio.
2. Requiere refuerzo académico.
3. Requiere acompañamiento prioritario.

Cada clasificación presenta una recomendación orientativa para apoyar el seguimiento del desempeño estudiantil.

### Alcance del prototipo

El modelo fue entrenado con 30 registros académicos sintéticos y probado mediante tres casos de demostración. Actualmente funciona de manera independiente, utilizando datos ficticios, sin consultar ni modificar los registros de PostgreSQL.

Los resultados permiten demostrar el funcionamiento básico de la tecnología. Para una implementación institucional se requiere integrar información académica real, ampliar los datos de entrenamiento y validar el rendimiento del modelo.

**Ubicación del módulo:** `frontend/src/modules/academic-prediction/`
