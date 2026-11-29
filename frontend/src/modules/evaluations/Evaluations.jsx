
import { useState } from "react";
import "./Evaluations.css";

const initialEvaluations = [
  {
    id: 1,
    name: "Evaluación parcial",
    group: "GA-2026-001",
    subject: "Programación",
    date: "2026-03-15",
    type: "Parcial",
    maxGrade: 5,
    weight: 30,
    grades: {},
  },
  {
    id: 2,
    name: "Taller práctico",
    group: "GA-2026-002",
    subject: "Bases de datos",
    date: "2026-03-20",
    type: "Taller",
    maxGrade: 5,
    weight: 20,
    grades: {},
  },
];

const groups = [
  {
    code: "GA-2026-001",
    name: "Desarrollo de software",
    subject: "Programación",
  },
  {
    code: "GA-2026-002",
    name: "Administración de bases de datos",
    subject: "Bases de datos",
  },
  {
    code: "GA-2026-003",
    name: "Ingeniería de software",
    subject: "Análisis de sistemas",
  },
];

const students = [
  { id: 1, name: "Laura Martínez", document: "1000000002" },
  { id: 2, name: "Carlos Rodríguez", document: "1000000003" },
  { id: 3, name: "Andrea Gómez", document: "1000000004" },
  { id: 4, name: "Daniel Pérez", document: "1000000005" },
  { id: 5, name: "María Fernanda López", document: "1000000006" },
];

