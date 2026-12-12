
import { useEffect, useState } from 'react';
import './App.css';

import Login from './modules/auth/Login';
import Dashboard from './modules/dashboard/Dashboard';

import Users from './modules/users/Users';
import People from './modules/people/People';
import AcademicOffer from './modules/academic-offer/AcademicOffer';
import Groups from './modules/groups/Groups';
import Enrollments from './modules/enrollments/Enrollments';
import Evaluations from './modules/evaluations/Evaluations';
import Institution from './modules/institution/Institution';
import MyGroups from './modules/my-groups/MyGroups';
import MyAcademicInfo from './modules/my-academic-info/MyAcademicInfo';

const API_URL = 'http://localhost:3000/api';

function App() {
  const [usuario, setUsuario] = useState(null);
  const [moduloActivo, setModuloActivo] = useState('dashboard');
  const [comprobandoSesion, setComprobandoSesion] = useState(true);
  const [errorConexion, setErrorConexion] = useState('');

  // =================================================
  // RECUPERAR SESION
  // =================================================

  useEffect(() => {
    let cancelado = false;

    const recuperarSesion = async () => {
      const token = localStorage.getItem('token');

      if (!token) {
        if (!cancelado) {
          setComprobandoSesion(false);
        }
        return;
      }

      try {
        const response = await fetch(`${API_URL}/auth/me`, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
          if (response.status === 401 || response.status === 403) {
            localStorage.removeItem('token');
            localStorage.removeItem('usuario');

            if (!cancelado) {
              setUsuario(null);
              setModuloActivo('dashboard');
            }

            return;
          }

          throw new Error(
            data.mensaje || 'No fue posible comprobar la sesión.'
          );
        }

        if (!data.usuario) {
          throw new Error('El servidor no devolvió los datos del usuario.');
        }

        if (!cancelado) {
          setUsuario(data.usuario);
          setModuloActivo('dashboard');
          setErrorConexion('');
        }
      } catch (error) {
        if (!cancelado) {
          setErrorConexion(
            error.message || 'No se pudo conectar con el servidor.'
          );
        }
      } finally {
        if (!cancelado) {
          setComprobandoSesion(false);
        }
      }
    };

    recuperarSesion();

    return () => {
      cancelado = true;
    };
  }, []);

  // =================================================
  // CERRAR SESION
  // =================================================

  const cerrarSesion = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');

    setUsuario(null);
    setModuloActivo('dashboard');
    setErrorConexion('');
  };

  // =================================================
  // COMPROBANDO SESION
  // =================================================

  if (comprobandoSesion) {
    return (
      <main style={{ padding: '40px', textAlign: 'center' }}>
        <h2>Gestión Académica</h2>
        <p>Comprobando sesión...</p>
      </main>
    );
  }

  // =================================================
  // ERROR DE CONEXION
  // =================================================

  if (errorConexion && !usuario) {
    return (
      <main style={{ padding: '40px', textAlign: 'center' }}>
        <h2>No se pudo comprobar la sesión</h2>
        <p>{errorConexion}</p>

        <button
          type="button"
          onClick={() => window.location.reload()}
        >
          Intentar nuevamente
        </button>
      </main>
    );
  }

  // =================================================
  // INICIO DE SESION
  // =================================================

  if (!usuario) {
    return <Login onLogin={setUsuario} />;
  }

  // =================================================
  // NAVEGACION PRINCIPAL
  // =================================================

  return (
    <div className="app-container">

      <div className="app-navigation">

        <span>
          Usuario: <strong>{usuario.usuario}</strong>
        </span>

        <button
          type="button"
          onClick={() => setModuloActivo('dashboard')}
        >
          Panel principal
        </button>

        <button
          type="button"
          onClick={cerrarSesion}
        >
          Cerrar sesión
        </button>

      </div>

      {/* PANEL PRINCIPAL */}

      {moduloActivo === 'dashboard' && (
        <Dashboard onNavigate={setModuloActivo} />
      )}

      {/* ADMINISTRACION */}

      {moduloActivo === 'users' && (
        <Users />
      )}

      {moduloActivo === 'people' && (
        <People />
      )}

      {/* OFERTA ACADEMICA */}

      {moduloActivo === 'academic-offer' && (
        <AcademicOffer />
      )}

      {/* GRUPOS */}

      {moduloActivo === 'groups' && (
        <Groups />
      )}

      {/* MATRICULAS */}

      {moduloActivo === 'enrollments' && (
        <Enrollments />
      )}

      {/* EVALUACIONES */}

      {moduloActivo === 'evaluations' && (
        <Evaluations />
      )}

      {/* MODULOS DEL ESTUDIANTE Y DOCENTE */}

      {moduloActivo === 'my-groups' && (
        <MyGroups />
      )}

      {moduloActivo === 'my-academic-info' && (
        <MyAcademicInfo />
      )}

      {/* CONFIGURACION INSTITUCIONAL */}

      {moduloActivo === 'institution' && (
        <Institution />
      )}

    </div>
  );
}

export default App;
