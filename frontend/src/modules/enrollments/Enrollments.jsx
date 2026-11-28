
import { useState } from "react";
import "./Enrollments.css";

const initialEnrollments = [
  {
    id: 1,
    code: "MAT-2026-001",
    student: "Estudiante de demostración",
    document: "1000000001",
    group: "Grupo de demostración",
    subject: "Asignatura de demostración",
    period: "2026-1",
    date: "2026-01-15",
    status: "Activa",
  },
];

function Enrollments() {
  const [enrollments, setEnrollments] = useState(initialEnrollments);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Todos");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  const emptyForm = {
    student: "",
    document: "",
    group: "",
    subject: "",
    period: "",
    date: "",
    status: "Activa",
  };

  const [form, setForm] = useState(emptyForm);

  const filteredEnrollments = enrollments.filter((enrollment) => {
    const searchText = search.toLowerCase();

    const matchesSearch = [
      enrollment.code,
      enrollment.student,
      enrollment.document,
      enrollment.group,
      enrollment.subject,
      enrollment.period,
    ].some((value) => value.toLowerCase().includes(searchText));

    const matchesStatus =
      statusFilter === "Todos" || enrollment.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.max(
    1,
    Math.ceil(filteredEnrollments.length / pageSize)
  );

  const visibleEnrollments = filteredEnrollments.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const activeCount = enrollments.filter(
    (item) => item.status === "Activa"
  ).length;

  const pendingCount = enrollments.filter(
    (item) => item.status === "Pendiente"
  ).length;

  const cancelledCount = enrollments.filter(
    (item) => item.status === "Cancelada"
  ).length;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const openNewForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const handleEdit = (enrollment) => {
    setEditingId(enrollment.id);
    setForm({
      student: enrollment.student,
      document: enrollment.document,
      group: enrollment.group,
      subject: enrollment.subject,
      period: enrollment.period,
      date: enrollment.date,
      status: enrollment.status,
    });
    setShowForm(true);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !form.student.trim() ||
      !form.document.trim() ||
      !form.group.trim() ||
      !form.subject.trim() ||
      !form.period.trim() ||
      !form.date
    ) {
      alert("Completa todos los campos obligatorios.");
      return;
    }

    if (editingId) {
      setEnrollments((previous) =>
        previous.map((item) =>
          item.id === editingId ? { ...item, ...form } : item
        )
      );
    } else {
      const newEnrollment = {
        id: Date.now(),
        code: `MAT-${new Date().getFullYear()}-${String(
          enrollments.length + 1
        ).padStart(3, "0")}`,
        ...form,
      };

      setEnrollments((previous) => [...previous, newEnrollment]);
    }

    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
    setCurrentPage(1);
  };

  const handleCancel = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleStatusChange = (id, status) => {
    setEnrollments((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "¿Estás seguro de eliminar este registro de matrícula?"
    );

    if (confirmed) {
      setEnrollments((previous) =>
        previous.filter((item) => item.id !== id)
      );
      setCurrentPage(1);
    }
  };

  return (
    <main className="enrollments-page">
      <header className="enrollments-header">
        <div>
          <span className="enrollments-breadcrumb">
            GESTIÓN ACADÉMICA / MATRÍCULAS
          </span>
          <h1>Matrículas</h1>
          <p>
            Administración y seguimiento de las matrículas académicas
            institucionales.
          </p>
        </div>
      </header>

      <div className="enrollments-demo-notice">
        <strong>Modo de demostración:</strong> los registros y cambios se
        gestionan temporalmente en memoria. La conexión con el backend y la
        base de datos se realizará en la integración correspondiente.
      </div>

      <section className="enrollments-stats">
        <article className="enrollments-stat-card">
          <span>Total de matrículas</span>
          <strong>{enrollments.length}</strong>
        </article>

        <article className="enrollments-stat-card">
          <span>Matrículas activas</span>
          <strong>{activeCount}</strong>
        </article>

        <article className="enrollments-stat-card">
          <span>Matrículas pendientes</span>
          <strong>{pendingCount}</strong>
        </article>

        <article className="enrollments-stat-card">
          <span>Matrículas canceladas</span>
          <strong>{cancelledCount}</strong>
        </article>
      </section>

      <section className="enrollments-section">
        <div className="enrollments-section-header">
          <div>
            <h2>Administración de matrículas</h2>
            <p>
              Consulta, registra y administra las matrículas de los
              estudiantes.
            </p>
          </div>

          <button
            type="button"
            className="enrollments-primary-button"
            onClick={openNewForm}
          >
            + Nueva matrícula
          </button>
        </div>

        {showForm && (
          <form className="enrollments-form" onSubmit={handleSubmit}>
            <h3>
              {editingId ? "Editar matrícula" : "Registrar nueva matrícula"}
            </h3>

            <div className="enrollments-form-grid">
              <label className="enrollments-field">
                Nombre del estudiante *
                <input
                  name="student"
                  value={form.student}
                  onChange={handleChange}
                  placeholder="Nombre completo"
                  required
                />
              </label>

              <label className="enrollments-field">
                Documento del estudiante *
                <input
                  name="document"
                  value={form.document}
                  onChange={handleChange}
                  placeholder="Número de documento"
                  required
                />
              </label>

              <label className="enrollments-field">
                Grupo académico *
                <input
                  name="group"
                  value={form.group}
                  onChange={handleChange}
                  placeholder="Código o nombre del grupo"
                  required
                />
              </label>

              <label className="enrollments-field">
                Asignatura *
                <input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Nombre de la asignatura"
                  required
                />
              </label>

              <label className="enrollments-field">
                Período académico *
                <input
                  name="period"
                  value={form.period}
                  onChange={handleChange}
                  placeholder="Ej. 2026-1"
                  required
                />
              </label>

              <label className="enrollments-field">
                Fecha de matrícula *
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  required
                />
              </label>

              <label className="enrollments-field">
                Estado de matrícula
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option value="Activa">Activa</option>
                  <option value="Pendiente">Pendiente</option>
                  <option value="Cancelada">Cancelada</option>
                  <option value="Finalizada">Finalizada</option>
                </select>
              </label>
            </div>

            <div className="enrollments-form-actions">
              <button
                type="button"
                className="enrollments-secondary-button"
                onClick={handleCancel}
              >
                Cancelar
              </button>

              <button
                type="submit"
                className="enrollments-primary-button"
              >
                {editingId ? "Guardar cambios" : "Registrar matrícula"}
              </button>
            </div>
          </form>
        )}

        <div className="enrollments-search-row">
          <input
            type="search"
            placeholder="Buscar por estudiante, documento, grupo o código..."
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
            <option value="Activa">Activas</option>
            <option value="Pendiente">Pendientes</option>
            <option value="Cancelada">Canceladas</option>
            <option value="Finalizada">Finalizadas</option>
          </select>

          <span>
            {enrollments.length} registros registrados
          </span>
        </div>

        <div className="enrollments-table-container">
          <table className="enrollments-table">
            <thead>
              <tr>
                <th>CÓDIGO</th>
                <th>ESTUDIANTE</th>
                <th>GRUPO ACADÉMICO</th>
                <th>ASIGNATURA</th>
                <th>PERÍODO</th>
                <th>FECHA</th>
                <th>ESTADO</th>
                <th>ACCIONES</th>
              </tr>
            </thead>

            <tbody>
              {visibleEnrollments.length === 0 ? (
                <tr>
                  <td colSpan="8" className="enrollments-empty">
                    No se encontraron matrículas registradas.
                  </td>
                </tr>
              ) : (
                visibleEnrollments.map((enrollment) => (
                  <tr key={enrollment.id}>
                    <td>
                      <strong>{enrollment.code}</strong>
                    </td>

                    <td>
                      <strong>{enrollment.student}</strong>
                      <span className="enrollments-secondary-text">
                        {enrollment.document}
                      </span>
                    </td>

                    <td>{enrollment.group}</td>
                    <td>{enrollment.subject}</td>
                    <td>{enrollment.period}</td>
                    <td>{enrollment.date}</td>

                    <td>
                      <span
                        className={`enrollments-status ${enrollment.status.toLowerCase()}`}
                      >
                        {enrollment.status}
                      </span>
                    </td>

                    <td>
                      <div className="enrollments-row-actions">
                        <button
                          type="button"
                          onClick={() => handleEdit(enrollment)}
                        >
                          Editar
                        </button>

                        <select
                          aria-label={`Cambiar estado de ${enrollment.code}`}
                          value={enrollment.status}
                          onChange={(event) =>
                            handleStatusChange(
                              enrollment.id,
                              event.target.value
                            )
                          }
                        >
                          <option value="Activa">Activa</option>
                          <option value="Pendiente">Pendiente</option>
                          <option value="Cancelada">Cancelada</option>
                          <option value="Finalizada">Finalizada</option>
                        </select>

                        <button
                          type="button"
                          onClick={() => handleDelete(enrollment.id)}
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="enrollments-pagination">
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
    </main>
  );
}

export default Enrollments;
