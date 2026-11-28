import { useState } from 'react';
import './Groups.css';

// =========================================
// CATÁLOGOS DE DEMOSTRACIÓN
// =========================================

const INITIAL_PERIODS = [
  { code: '2026-1', name: 'Primer período académico 2026', status: 'ACTIVO' },
  { code: '2026-2', name: 'Segundo período académico 2026', status: 'BORRADOR' },
  { code: '2025-2', name: 'Segundo período académico 2025', status: 'CERRADO' },
  { code: '2025-1', name: 'Primer período académico 2025', status: 'CERRADO' },
  { code: '2024-2', name: 'Segundo período académico 2024', status: 'CERRADO' },
  { code: '2024-1', name: 'Primer período académico 2024', status: 'CERRADO' },
];

const INITIAL_SUBJECTS = [
  { code: 'MAT-101', name: 'Matemáticas básicas', status: 'ACTIVO' },
  { code: 'LEN-101', name: 'Lengua castellana', status: 'ACTIVO' },
  { code: 'TIC-101', name: 'Tecnología e informática', status: 'ACTIVO' },
  { code: 'CIE-101', name: 'Ciencias naturales', status: 'ACTIVO' },
  { code: 'SOC-101', name: 'Ciencias sociales', status: 'INACTIVO' },
  { code: 'ING-101', name: 'Idioma extranjero', status: 'ACTIVO' },
];

// Estos docentes son ficticios.
// En la integración real se consultarán los perfiles docentes activos.

const INITIAL_TEACHERS = [
  {
    id: 1,
    code: 'DOC-001',
    name: 'Docente de demostración 1',
    status: 'ACTIVO',
  },
  {
    id: 2,
    code: 'DOC-002',
    name: 'Docente de demostración 2',
    status: 'ACTIVO',
  },
  {
    id: 3,
    code: 'DOC-003',
    name: 'Docente de demostración 3',
    status: 'ACTIVO',
  },
  {
    id: 4,
    code: 'DOC-004',
    name: 'Docente de demostración 4',
    status: 'INACTIVO',
  },
];

// =========================================
// GRUPOS INICIALES DE DEMOSTRACIÓN
// =========================================

const INITIAL_GROUPS = [
  {
    id: 1,
    code: '01',
    subjectCode: 'MAT-101',
    periodCode: '2026-1',
    teacherId: 1,
    capacity: 30,
    enrollmentCount: 25,
    status: 'ACTIVO',
  },
  {
    id: 2,
    code: '01',
    subjectCode: 'LEN-101',
    periodCode: '2026-1',
    teacherId: 2,
    capacity: 25,
    enrollmentCount: 20,
    status: 'ACTIVO',
  },
  {
    id: 3,
    code: '02',
    subjectCode: 'TIC-101',
    periodCode: '2026-1',
    teacherId: 3,
    capacity: 25,
    enrollmentCount: 18,
    status: 'ACTIVO',
  },
  {
    id: 4,
    code: '01',
    subjectCode: 'CIE-101',
    periodCode: '2026-2',
    teacherId: 1,
    capacity: 30,
    enrollmentCount: 0,
    status: 'BORRADOR',
  },
  {
    id: 5,
    code: '01',
    subjectCode: 'ING-101',
    periodCode: '2025-2',
    teacherId: 2,
    capacity: 25,
    enrollmentCount: 22,
    status: 'CERRADO',
  },
  {
    id: 6,
    code: '02',
    subjectCode: 'MAT-101',
    periodCode: '2026-1',
    teacherId: 1,
    capacity: 20,
    enrollmentCount: 16,
    status: 'ACTIVO',
  },
];

const EMPTY_GROUP = {
  code: '',
  subjectCode: '',
  periodCode: '',
  teacherId: '',
  capacity: '1',
  status: 'BORRADOR',
};

const PAGE_SIZE = 5;

