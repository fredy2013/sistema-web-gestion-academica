
import { useState } from "react";
import "./MyAcademicInfo.css";

const studentInfo = {
  code: "EST-2026-001",
  name: "Estudiante de demostración",
  document: "0000000000",
  email: "estudiante@ejemplo.com",
  academicStatus: "Activo",
};

const initialEnrollments = [
  {
    id: 1,
    code: "MAT-2026-001",
    program: "Análisis y Desarrollo de Software",
    period: "2026-1",
    enrollmentDate: "15/01/2026",
    status: "Activa",
  },
  {
    id: 2,
    code: "MAT-2025-002",
    program: "Análisis y Desarrollo de Software",
    period: "2025-2",
    enrollmentDate: "10/07/2025",
    status: "Finalizada",
  },
];

const publishedResults = [
  {
    id: 1,
    period: "2026-1",
    subject: "Programación",
    group: "GA-2026-001",
    evaluations: [
      { id: 1, name: "Evaluación práctica", grade: 4.5, publicationStatus: "Publicado" },
      { id: 2, name: "Proyecto de programación", grade: 4.2, publicationStatus: "Publicado" },
    ],
  },
  {
    id: 2,
    period: "2026-1",
    subject: "Bases de datos",
    group: "GA-2026-002",
    evaluations: [
      { id: 3, name: "Taller de consultas SQL", grade: 4.7, publicationStatus: "Publicado" },
      { id: 4, name: "Evaluación teórica", grade: 4.0, publicationStatus: "Publicado" },
    ],
  },
];

function MyAcademicInfo() {
  const [enrollments] = useState(initialEnrollments);
  const [selectedPeriod, setSelectedPeriod] = useState("Todos");

  const periods = [
    "Todos",
    ...new Set(publishedResults.map((result) => result.period)),
  ];

  const filteredResults =
    selectedPeriod === "Todos"
      ? publishedResults
      : publishedResults.filter((result) => result.period === selectedPeriod);

  return (
    <main className="my-academic-info-page">
      <header className="my-academic-info-header">
        <div>
          <span className="my-academic-info-breadcrumb">
            GESTIÓN ACADÉMICA / MI INFORMACIÓN ACADÉMICA
          </span>
          <h1>Mi información académica</h1>
          <p>Consulta tu información personal, matrículas y resultados académicos publicados.</p>
        </div>
      </header>

      <div className="my-academic-info-demo-notice">
        <strong>Modo de demostración:</strong> la información presentada corresponde a datos sintéticos de prueba. La conexión con el backend y la base de datos se realizará durante la integración.
      </div>

      <section className="my-academic-info-section">
        <div className="my-academic-info-section-header">
          <div>
            <h2>Mis datos académicos</h2>
            <p>Información correspondiente a tu registro académico.</p>
          </div>
        </div>

        <div className="my-academic-info-student-grid">
          <div className="my-academic-info-student-card">
            <span>Nombre del estudiante</span>
            <strong>{studentInfo.name}</strong>
          </div>
          <div className="my-academic-info-student-card">
            <span>Código estudiantil</span>
            <strong>{studentInfo.code}</strong>
          </div>
          <div className="my-academic-info-student-card">
            <span>Documento de identidad</span>
            <strong>{studentInfo.document}</strong>
          </div>
          <div className="my-academic-info-student-card">
            <span>Correo electrónico</span>
            <strong>{studentInfo.email}</strong>
          </div>
          <div className="my-academic-info-student-card">
            <span>Estado académico</span>
            <strong>{studentInfo.academicStatus}</strong>
          </div>
        </div>
      </section>

      <section className="my-academic-info-section">
        <div className="my-academic-info-section-header">
          <div>
            <h2>Mis matrículas</h2>
            <p>Consulta tus registros de matrícula académica.</p>
          </div>
        </div>

        <div className="my-academic-info-table-container">
          <table className="my-academic-info-table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Programa académico</th>
                <th>Período</th>
                <th>Fecha de matrícula</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {enrollments.map((enrollment) => (
                <tr key={enrollment.id}>
                  <td>{enrollment.code}</td>
                  <td>{enrollment.program}</td>
                  <td>{enrollment.period}</td>
                  <td>{enrollment.enrollmentDate}</td>
                  <td>
                    <span className={`my-academic-info-status ${enrollment.status.toLowerCase()}`}>
                      {enrollment.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="my-academic-info-section">
        <div className="my-academic-info-section-header">
          <div>
            <h2>Mis resultados publicados</h2>
            <p>Consulta tus evaluaciones y calificaciones publicadas por período.</p>
          </div>
          <select
            value={selectedPeriod}
            onChange={(event) => setSelectedPeriod(event.target.value)}
            className="my-academic-info-period-select"
          >
            {periods.map((period) => (
              <option key={period} value={period}>{period}</option>
            ))}
          </select>
        </div>

        {filteredResults.length > 0 ? (
          <div className="my-academic-info-results">
            {filteredResults.map((result) => (
              <div className="my-academic-info-result-card" key={result.id}>
                <div className="my-academic-info-result-heading">
                  <div>
                    <h3>{result.subject}</h3>
                    <span>Grupo: {result.group}</span>
                  </div>
                  <span className="my-academic-info-period-badge">{result.period}</span>
                </div>

                <div className="my-academic-info-table-container">
                  <table className="my-academic-info-table">
                    <thead>
                      <tr>
                        <th>Evaluación</th>
                        <th>Calificación</th>
                        <th>Estado</th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.evaluations
                        .filter((evaluation) => evaluation.publicationStatus === "Publicado")
                        .map((evaluation) => (
                          <tr key={evaluation.id}>
                            <td>{evaluation.name}</td>
                            <td>{evaluation.grade.toFixed(1)}</td>
                            <td>
                              <span className="my-academic-info-status publicado">
                                Publicado
                              </span>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="my-academic-info-empty">
            No hay resultados publicados para el período seleccionado.
          </div>
        )}
      </section>
    </main>
  );
}

export default MyAcademicInfo;
