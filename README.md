# Sistema Web Configurable para la Gestión Académica

## 1. Descripción del proyecto

Proyecto formativo desarrollado en el programa Tecnología en Análisis y Desarrollo de Software (ADSO) del SENA, orientado a la gestión académica de una institución educativa.

El sistema busca facilitar la administración de la información académica mediante una aplicación web organizada por módulos, con una arquitectura de software por capas.

## 2. Tecnologías utilizadas

### Frontend

- **JavaScript:** lenguaje de programación.
- **React 19.3.1:** biblioteca para el desarrollo de interfaces de usuario.
- **JSX:** sintaxis para estructurar los componentes.
- **CSS:** estilos propios para la presentación de las interfaces.
- **Vite 8.3.6:** herramienta de desarrollo y compilación.

### Backend y base de datos

- **Node.js:** entorno de ejecución de JavaScript.
- **Express.js:** framework para el desarrollo del backend y la API REST.
- **PostgreSQL:** sistema gestor de bases de datos relacional.

### Herramientas de desarrollo

- **Git:** sistema de control de versiones.
- **GitHub:** plataforma de alojamiento del repositorio.
- **Visual Studio Code:** entorno de desarrollo.
- **ESLint:** análisis estático del código.
- **Prettier:** herramienta de formateo del código.

## 3. Estructura del proyecto

El proyecto está organizado en los siguientes directorios principales:

```text
SistemaWebGestionAcademica/
│
├── backend/
├── database/
├── docs/
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   └── FormField.jsx
│   │   ├── modules/
│   │   │   ├── academic-offer/
│   │   │   ├── auth/
│   │   │   ├── dashboard/
│   │   │   ├── enrollments/
│   │   │   ├── evaluations/
│   │   │   ├── groups/
│   │   │   ├── institution/
│   │   │   ├── my-academic-info/
│   │   │   ├── my-groups/
│   │   │   ├── people/
│   │   │   └── users/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
├── tests/
├── .gitignore
└── README.md
```

## 4. Desarrollo del frontend

El frontend está desarrollado con React y JavaScript, mediante una estructura modular que organiza las funcionalidades de la aplicación en componentes independientes.

Los módulos implementados son:

| Módulo           | Funcionalidad                            |
| ---------------- | ---------------------------------------- |
| academic-offer   | Gestión de la oferta académica.          |
| auth             | Autenticación y acceso al sistema.       |
| dashboard        | Panel principal de información.          |
| enrollments      | Gestión de matrículas.                   |
| evaluations      | Gestión de evaluaciones y notas.         |
| groups           | Administración de grupos académicos.     |
| institution      | Gestión de información institucional.    |
| my-academic-info | Consulta de información académica.       |
| my-groups        | Consulta de grupos asociados al usuario. |
| people           | Gestión de personas.                     |
| users            | Administración de usuarios.              |

Los módulos cuentan con interfaces funcionales de demostración que incorporan formularios, botones, listas desplegables y operaciones de interacción.

### 4.1. Componentes reutilizables

El frontend incluye el componente `FormField.jsx`, diseñado para reutilizar y estandarizar campos de formularios mediante propiedades configurables como identificador, etiqueta, nombre, tipo de entrada y validación de obligatoriedad.

### 4.2. Organización de los componentes

Cada módulo cuenta con su componente principal desarrollado en JSX y, cuando corresponde, su archivo CSS independiente para organizar los estilos de la interfaz.

Los archivos principales del frontend son:

- `main.jsx`: punto de entrada de la aplicación React.
- `App.jsx`: componente principal de la aplicación.
- `App.css`: estilos del componente principal.
- `index.css`: estilos globales.
- `components/`: componentes reutilizables.
- `modules/`: módulos funcionales del sistema.

## 5. Configuración y ejecución del frontend

### 5.1. Requisitos previos

- Node.js.
- npm.
- Git.
- Visual Studio Code (recomendado).

### 5.2. Clonar el repositorio

```bash
git clone https://github.com/fredy2013/sistema-web-gestion-academica.git
```