function Groups() {
  // =========================================
  // ESTADOS DEL COMPONENTE
  // =========================================

  const [groups, setGroups] = useState(INITIAL_GROUPS);

  const [periods] = useState(INITIAL_PERIODS);
  const [subjects] = useState(INITIAL_SUBJECTS);
  const [teachers] = useState(INITIAL_TEACHERS);

  const [groupForm, setGroupForm] = useState(EMPTY_GROUP);

  const [showForm, setShowForm] = useState(false);
  const [editingGroupId, setEditingGroupId] = useState(null);

  const [search, setSearch] = useState('');
  const [groupPage, setGroupPage] = useState(1);

  const [message, setMessage] = useState('');

  // =========================================
  // FUNCIONES AUXILIARES
  // =========================================

  function getSubject(code) {
    return subjects.find((subject) => subject.code === code);
  }

  function getPeriod(code) {
    return periods.find((period) => period.code === code);
  }

  function getTeacher(id) {
    return teachers.find((teacher) => teacher.id === Number(id));
  }

  function getStatusClass(status) {
    return status.toLowerCase();
  }

  function openNewForm() {
    setGroupForm({ ...EMPTY_GROUP });
    setEditingGroupId(null);
    setShowForm(true);
    setMessage('');
  }

  function openEditForm(group) {
    setGroupForm({
      code: group.code,
      subjectCode: group.subjectCode,
      periodCode: group.periodCode,
      teacherId: String(group.teacherId),
      capacity: String(group.capacity),
      status: group.status,
    });

    setEditingGroupId(group.id);
    setShowForm(true);
    setMessage('');
  }

  function closeForm() {
    setShowForm(false);
    setEditingGroupId(null);
    setGroupForm({ ...EMPTY_GROUP });
  }

  function updateFormField(event) {
    const { name, value } = event.target;

    setGroupForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  // =========================================
  // CREACIÓN Y ACTUALIZACIÓN DE GRUPOS
  // =========================================

  function handleSubmit(event) {
    event.preventDefault();

    const code = groupForm.code.trim().toUpperCase();
    const subjectCode = groupForm.subjectCode;
    const periodCode = groupForm.periodCode;
    const teacherId = Number(groupForm.teacherId);
    const capacity = Number(groupForm.capacity);

    if (!code || !subjectCode || !periodCode || !teacherId) {
      window.alert(
        'El código, la asignatura, el período y el docente responsable son obligatorios.'
      );
      return;
    }

    const selectedSubject = getSubject(subjectCode);
    const selectedPeriod = getPeriod(periodCode);
    const selectedTeacher = getTeacher(teacherId);

    if (!selectedSubject || !selectedPeriod) {
      window.alert('Debe seleccionar una asignatura y un período académico válidos.');
      return;
    }

    if (!selectedTeacher || selectedTeacher.status !== 'ACTIVO') {
      window.alert('El docente responsable debe tener un perfil docente activo.');
      return;
    }

    if (!Number.isInteger(capacity) || capacity <= 0) {
      window.alert('El cupo máximo debe ser un número entero mayor que cero.');
      return;
    }

    const currentGroup =
      editingGroupId === null ? null : groups.find((group) => group.id === editingGroupId);
    const isKeepingExistingInactiveSubject =
      currentGroup &&
      currentGroup.subjectCode === subjectCode &&
      selectedSubject.status !== 'ACTIVO';

    if (selectedSubject.status !== 'ACTIVO' && !isKeepingExistingInactiveSubject) {
      window.alert('No se puede asignar una asignatura inactiva a un grupo académico.');
      return;
    }

    if (currentGroup && capacity < currentGroup.enrollmentCount) {
      window.alert(
        `El cupo no puede ser inferior al número actual de matrículas (${currentGroup.enrollmentCount}).`
      );
      return;
    }

    const duplicatedGroup = groups.some(
      (group) =>
        group.periodCode === periodCode &&
        group.subjectCode === subjectCode &&
        group.code.toUpperCase() === code &&
        group.id !== editingGroupId
    );

    if (duplicatedGroup) {
      window.alert('Ya existe un grupo con la misma combinación de período, asignatura y código.');
      return;
    }

    const updatedGroup = {
      code,
      subjectCode,
      periodCode,
      teacherId,
      capacity,
      status: groupForm.status,
    };

    if (editingGroupId !== null) {
      const teacherChanged = currentGroup.teacherId !== teacherId;

      setGroups((previous) =>
        previous.map((group) =>
          group.id === editingGroupId ? { ...group, ...updatedGroup } : group
        )
      );

      setMessage(
        teacherChanged
          ? 'El grupo se actualizó y el docente responsable fue reasignado. La auditoría definitiva requiere integración con el backend.'
          : 'El grupo académico se actualizó correctamente.'
      );
    } else {
      setGroups((previous) => [
        {
          ...updatedGroup,
          id: Date.now(),
          enrollmentCount: 0,
        },
        ...previous,
      ]);

      setMessage('El grupo académico se registró correctamente.');
    }

    closeForm();
    setSearch('');
    setGroupPage(1);
  }

  // =========================================
  // CAMBIO DE ESTADO
  // =========================================

  function changeGroupStatus(group, newStatus) {
    if (group.status === newStatus) return;

    const confirmed = window.confirm(
      `¿Confirma cambiar el estado del grupo ${group.code} a ${newStatus}?`
    );

    if (!confirmed) return;

    setGroups((previous) =>
      previous.map((item) => (item.id === group.id ? { ...item, status: newStatus } : item))
    );

    setMessage(`El estado del grupo ${group.code} fue actualizado correctamente.`);
  }

  // =========================================
  // BÚSQUEDA
  // =========================================

  const filteredGroups = groups.filter((group) => {
    const query = search.trim().toLowerCase();

    const subject = getSubject(group.subjectCode);
    const period = getPeriod(group.periodCode);
    const teacher = getTeacher(group.teacherId);

    return (
      group.code.toLowerCase().includes(query) ||
      group.subjectCode.toLowerCase().includes(query) ||
      group.periodCode.toLowerCase().includes(query) ||
      (subject?.name || '').toLowerCase().includes(query) ||
      (period?.name || '').toLowerCase().includes(query) ||
      (teacher?.name || '').toLowerCase().includes(query)
    );
  });

  // =========================================
  // PAGINACIÓN
  // =========================================

  const totalPages = Math.max(1, Math.ceil(filteredGroups.length / PAGE_SIZE));

  const visibleGroups = filteredGroups.slice((groupPage - 1) * PAGE_SIZE, groupPage * PAGE_SIZE);

  const currentPage =
  visibleGroups.length > 0
    ? Math.floor(filteredGroups.indexOf(visibleGroups[0]) / PAGE_SIZE) + 1
    : 1;
  
  // =========================================
  // INDICADORES
  // =========================================

  const activeGroups = groups.filter((group) => group.status === 'ACTIVO').length;

  const totalCapacity = groups
    .filter((group) => group.status === 'ACTIVO')
    .reduce((total, group) => total + group.capacity, 0);

  const totalEnrollments = groups.reduce((total, group) => total + group.enrollmentCount, 0);

  const availableTeachers = teachers.filter((teacher) => teacher.status === 'ACTIVO');

  // =========================================
  // RENDERIZADO
  // =========================================

  return (
    <main className="groups-page">
      <header className="groups-header">
        <div>
          <span className="groups-breadcrumb">ADMINISTRACIÓN / GESTIÓN ACADÉMICA</span>

          <h1>Grupos académicos</h1>

          <p>
            Administra los grupos, sus asignaturas, períodos, docentes responsables y capacidad de
            matrícula.
          </p>
        </div>
      </header>

      <div className="groups-demo-notice">
        <strong>Vista de demostración:</strong> los registros son ficticios y los cambios se
        conservan temporalmente en React. Las relaciones reales con asignaturas, períodos y perfiles
        docentes, así como la auditoría, requieren integración con el backend y PostgreSQL.
      </div>

      {message && (
        <div className="groups-success-message" role="status">
          {message}
        </div>
      )}

      {/* =====================================
          INDICADORES GENERALES
      ===================================== */}

      <section className="groups-stats">
        <article className="groups-stat-card">
          <span>Grupos registrados</span>
          <strong>{groups.length}</strong>
        </article>

        <article className="groups-stat-card">
          <span>Grupos activos</span>
          <strong>{activeGroups}</strong>
        </article>

        <article className="groups-stat-card">
          <span>Cupo de grupos activos</span>
          <strong>{totalCapacity}</strong>
        </article>

        <article className="groups-stat-card">
          <span>Matrículas registradas</span>
          <strong>{totalEnrollments}</strong>
        </article>
      </section>

      {/* =====================================
          SECCIÓN PRINCIPAL
      ===================================== */}

      <section className="groups-section">
        <div className="groups-section-header">
          <div>
            <h2>Gestión de grupos académicos</h2>

            <p>
              Crea, consulta, actualiza y administra los grupos de la oferta académica
              institucional.
            </p>
          </div>

          <button type="button" className="groups-primary-button" onClick={openNewForm}>
            + Nuevo grupo
          </button>
        </div>

        {/* =====================================
            FORMULARIO DE GRUPOS
        ===================================== */}

        {showForm && (
          <form className="groups-form" onSubmit={handleSubmit}>
            <h3>
              {editingGroupId !== null ? 'Editar grupo académico' : 'Registrar grupo académico'}
            </h3>

            <div className="groups-form-grid">
              <label className="groups-field">
                Código del grupo *
                <input
                  name="code"
                  value={groupForm.code}
                  onChange={updateFormField}
                  placeholder="Ej. 01"
                  required
                />
              </label>

              <label className="groups-field">
                Asignatura *
                <select
                  name="subjectCode"
                  value={groupForm.subjectCode}
                  onChange={updateFormField}
                  required
                >
                  <option value="">Seleccione una asignatura</option>

                  {subjects
                    .filter(
                      (subject) =>
                        subject.status === 'ACTIVO' ||
                        (editingGroupId !== null &&
                          groups.some(
                            (group) =>
                              group.id === editingGroupId && group.subjectCode === subject.code
                          ))
                    )
                    .map((subject) => (
                      <option key={subject.code} value={subject.code}>
                        {subject.code} - {subject.name}
                        {subject.status !== 'ACTIVO' ? ' (Inactiva)' : ''}
                      </option>
                    ))}
                </select>
              </label>

              <label className="groups-field">
                Período académico *
                <select
                  name="periodCode"
                  value={groupForm.periodCode}
                  onChange={updateFormField}
                  required
                >
                  <option value="">Seleccione un período</option>

                  {periods.map((period) => (
                    <option key={period.code} value={period.code}>
                      {period.code} - {period.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="groups-field">
                Docente responsable *
                <select
                  name="teacherId"
                  value={groupForm.teacherId}
                  onChange={updateFormField}
                  required
                >
                  <option value="">Seleccione un docente</option>

                  {availableTeachers.map((teacher) => (
                    <option key={teacher.id} value={teacher.id}>
                      {teacher.code} - {teacher.name}
                    </option>
                  ))}
                </select>
                <small>Solo se muestran perfiles docentes activos de demostración.</small>
              </label>

              <label className="groups-field">
                Cupo máximo *
                <input
                  type="number"
                  name="capacity"
                  value={groupForm.capacity}
                  onChange={updateFormField}
                  min="1"
                  step="1"
                  required
                />
              </label>

              <label className="groups-field">
                Estado del grupo *
                <select name="status" value={groupForm.status} onChange={updateFormField} required>
                  <option value="BORRADOR">Borrador</option>
                  <option value="ACTIVO">Activo</option>
                  <option value="CERRADO">Cerrado</option>
                  <option value="INACTIVO">Inactivo</option>
                </select>
              </label>
            </div>

            <div className="groups-form-actions">
              <button type="button" className="groups-secondary-button" onClick={closeForm}>
                Cancelar
              </button>

              <button type="submit" className="groups-primary-button">
                {editingGroupId !== null ? 'Guardar cambios' : 'Registrar grupo'}
              </button>
            </div>
          </form>
        )}

        {/* =====================================
            BUSCADOR
        ===================================== */}

        <div className="groups-search-row">
          <input
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setGroupPage(1);
            }}
            placeholder="Buscar por código, asignatura, período o docente..."
            aria-label="Buscar grupos académicos"
          />

          <span>{filteredGroups.length} registro(s) encontrado(s)</span>
        </div>

        {/* =====================================
            TABLA DE GRUPOS
        ===================================== */}

        <div className="groups-table-container">
          <table className="groups-table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Asignatura</th>
                <th>Período</th>
                <th>Docente responsable</th>
                <th>Cupo máximo</th>
                <th>Matrículas</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {visibleGroups.length === 0 ? (
                <tr>
                  <td colSpan="8" className="groups-empty">
                    No se encontraron grupos académicos.
                  </td>
                </tr>
              ) : (
                visibleGroups.map((group) => {
                  const subject = getSubject(group.subjectCode);
                  const period = getPeriod(group.periodCode);
                  const teacher = getTeacher(group.teacherId);

                  return (
                    <tr key={group.id}>
                      <td>
                        <strong>{group.code}</strong>
                      </td>

                      <td>
                        <strong>{group.subjectCode}</strong>
                        <span className="groups-secondary-text">
                          {subject?.name || 'Asignatura no disponible'}
                        </span>
                      </td>

                      <td>
                        <strong>{group.periodCode}</strong>
                        <span className="groups-secondary-text">
                          {period?.name || 'Período no disponible'}
                        </span>
                      </td>

                      <td>
                        <strong>{teacher?.name || 'Sin docente'}</strong>
                        <span className="groups-secondary-text">{teacher?.code || '—'}</span>
                      </td>

                      <td>{group.capacity}</td>

                      <td>
                        {group.enrollmentCount} / {group.capacity}
                      </td>

                      <td>
                        <span className={`groups-status ${getStatusClass(group.status)}`}>
                          {group.status}
                        </span>
                      </td>

                      <td>
                        <div className="groups-row-actions">
                          <button type="button" onClick={() => openEditForm(group)}>
                            Editar
                          </button>

                          <select
                            aria-label={`Cambiar estado del grupo ${group.code}`}
                            value={group.status}
                            onChange={(event) => changeGroupStatus(group, event.target.value)}
                          >
                            <option value="BORRADOR">Borrador</option>
                            <option value="ACTIVO">Activo</option>
                            <option value="CERRADO">Cerrado</option>
                            <option value="INACTIVO">Inactivo</option>
                          </select>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* =====================================
            PAGINACIÓN
        ===================================== */}

        <div className="groups-pagination">
          <span>
            Página {groupPage} de {totalPages}
          </span>

          <div>
            <button
              type="button"
              disabled={groupPage === 1}
              onClick={() => setGroupPage((page) => page - 1)}
            >
              Anterior
            </button>

            <button
              type="button"
              disabled={groupPage >= totalPages}
              onClick={() => setGroupPage((page) => page + 1)}
            >
              Siguiente
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Groups;
