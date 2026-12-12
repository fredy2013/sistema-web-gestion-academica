
import './Dashboard.css';

function Dashboard({ onNavigate }) {
  const summaryCards = [
    {
      title: 'Períodos activos',
      value: '—',
      description: 'Información pendiente de integración',
      icon: '📅',
    },
    {
      title: 'Grupos académicos',
      value: '—',
      description: 'Información pendiente de integración',
      icon: '📚',
    },
    {
      title: 'Matrículas',
      value: '—',
      description: 'Información pendiente de integración',
      icon: '🎓',
    },
  ];

  // =================================================
  // MODULOS DISPONIBLES EN EL SISTEMA
  // =================================================

  const quickAccess = [
    {
      title: 'Usuarios y permisos',
      description: 'Administración de cuentas, roles y permisos.',
      icon: '👥',
      module: 'users',
    },
    {
      title: 'Personas y perfiles',
      description: 'Gestión de estudiantes y docentes.',
      icon: '🪪',
      module: 'people',
    },
    {
      title: 'Períodos y asignaturas',
      description: 'Configuración de la oferta académica.',
      icon: '📖',
      module: 'academic-offer',
    },
    {
      title: 'Grupos académicos',
      description: 'Organización de grupos y docentes.',
      icon: '🏫',
      module: 'groups',
    },
    {
      title: 'Matrículas',
      description: 'Administración de matrículas estudiantiles.',
      icon: '📝',
      module: 'enrollments',
    },
    {
      title: 'Evaluaciones',
      description: 'Gestión de evaluaciones y calificaciones.',
      icon: '📋',
      module: 'evaluations',
    },
    {
      title: 'Mis grupos',
      description: 'Consulta y seguimiento de grupos asignados.',
      icon: '👨‍🏫',
      module: 'my-groups',
    },
    {
      title: 'Mi información académica',
      description: 'Consulta de información y resultados académicos.',
      icon: '🎓',
      module: 'my-academic-info',
    },
    {
      title: 'Configuración institucional',
      description: 'Administración de parámetros institucionales.',
      icon: '⚙️',
      module: 'institution',
    },
  ];

  // =================================================
  // INTERFAZ DEL DASHBOARD
  // =================================================

  return (
    <main className="dashboard-page">
      <aside className="dashboard-sidebar">

        <div className="dashboard-brand">
          <div className="dashboard-logo">GA</div>

          <div>
            <strong>Gestión Académica</strong>
            <span>Sistema institucional</span>
          </div>
        </div>

        <nav
          className="dashboard-navigation"
          aria-label="Navegación principal"
        >
          <p className="navigation-heading">
            MENÚ PRINCIPAL
          </p>

          <button
            type="button"
            className="navigation-item active"
            onClick={() => onNavigate('dashboard')}
          >
            <span aria-hidden="true">▦</span>
            Panel de administración
          </button>

          <p className="navigation-heading">
            GESTIÓN ACADÉMICA
          </p>

          {quickAccess.map((item) => (
            <button
              type="button"
              className="navigation-item"
              key={item.module}
              onClick={() => onNavigate(item.module)}
            >
              <span aria-hidden="true">{item.icon}</span>
              {item.title}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <span>Versión inicial</span>
          <strong>Gestión Académica</strong>
        </div>

      </aside>

      <section className="dashboard-content">

        <header className="dashboard-topbar">
          <div>
            <span className="topbar-label">
              ADMINISTRACIÓN
            </span>

            <h1>Panel de administración</h1>
          </div>

          <div className="administrator-profile">
            <div className="profile-avatar">A</div>

            <div>
              <strong>Administrador</strong>
              <span>Perfil administrativo</span>
            </div>
          </div>
        </header>

        <div className="dashboard-main">

          <div className="dashboard-welcome">
            <h2>Resumen académico</h2>

            <p>
              Consulta la información general y accede a los módulos
              de gestión académica.
            </p>
          </div>

          <section className="summary-section">
            <h3>Indicadores generales</h3>

            <div className="summary-grid">

              {summaryCards.map((card) => (
                <article
                  className="summary-card"
                  key={card.title}
                >
                  <div className="summary-card-header">
                    <span>{card.title}</span>

                    <span
                      className="summary-icon"
                      aria-hidden="true"
                    >
                      {card.icon}
                    </span>
                  </div>

                  <strong className="summary-value">
                    {card.value}
                  </strong>

                  <p>{card.description}</p>
                </article>
              ))}

            </div>
          </section>

          <section className="quick-access-section">

            <div className="section-heading">
              <h3>Accesos rápidos</h3>
              <span>Opciones de administración</span>
            </div>

            <div className="quick-access-grid">

              {quickAccess.map((item) => (
                <article
                  className="quick-access-card"
                  key={item.module}
                >
                  <div
                    className="quick-access-icon"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </div>

                  <h4>{item.title}</h4>

                  <p>{item.description}</p>

                  <button
                    type="button"
                    className="module-status"
                    onClick={() => onNavigate(item.module)}
                  >
                    Abrir módulo
                  </button>
                </article>
              ))}

            </div>
          </section>

          <footer className="dashboard-footer">
            Sistema Web Configurable para la Gestión Académica
          </footer>

        </div>
      </section>
    </main>
  );
}

export default Dashboard;
