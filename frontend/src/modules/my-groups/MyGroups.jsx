import { useState } from "react";
import "./MyGroups.css";

const initialGroups = [
  {
    id: 1,
    code: "GA-2026-001",
    name: "Desarrollo de software",
    subject: "Programación",
    period: "2026-1",
    teacher: "Docente de demostración",
    students: 25,
    schedule: "Lunes y miércoles - 8:00 a. m.",
    classroom: "Aula 201",
    status: "Activo",
  },
  {
    id: 2,
    code: "GA-2026-002",
    name: "Administración de bases de datos",
    subject: "Bases de datos",
    period: "2026-1",
    teacher: "Docente de demostración",
    students: 20,
    schedule: "Martes y jueves - 10:00 a. m.",
    classroom: "Aula 302",
    status: "Activo",
  },
  {
    id: 3,
    code: "GA-2026-003",
    name: "Ingeniería de software",
    subject: "Análisis de sistemas",
    period: "2026-1",
    teacher: "Docente de demostración",
    students: 18,
    schedule: "Viernes - 2:00 p. m.",
    classroom: "Laboratorio 1",
    status: "Activo",
  },
  {
    id: 4,
    code: "GA-2026-004",
    name: "Arquitectura de software",
    subject: "Arquitectura de software",
    period: "2026-1",
    teacher: "Docente de demostración",
    students: 22,
    schedule: "Lunes y miércoles - 2:00 p. m.",
    classroom: "Aula 105",
    status: "Pendiente",
  },
  {
    id: 5,
    code: "GA-2026-005",
    name: "Análisis y diseño",
    subject: "Ingeniería de requisitos",
    period: "2026-1",
    teacher: "Docente de demostración",
    students: 16,
    schedule: "Martes y jueves - 4:00 p. m.",
    classroom: "Aula 204",
    status: "Activo",
  },
  {
    id: 6,
    code: "GA-2026-006",
    name: "Sistemas de información",
    subject: "Sistemas de información",
    period: "2026-1",
    teacher: "Docente de demostración",
    students: 19,
    schedule: "Viernes - 8:00 a. m.",
    classroom: "Laboratorio 2",
    status: "Finalizado",
  },
];