### 5.3. Ingresar al proyecto

```bash
cd sistema-web-gestion-academica
```

### 5.4. Ingresar al frontend

```bash
cd frontend
```

### 5.5. Instalar las dependencias

```bash
npm install
```

### 5.6. Ejecutar el frontend

```bash
npm run dev
```

Vite inicia el servidor de desarrollo y proporciona la dirección local para visualizar la aplicación.

### 5.7. Compilar el frontend

```bash
npm run build
```

Este comando genera la versión compilada del frontend para su posterior despliegue.

## 6. Backend y arquitectura implementada

El backend está desarrollado mediante una arquitectura por capas, que permite separar responsabilidades y organizar el código.

Las capas contempladas son:

- **Routes:** define las rutas de acceso a los servicios de la API.
- **Controllers:** recibe las solicitudes HTTP y gestiona las respuestas.
- **Services:** contiene la lógica de negocio.
- **Repositories:** administra el acceso y las operaciones sobre la base de datos.
- **Models:** representa la estructura de los objetos utilizados por el sistema.
- **Config:** contiene la configuración de conexión con PostgreSQL.

## 7. Módulo de gestión de estudiantes

El proyecto contempla el módulo de gestión de estudiantes, implementado en el backend mediante operaciones CRUD.

### Funcionalidades documentadas

- **POST:** registro de estudiantes.
- **GET:** consulta de estudiantes.
- **PUT:** actualización de información.
- **DELETE:** eliminación de registros.

El módulo incorpora validaciones de datos y comunicación con la base de datos PostgreSQL.

## 8. Base de datos

El proyecto utiliza PostgreSQL como sistema gestor de bases de datos relacional.

El directorio `database/` contiene el archivo `esquema_academico.sql`, relacionado con la estructura del modelo académico.

El esquema contempla las siguientes entidades:

1. Personas.
2. Estudiantes.
3. Docentes.
4. Asignaturas.
5. Períodos académicos.
6. Grupos académicos.
7. Matrículas.
8. Evaluaciones.
9. Calificaciones.

La conexión del backend con PostgreSQL se configura mediante variables de entorno almacenadas en `backend/.env`.

Las variables requeridas son:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nombre_base_datos
DB_USER=usuario
DB_PASSWORD=contraseña
```

Los valores deben sustituirse por los correspondientes a la instalación local. Por seguridad, el archivo `.env` no debe publicarse en el repositorio.

## 9. Integración entre frontend y backend

Los módulos del frontend se encuentran desarrollados como interfaces funcionales de demostración, con datos ficticios y operaciones de interacción que permiten verificar sus funcionalidades.

La integración entre el frontend, los servicios de la API REST y la base de datos PostgreSQL se encuentra pendiente de implementación.

Esta integración permitirá intercambiar información mediante solicitudes HTTP y realizar operaciones de consulta, registro, actualización y eliminación con persistencia de datos.

## 10. Control de versiones

El proyecto utiliza Git y GitHub para administrar el código fuente y registrar los cambios realizados durante el desarrollo.

El repositorio permite:

- Mantener el historial de commits.
- Publicar y sincronizar los cambios.
- Organizar el código fuente.
- Consultar las versiones del proyecto.
- Facilitar el seguimiento del desarrollo.

**Repositorio GitHub:**

https://github.com/fredy2013/sistema-web-gestion-academica

## 11. Estado actual del proyecto

El proyecto cuenta con una estructura de backend y base de datos, y con once módulos frontend desarrollados mediante React y JavaScript.

Las interfaces frontend incorporan formularios, botones, listas desplegables y funcionalidades de demostración con datos ficticios.

El backend contempla servicios para la gestión de estudiantes y conexión con PostgreSQL.

La integración completa entre los módulos frontend, los servicios del backend y la persistencia de datos se encuentra pendiente de implementación.

## 12. Autor

**Fredy De Jesus Morales Morales**

Aprendiz - SENA  
Tecnología en Análisis y Desarrollo de Software (ADSO)