function Evaluations() {
  const [evaluations, setEvaluations] = useState(initialEvaluations);
  const [selectedEvaluation, setSelectedEvaluation] = useState(null);
  const [search, setSearch] = useState("");
  const [groupFilter, setGroupFilter] = useState("Todos");
  const [showForm, setShowForm] = useState(false);
  const [editingEvaluationId, setEditingEvaluationId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    group: "",
    date: "",
    type: "Parcial",
    maxGrade: "5",
    weight: "",
  });

  const filteredEvaluations = evaluations.filter((evaluation) => {
    const matchesSearch =
      evaluation.name.toLowerCase().includes(search.toLowerCase()) ||
      evaluation.subject.toLowerCase().includes(search.toLowerCase());

    const matchesGroup =
      groupFilter === "Todos" || evaluation.group === groupFilter;

    return matchesSearch && matchesGroup;
  });

  const registeredCount = evaluations.filter((evaluation) =>
    students.every(
      (student) =>
        evaluation.grades[student.id] !== undefined &&
        evaluation.grades[student.id] !== ""
    )
  ).length;

  const pendingCount = evaluations.length - registeredCount;

  const handleCreateEvaluation = (event) => {
    event.preventDefault();

    const selectedGroup = groups.find(
      (group) => group.code === form.group
    );

    if (!selectedGroup) return;

    const duplicateEvaluation = evaluations.some(
      (evaluation) =>
        evaluation.id !== editingEvaluationId &&
        evaluation.name.trim().toLowerCase() ===
          form.name.trim().toLowerCase() &&
        evaluation.group === selectedGroup.code &&
        evaluation.date === form.date &&
        evaluation.type === form.type
    );

    if (duplicateEvaluation) {
      alert("Esta evaluación ya está registrada para este grupo y fecha.");
      return;
    }

    if (editingEvaluationId !== null) {
      setEvaluations((previous) =>
        previous.map((evaluation) =>
          evaluation.id === editingEvaluationId
            ? {
                ...evaluation,
                name: form.name,
                group: selectedGroup.code,
                subject: selectedGroup.subject,
                date: form.date,
                type: form.type,
                maxGrade: Number(form.maxGrade),
                weight: Number(form.weight),
              }
            : evaluation
        )
      );
    } else {
      const newEvaluation = {
        id: Date.now(),
        name: form.name,
        group: selectedGroup.code,
        subject: selectedGroup.subject,
        date: form.date,
        type: form.type,
        maxGrade: Number(form.maxGrade),
        weight: Number(form.weight),
        grades: {},
      };

      setEvaluations((previous) => [...previous, newEvaluation]);
    }

    setForm({
      name: "",
      group: "",
      date: "",
      type: "Parcial",
      maxGrade: "5",
      weight: "",
    });

    setEditingEvaluationId(null);
    setShowForm(false);
  };

  const handleEditEvaluation = (evaluation) => {
    setForm({
      name: evaluation.name,
      group: evaluation.group,
      date: evaluation.date,
      type: evaluation.type,
      maxGrade: String(evaluation.maxGrade),
      weight: String(evaluation.weight),
    });

    setEditingEvaluationId(evaluation.id);
    setShowForm(true);
    setSelectedEvaluation(null);
  };

  const handleDeleteEvaluation = (evaluation) => {
    const confirmed = window.confirm(
      `¿Estás seguro de eliminar la evaluación "${evaluation.name}"? Esta acción también eliminará sus calificaciones.`
    );

    if (!confirmed) return;

    setEvaluations((previous) =>
      previous.filter((item) => item.id !== evaluation.id)
    );

    if (selectedEvaluation?.id === evaluation.id) {
      setSelectedEvaluation(null);
    }

    if (editingEvaluationId === evaluation.id) {
      setEditingEvaluationId(null);
      setShowForm(false);

      setForm({
        name: "",
        group: "",
        date: "",
        type: "Parcial",
        maxGrade: "5",
        weight: "",
      });
    }
  };

  const handleGradeChange = (studentId, value) => {
    setEvaluations((previous) =>
      previous.map((evaluation) =>
        evaluation.id === selectedEvaluation.id
          ? {
              ...evaluation,
              grades: {
                ...evaluation.grades,
                [studentId]: value,
              },
            }
          : evaluation
      )
    );
  };

  const currentEvaluation = evaluations.find(
    (evaluation) => evaluation.id === selectedEvaluation?.id
  );

  return (
    <main className="evaluations-page">
      <header className="evaluations-header">
        <div>
          <span className="evaluations-breadcrumb">
            GESTIÓN ACADÉMICA / EVALUACIONES Y NOTAS
          </span>

          <h1>Evaluaciones y notas</h1>

          <p>
            Gestión y seguimiento del proceso de evaluación académica de los
            estudiantes.
          </p>
        </div>
      </header>

      <div className="evaluations-demo-notice">
        <strong>Modo de demostración:</strong> las evaluaciones y
        calificaciones son datos de prueba. La conexión con el backend y
        la base de datos se realizará durante la integración.
      </div>

      <section className="evaluations-stats">
        <article className="evaluations-stat-card">
          <span>Total de evaluaciones</span>
          <strong>{evaluations.length}</strong>
        </article>

        <article className="evaluations-stat-card">
          <span>Grupos académicos</span>
          <strong>{new Set(evaluations.map((item) => item.group)).size}</strong>
        </article>

        <article className="evaluations-stat-card">
          <span>Evaluaciones pendientes</span>
          <strong>{pendingCount}</strong>
        </article>

        <article className="evaluations-stat-card">
          <span>Evaluaciones registradas</span>
          <strong>{registeredCount}</strong>
        </article>
      </section>

      <section className="evaluations-section">
        <div className="evaluations-section-header">
          <div>
            <h2>Gestión de evaluaciones</h2>
            <p>
              Crea evaluaciones y administra las calificaciones de tus
              estudiantes.
            </p>
          </div>

          <button
            type="button"
            className="evaluations-primary-button"
            onClick={() => {
              if (showForm) {
                setEditingEvaluationId(null);
                setForm({
                  name: "",
                  group: "",
                  date: "",
                  type: "Parcial",
                  maxGrade: "5",
                  weight: "",
                });
              }
              setShowForm(!showForm);
            }}
          >
            {showForm ? "Cancelar" : "Crear evaluación"}
          </button>
        </div>

        {showForm && (
          <form
            className="evaluations-form"
            onSubmit={handleCreateEvaluation}
          >
            <h3>
              {editingEvaluationId !== null
                ? "Editar evaluación"
                : "Nueva evaluación"}
            </h3>

            <div className="evaluations-form-grid">
              <label>
                Nombre de la evaluación
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                  placeholder="Ej. Evaluación final"
                />
              </label>

              <label>
                Grupo académico
                <select
                  required
                  value={form.group}
                  onChange={(event) =>
                    setForm({ ...form, group: event.target.value })
                  }
                >
                  <option value="">Seleccionar grupo</option>
                  {groups.map((group) => (
                    <option key={group.code} value={group.code}>
                      {group.code} - {group.name}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Fecha de evaluación
                <input
                  type="date"
                  required
                  value={form.date}
                  onChange={(event) =>
                    setForm({ ...form, date: event.target.value })
                  }
                />
              </label>

              <label>
                Tipo de evaluación
                <select
                  value={form.type}
                  onChange={(event) =>
                    setForm({ ...form, type: event.target.value })
                  }
                >
                  <option>Parcial</option>
                  <option>Examen</option>
                  <option>Taller</option>
                  <option>Proyecto</option>
                  <option>Actividad</option>
                </select>
              </label>

              <label>
                Nota máxima
                <input
                  type="number"
                  min="1"
                  max="5"
                  step="0.1"
                  required
                  value={form.maxGrade}
                  onChange={(event) =>
                    setForm({ ...form, maxGrade: event.target.value })
                  }
                />
              </label>

              <label>
                Porcentaje de la nota (%)
                <input
                  type="number"
                  min="1"
                  max="100"
                  required
                  value={form.weight}
                  onChange={(event) =>
                    setForm({ ...form, weight: event.target.value })
                  }
                  placeholder="Ej. 30"
                />
              </label>
            </div>

            <button type="submit" className="evaluations-primary-button">
              {editingEvaluationId !== null
                ? "Guardar cambios"
                : "Guardar evaluación"}
            </button>
          </form>
        )}

        <div className="evaluations-search-row">
          <input
            type="search"
            placeholder="Buscar evaluación o asignatura..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            value={groupFilter}
            onChange={(event) => setGroupFilter(event.target.value)}
          >
            <option value="Todos">Todos los grupos</option>
            {groups.map((group) => (
              <option key={group.code} value={group.code}>
                {group.code}
              </option>
            ))}
          </select>

          <span>{filteredEvaluations.length} evaluaciones encontradas</span>
        </div>

        <div className="evaluations-table-container">
          <table className="evaluations-table">
            <thead>
              <tr>
                <th>EVALUACIÓN</th>
                <th>GRUPO</th>
                <th>ASIGNATURA</th>
                <th>FECHA</th>
                <th>TIPO</th>
                <th>PORCENTAJE</th>
                <th>ACCIONES</th>
              </tr>
            </thead>

            <tbody>
              {filteredEvaluations.length === 0 ? (
                <tr>
                  <td colSpan="7" className="evaluations-empty">
                    No se encontraron evaluaciones.
                  </td>
                </tr>
              ) : (
                filteredEvaluations.map((evaluation) => (
                  <tr key={evaluation.id}>
                    <td>
                      <strong>{evaluation.name}</strong>
                    </td>

                    <td>{evaluation.group}</td>
                    <td>{evaluation.subject}</td>
                    <td>{evaluation.date}</td>
                    <td>{evaluation.type}</td>
                    <td>{evaluation.weight}%</td>

                    <td>
                      <div className="evaluations-actions">
                        <button
                          type="button"
                          className="evaluations-secondary-button"
                          onClick={() => setSelectedEvaluation(evaluation)}
                        >
                          Registrar notas
                        </button>

                        <button
                          type="button"
                          className="evaluations-secondary-button"
                          onClick={() => handleEditEvaluation(evaluation)}
                        >
                          Editar
                        </button>

                        <button
                          type="button"
                          className="evaluations-danger-button"
                          onClick={() => handleDeleteEvaluation(evaluation)}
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
      </section>

      {currentEvaluation && (
        <section className="evaluations-section">
          <div className="evaluations-section-header">
            <div>
              <h2>Registro de calificaciones</h2>
              <p>
                {currentEvaluation.name} - {currentEvaluation.group}
              </p>
            </div>

            <button
              type="button"
              className="evaluations-secondary-button"
              onClick={() => setSelectedEvaluation(null)}
            >
              Cerrar
            </button>
          </div>

          <div className="evaluations-table-container">
            <table className="evaluations-table">
              <thead>
                <tr>
                  <th>DOCUMENTO</th>
                  <th>ESTUDIANTE</th>
                  <th>NOTA</th>
                  <th>NOTA MÁXIMA</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => (
                  <tr key={student.id}>
                    <td>{student.document}</td>

                    <td>
                      <strong>{student.name}</strong>
                    </td>

                    <td>
                      <input
                        className="evaluations-grade-input"
                        type="number"
                        min="0"
                        max={currentEvaluation.maxGrade}
                        step="0.1"
                        placeholder="Pendiente"
                        value={currentEvaluation.grades[student.id] ?? ""}
                        onChange={(event) =>
                          handleGradeChange(student.id, event.target.value)
                        }
                      />
                    </td>

                    <td>{currentEvaluation.maxGrade}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="evaluations-grade-help">
            Las calificaciones se conservan temporalmente en esta demostración.
          </p>
        </section>
      )}
    </main>
  );
}

export default Evaluations;