function MyGroups() {
  const [groups] = useState(initialGroups);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Todos");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedGroup, setSelectedGroup] = useState(null);

  const pageSize = 5;

  const filteredGroups = groups.filter((group) => {
    const searchText = search.toLowerCase();

    const matchesSearch = [
      group.code,
      group.name,
      group.subject,
      group.period,
      group.teacher,
      group.classroom,
    ].some((value) => value.toLowerCase().includes(searchText));

    const matchesStatus =
      statusFilter === "Todos" || group.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.max(
    1,
    Math.ceil(filteredGroups.length / pageSize)
  );

  const visibleGroups = filteredGroups.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const activeCount = groups.filter(
    (group) => group.status === "Activo"
  ).length;

  const pendingCount = groups.filter(
    (group) => group.status === "Pendiente"
  ).length;

  const finishedCount = groups.filter(
    (group) => group.status === "Finalizado"
  ).length;

  return (
    <main className="my-groups-page">
      <header className="my-groups-header">
        <div>
          <span className="my-groups-breadcrumb">
            GESTIÓN ACADÉMICA / MIS GRUPOS
          </span>
          <h1>Mis grupos</h1>
          <p>
            Consulta y seguimiento de los grupos académicos asignados.
          </p>
        </div>
      </header>

      <div className="my-groups-demo-notice">
        <strong>Modo de demostración:</strong> los grupos y sus
        asignaciones son datos de prueba. La conexión con el backend y
        la base de datos se realizará durante la integración.
      </div>

      <section className="my-groups-stats">
        <article className="my-groups-stat-card">
          <span>Total de grupos asignados</span>
          <strong>{groups.length}</strong>
        </article>

        <article className="my-groups-stat-card">
          <span>Grupos activos</span>
          <strong>{activeCount}</strong>
        </article>

        <article className="my-groups-stat-card">
          <span>Grupos pendientes</span>
          <strong>{pendingCount}</strong>
        </article>

        <article className="my-groups-stat-card">
          <span>Grupos finalizados</span>
          <strong>{finishedCount}</strong>
        </article>
      </section>

      <section className="my-groups-section">
        <div className="my-groups-section-header">
          <div>
            <h2>Grupos académicos asignados</h2>
            <p>
              Consulta tus grupos, asignaturas, horarios y estudiantes.
            </p>
          </div>
        </div>

        <div className="my-groups-search-row">
          <input
            type="search"
            placeholder="Buscar por código, grupo, asignatura o aula..."
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setCurrentPage(1);
            }}
          />

          <select
            value={statusFilter}
            onChange={(event) => {
              setStatusFilter(event.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="Todos">Todos los estados</option>
            <option value="Activo">Activos</option>
            <option value="Pendiente">Pendientes</option>
            <option value="Finalizado">Finalizados</option>
          </select>

          <span>
            {filteredGroups.length} grupos encontrados
          </span>
        </div>

        <div className="my-groups-table-container">
          <table className="my-groups-table">
            <thead>
              <tr>
                <th>CÓDIGO</th>
                <th>GRUPO ACADÉMICO</th>
                <th>ASIGNATURA</th>
                <th>PERÍODO</th>
                <th>ESTUDIANTES</th>
                <th>HORARIO</th>
                <th>ESTADO</th>
                <th>ACCIONES</th>
              </tr>
            </thead>

            <tbody>
              {visibleGroups.length === 0 ? (
                <tr>
                  <td colSpan="8" className="my-groups-empty">
                    No se encontraron grupos asignados.
                  </td>
                </tr>
              ) : (
                visibleGroups.map((group) => (
                  <tr key={group.id}>
                    <td>
                      <strong>{group.code}</strong>
                    </td>

                    <td>
                      <strong>{group.name}</strong>
                      <span className="my-groups-secondary-text">
                        {group.classroom}
                      </span>
                    </td>

                    <td>{group.subject}</td>
                    <td>{group.period}</td>
                    <td>{group.students}</td>
                    <td>{group.schedule}</td>

                    <td>
                      <span
                        className={`my-groups-status ${group.status.toLowerCase()}`}
                      >
                        {group.status}
                      </span>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="my-groups-secondary-button"
                        onClick={() => setSelectedGroup(group)}
                      >
                        Ver detalle
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="my-groups-pagination">
          <span>
            Página {currentPage} de {totalPages}
          </span>

          <div>
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
            >
              Anterior
            </button>

            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
            >
              Siguiente
            </button>
          </div>
        </div>
      </section>

      {selectedGroup && (
        <section className="my-groups-section">
          <div className="my-groups-section-header">
            <div>
              <h2>Detalle del grupo</h2>
              <p>Información académica del grupo seleccionado.</p>
            </div>

            <button
              type="button"
              className="my-groups-secondary-button"
              onClick={() => setSelectedGroup(null)}
            >
              Cerrar detalle
            </button>
          </div>

          <div className="my-groups-stats">
            <article className="my-groups-stat-card">
              <span>Código del grupo</span>
              <strong>{selectedGroup.code}</strong>
            </article>

            <article className="my-groups-stat-card">
              <span>Asignatura</span>
              <strong>{selectedGroup.subject}</strong>
            </article>

            <article className="my-groups-stat-card">
              <span>Número de estudiantes</span>
              <strong>{selectedGroup.students}</strong>
            </article>

            <article className="my-groups-stat-card">
              <span>Período académico</span>
              <strong>{selectedGroup.period}</strong>
            </article>
          </div>

          <p>
            <strong>Docente:</strong> {selectedGroup.teacher}
          </p>
          <p>
            <strong>Horario:</strong> {selectedGroup.schedule}
          </p>
          <p>
            <strong>Salón:</strong> {selectedGroup.classroom}
          </p>
          <p>
            <strong>Estado:</strong> {selectedGroup.status}
          </p>
        </section>
      )}
    </main>
  );
}

export default MyGroups;