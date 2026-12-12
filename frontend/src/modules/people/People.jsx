
import { useEffect, useMemo, useState } from 'react';
import './People.css';

const API_BASE_URL = 'http://localhost:3000/api';
const PAGE_SIZE = 5;

const EMPTY_FORM = {
  documentType: 'CC',
  documentNumber: '',
  firstNames: '',
  lastNames: '',
  email: '',
  phone: '',
  personStatus: 'Activo',
  profileType: 'Estudiante',
  studentCode: '',
  entryDate: '',
  academicStatus: 'Activo',
  teacherCode: '',
  teacherStatus: 'Activo',
};

// =====================================================
// FUNCIONES DE CONVERSION DE DATOS
// =====================================================

const convertirEstado = (estado) =>
  estado === 'ACTIVO' ? 'Activo' : 'Inactivo';

const convertirEstadoDB = (estado) =>
  estado === 'Activo' ? 'ACTIVO' : 'INACTIVO';

const convertirEstudiante = (item) => ({
  id: `Estudiante-${item.id}`,
  backendId: item.id,
  idPersona: item.id_persona,
  documentType: item.tipo_documento,
  documentNumber: item.numero_documento,
  firstNames: item.nombres,
  lastNames: item.apellidos,
  email: item.correo || '',
  phone: item.celular || '',
  personStatus: convertirEstado(item.estado),
  profileType: 'Estudiante',
  studentCode: item.codigo_estudiantil || '',
  entryDate: item.fecha_ingreso
    ? String(item.fecha_ingreso).slice(0, 10)
    : '',
  academicStatus: convertirEstado(item.estado),
  teacherCode: '',
  teacherStatus: 'Activo',
});

const convertirDocente = (item) => ({
  id: `Docente-${item.id}`,
  backendId: item.id,
  idPersona: item.id_persona,
  documentType: item.tipo_documento,
  documentNumber: item.numero_documento,
  firstNames: item.nombres,
  lastNames: item.apellidos,
  email: item.correo || '',
  phone: item.celular || '',
  personStatus: convertirEstado(item.estado),
  profileType: 'Docente',
  studentCode: '',
  entryDate: '',
  academicStatus: 'Activo',
  teacherCode: item.codigo_docente || '',
  teacherStatus: convertirEstado(item.estado),
});

// =====================================================
// COMUNICACION CON EL BACKEND
// =====================================================

const leerRespuestaAPI = async (response) => {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.mensaje || `Error del servidor: HTTP ${response.status}`
    );
  }

  return data;
};

const cargarPersonasAPI = async () => {
  const [respuestaEstudiantes, respuestaDocentes] = await Promise.all([
    fetch(`${API_BASE_URL}/estudiantes`),
    fetch(`${API_BASE_URL}/docentes`),
  ]);

  const [estudiantes, docentes] = await Promise.all([
    leerRespuestaAPI(respuestaEstudiantes),
    leerRespuestaAPI(respuestaDocentes),
  ]);

  if (!Array.isArray(estudiantes) || !Array.isArray(docentes)) {
    throw new Error('El servidor devolvió una respuesta no válida.');
  }

  return [
    ...estudiantes.map(convertirEstudiante),
    ...docentes.map(convertirDocente),
  ];
};

const obtenerPayload = (form) => {
  const payload = {
    tipoDocumento: form.documentType,
    numeroDocumento: form.documentNumber.trim(),
    nombres: form.firstNames.trim(),
    apellidos: form.lastNames.trim(),
    correo: form.email.trim() || null,
    telefono: form.phone.trim() || null,
    estado: convertirEstadoDB(form.personStatus),
  };

  if (form.profileType === 'Estudiante') {
    payload.codigoEstudiantil = form.studentCode.trim() || null;
    payload.fechaIngreso = form.entryDate || null;
  } else {
    payload.codigoDocente = form.teacherCode.trim() || null;
  }

  return payload;
};

// =====================================================
// COMPONENTE PRINCIPAL
// =====================================================

function People() {
  const [people, setPeople] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [actionError, setActionError] = useState('');
  const [updatingPersonId, setUpdatingPersonId] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editingPerson, setEditingPerson] = useState(null);

  const [form, setForm] = useState(EMPTY_FORM);

  // ===================================================
  // CARGAR ESTUDIANTES Y DOCENTES DESDE POSTGRESQL
  // ===================================================

  useEffect(() => {
    let cancelado = false;

    const cargarPersonas = async () => {
      try {
        setLoading(true);
        setLoadError('');

        const resultado = await cargarPersonasAPI();

        if (!cancelado) {
          setPeople(resultado);
        }
      } catch (error) {
        if (!cancelado) {
          setLoadError(error.message);
        }
      } finally {
        if (!cancelado) {
          setLoading(false);
        }
      }
    };

    cargarPersonas();

    return () => {
      cancelado = true;
    };
  }, []);

  // ===================================================
  // FILTROS Y ESTADISTICAS
  // ===================================================

  const filteredPeople = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    if (!search) {
      return people;
    }

    return people.filter((person) => {
      const searchableValues = [
        person.documentType,
        person.documentNumber,
        person.firstNames,
        person.lastNames,
        person.email,
        person.studentCode,
        person.teacherCode,
        person.profileType,
        person.personStatus,
      ];

      return searchableValues.some((value) =>
        String(value || '').toLowerCase().includes(search)
      );
    });
  }, [people, searchTerm]);

  const pageCount = Math.max(
    1,
    Math.ceil(filteredPeople.length / PAGE_SIZE)
  );

  const visiblePeople = filteredPeople.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const activePeople = people.filter(
    (person) => person.personStatus === 'Activo'
  ).length;

  const studentProfiles = people.filter(
    (person) => person.profileType === 'Estudiante'
  ).length;

  const teacherProfiles = people.filter(
    (person) => person.profileType === 'Docente'
  ).length;

  // ===================================================
  // FORMULARIO
  // ===================================================

  function openCreateModal() {
    setEditingId(null);
    setEditingPerson(null);
    setForm(EMPTY_FORM);
    setActionError('');
    setIsModalOpen(true);
  }

  function openEditModal(person) {
    setEditingId(person.id);
    setEditingPerson(person);

    setForm({
      documentType: person.documentType,
      documentNumber: person.documentNumber,
      firstNames: person.firstNames,
      lastNames: person.lastNames,
      email: person.email,
      phone: person.phone,
      personStatus: person.personStatus,
      profileType: person.profileType,
      studentCode: person.studentCode,
      entryDate: person.entryDate,
      academicStatus: person.academicStatus,
      teacherCode: person.teacherCode,
      teacherStatus: person.teacherStatus,
    });

    setActionError('');
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setEditingId(null);
    setEditingPerson(null);
    setForm(EMPTY_FORM);
    setActionError('');
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previousForm) => {
      // El estado personal es compartido por el modelo actual
      // de personas, estudiantes y docentes.
      if (
        name === 'personStatus' ||
        name === 'academicStatus' ||
        name === 'teacherStatus'
      ) {
        return {
          ...previousForm,
          personStatus: value,
          academicStatus: value,
          teacherStatus: value,
        };
      }

      return {
        ...previousForm,
        [name]: value,
      };
    });
  }

  // ===================================================
  // VALIDACION Y GUARDADO
  // ===================================================

  async function handleSubmit(event) {
    event.preventDefault();

    if (saving) {
      return;
    }

    setActionError('');

    const documentNumber = form.documentNumber.trim();
    const studentCode = form.studentCode.trim();
    const teacherCode = form.teacherCode.trim();

    if (
      form.profileType === 'Estudiante' &&
      form.entryDate &&
      (
        !/^\d{4}-\d{2}-\d{2}$/.test(form.entryDate) ||
        Number.isNaN(Date.parse(`${form.entryDate}T00:00:00`)) ||
        new Date(`${form.entryDate}T00:00:00`).toISOString().slice(0, 10) !==
          form.entryDate
      )
    ) {
      setActionError('La fecha de ingreso no es válida.');
      return;
    }

    // El backend actual no dispone de una operación para
    // convertir directamente un perfil de estudiante en docente.
    if (
      editingPerson &&
      editingPerson.profileType !== form.profileType
    ) {
      setActionError(
        'No se puede cambiar el tipo de perfil durante la edición.'
      );
      return;
    }

    const duplicateDocument = people.some(
      (person) =>
        person.idPersona !== editingPerson?.idPersona &&
        person.documentType === form.documentType &&
        person.documentNumber.toLowerCase() === documentNumber.toLowerCase()
    );

    if (duplicateDocument) {
      setActionError(
        'Ya existe una persona registrada con este tipo y número de documento.'
      );
      return;
    }

    if (form.profileType === 'Estudiante' && studentCode) {
      const duplicateStudentCode = people.some(
        (person) =>
          person.profileType === 'Estudiante' &&
          person.idPersona !== editingPerson?.idPersona &&
          person.studentCode.toLowerCase() === studentCode.toLowerCase()
      );

      if (duplicateStudentCode) {
        setActionError('El código estudiantil ya está registrado.');
        return;
      }
    }

    if (form.profileType === 'Docente' && teacherCode) {
      const duplicateTeacherCode = people.some(
        (person) =>
          person.profileType === 'Docente' &&
          person.idPersona !== editingPerson?.idPersona &&
          person.teacherCode.toLowerCase() === teacherCode.toLowerCase()
      );

      if (duplicateTeacherCode) {
        setActionError('El código docente ya está registrado.');
        return;
      }
    }

    const message =
      editingId !== null
        ? '¿Confirma la actualización de los datos y el perfil de esta persona?'
        : '¿Confirma el registro de esta persona y su perfil?';

    if (!window.confirm(message)) {
      return;
    }

    const personData = obtenerPayload({
      ...form,
      documentNumber,
      studentCode,
      teacherCode,
    });

    const esEstudiante = form.profileType === 'Estudiante';

    const endpoint = esEstudiante
      ? `${API_BASE_URL}/estudiantes`
      : `${API_BASE_URL}/docentes`;

    const url =
      editingPerson !== null
        ? `${endpoint}/${editingPerson.backendId}`
        : endpoint;

    const method = editingPerson !== null ? 'PUT' : 'POST';

    try {
      setSaving(true);

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(personData),
      });

      await leerRespuestaAPI(response);

      closeModal();
      setCurrentPage(1);

      // Actualizar la lista con los registros reales.
      try {
        const personasActualizadas = await cargarPersonasAPI();
        setPeople(personasActualizadas);
        setLoadError('');
      } catch (error) {
        setLoadError(
          'El registro se guardó correctamente, pero no se pudo actualizar la lista: ' +
            error.message
        );
      }

      window.alert(
        editingPerson !== null
          ? 'Los datos de la persona se actualizaron correctamente.'
          : 'La persona se registró correctamente.'
      );
    } catch (error) {
      setActionError(error.message);
    } finally {
      setSaving(false);
    }
  }

  // ===================================================
  // ACTIVAR Y DESACTIVAR PERSONAS
  // ===================================================

  async function togglePersonStatus(person) {
    if (updatingPersonId !== null) {
      return;
    }

    const newStatus =
      person.personStatus === 'Activo' ? 'Inactivo' : 'Activo';

    const confirmed = window.confirm(
      `¿Confirma cambiar el estado de ${person.firstNames} ${person.lastNames} a ${newStatus}?`
    );

    if (!confirmed) {
      return;
    }

    const payload = {
      tipoDocumento: person.documentType,
      numeroDocumento: person.documentNumber,
      nombres: person.firstNames,
      apellidos: person.lastNames,
      correo: person.email || null,
      telefono: person.phone || null,
      estado: convertirEstadoDB(newStatus),
    };

    const esEstudiante = person.profileType === 'Estudiante';

    if (esEstudiante) {
      payload.codigoEstudiantil = person.studentCode || null;
      payload.fechaIngreso = person.entryDate || null;
    } else {
      payload.codigoDocente = person.teacherCode || null;
    }

    const endpoint = esEstudiante
      ? `${API_BASE_URL}/estudiantes/${person.backendId}`
      : `${API_BASE_URL}/docentes/${person.backendId}`;

    try {
      setUpdatingPersonId(person.id);

      const response = await fetch(endpoint, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      await leerRespuestaAPI(response);

      // Refrescar personas y docentes desde PostgreSQL.
      try {
        const personasActualizadas = await cargarPersonasAPI();
        setPeople(personasActualizadas);
        setLoadError('');
      } catch (error) {
        setLoadError(
          'El estado se actualizó, pero no se pudo refrescar la lista: ' +
            error.message
        );

        setPeople((previousPeople) =>
          previousPeople.map((item) =>
            item.idPersona === person.idPersona
              ? {
                  ...item,
                  personStatus: newStatus,
                  academicStatus: newStatus,
                  teacherStatus: newStatus,
                }
              : item
          )
        );
      }

      window.alert(`El estado de ${person.firstNames} se actualizó correctamente.`);
    } catch (error) {
      window.alert(error.message);
    } finally {
      setUpdatingPersonId(null);
    }
  }

  // ===================================================
  // BUSQUEDA
  // ===================================================

  function handleSearchChange(event) {
    setSearchTerm(event.target.value);
    setCurrentPage(1);
  }

  // ===================================================
  // INTERFAZ
  // ===================================================

  return (
    <main className="people-page">
      <header className="people-header">
        <div>
          <span className="people-breadcrumb">
            ADMINISTRACIÓN / REGISTROS
          </span>

          <h1>Gestión de personas</h1>

          <p>
            Registra y administra estudiantes y docentes de la institución.
          </p>
        </div>

        <button
          type="button"
          className="people-primary-button"
          onClick={openCreateModal}
          disabled={loading}
        >
          + Nueva persona
        </button>
      </header>

      {loading && (
        <p role="status">
          Cargando estudiantes y docentes...
        </p>
      )}

      {loadError && (
        <p role="alert" className="people-error-message">
          {loadError}
        </p>
      )}

      <section className="people-statistics">
        <article className="people-stat-card">
          <span>Total de personas</span>
          <strong>{people.length}</strong>
        </article>

        <article className="people-stat-card">
          <span>Personas activas</span>
          <strong>{activePeople}</strong>
        </article>

        <article className="people-stat-card">
          <span>Estudiantes</span>
          <strong>{studentProfiles}</strong>
        </article>

        <article className="people-stat-card">
          <span>Docentes</span>
          <strong>{teacherProfiles}</strong>
        </article>
      </section>

      <section className="people-table-section">
        <div className="people-section-heading">
          <div>
            <h2>Listado de personas</h2>
            <p>
              Consulta y administra los perfiles académicos registrados.
            </p>
          </div>
        </div>

        <div className="people-toolbar">
          <label htmlFor="people-search">
            Buscar persona
          </label>

          <input
            id="people-search"
            type="search"
            placeholder="Documento, nombre o perfil..."
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </div>

        <div className="people-table-container">
          <table className="people-table">
            <thead>
              <tr>
                <th>Documento</th>
                <th>Nombre completo</th>
                <th>Correo electrónico</th>
                <th>Perfil</th>
                <th>Código académico</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {visiblePeople.map((person) => {
                const academicCode =
                  person.profileType === 'Estudiante'
                    ? person.studentCode
                    : person.teacherCode;

                return (
                  <tr key={person.id}>
                    <td className="people-document-cell">
                      <strong>{person.documentType}</strong>
                      <span>{person.documentNumber}</span>
                    </td>

                    <td>
                      {person.firstNames} {person.lastNames}
                    </td>

                    <td>
                      {person.email || 'No registrado'}
                    </td>

                    <td>
                      <span className="people-profile-tag">
                        {person.profileType}
                      </span>
                    </td>

                    <td>
                      {academicCode || 'No asignado'}
                    </td>

                    <td>
                      <span
                        className={`people-status ${
                          person.personStatus === 'Activo'
                            ? 'people-status-active'
                            : 'people-status-inactive'
                        }`}
                      >
                        {person.personStatus}
                      </span>
                    </td>

                    <td>
                      <div className="people-actions">
                        <button
                          type="button"
                          className="people-edit-button"
                          onClick={() => openEditModal(person)}
                        >
                          Editar
                        </button>

                        <button
                          type="button"
                          className="people-status-button"
                          onClick={() => togglePersonStatus(person)}
                          disabled={updatingPersonId !== null}
                        >
                          {updatingPersonId === person.id
                            ? 'Actualizando...'
                            : person.personStatus === 'Activo'
                              ? 'Desactivar'
                              : 'Activar'}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {!loading && visiblePeople.length === 0 && (
                <tr>
                  <td colSpan="7" className="people-empty-state">
                    No se encontraron personas.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="people-pagination">
          <span>
            {filteredPeople.length} registro(s) encontrado(s)
          </span>

          <div className="people-pagination-controls">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
            >
              Anterior
            </button>

            <span>
              Página {currentPage} de {pageCount}
            </span>

            <button
              type="button"
              disabled={currentPage === pageCount}
              onClick={() => setCurrentPage((page) => page + 1)}
            >
              Siguiente
            </button>
          </div>
        </div>
      </section>

      {/* =================================================
          MODAL DE REGISTRO Y EDICION
      ================================================= */}

      {isModalOpen && (
        <div className="people-modal-overlay">
          <section
            className="people-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="people-modal-title"
          >
            <header className="people-modal-header">
              <div>
                <span>GESTIÓN DE PERSONAS</span>

                <h2 id="people-modal-title">
                  {editingId !== null
                    ? 'Editar persona y perfil'
                    : 'Registrar persona y perfil'}
                </h2>
              </div>

              <button
                type="button"
                className="people-close-button"
                onClick={closeModal}
                aria-label="Cerrar formulario"
              >
                ×
              </button>
            </header>

            <form onSubmit={handleSubmit}>
              <section className="people-form-section">
                <h3>Datos personales</h3>

                <div className="people-form-grid">
                  <label>
                    Tipo de documento *

                    <select
                      name="documentType"
                      value={form.documentType}
                      onChange={handleChange}
                      required
                    >
                      <option value="CC">Cédula de ciudadanía</option>
                      <option value="TI">Tarjeta de identidad</option>
                      <option value="CE">Cédula de extranjería</option>
                      <option value="Pasaporte">Pasaporte</option>
                      <option value="Otro">Otro</option>
                    </select>
                  </label>

                  <label>
                    Número de documento *

                    <input
                      type="text"
                      name="documentNumber"
                      value={form.documentNumber}
                      onChange={handleChange}
                      placeholder="Número de identificación"
                      maxLength={30}
                      required
                    />
                  </label>

                  <label>
                    Nombres *

                    <input
                      type="text"
                      name="firstNames"
                      value={form.firstNames}
                      onChange={handleChange}
                      placeholder="Nombres"
                      maxLength={100}
                      required
                    />
                  </label>

                  <label>
                    Apellidos *

                    <input
                      type="text"
                      name="lastNames"
                      value={form.lastNames}
                      onChange={handleChange}
                      placeholder="Apellidos"
                      maxLength={100}
                      required
                    />
                  </label>

                  <label>
                    Correo electrónico

                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="persona@institucion.edu"
                      maxLength={100}
                    />
                  </label>

                  <label>
                    Teléfono

                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Número de contacto"
                      maxLength={30}
                    />
                  </label>
                </div>
              </section>

              <section className="people-form-section">
                <h3>Perfil académico</h3>

                <label className="people-profile-select">
                  Tipo de perfil *

                  <select
                    name="profileType"
                    value={form.profileType}
                    onChange={handleChange}
                    disabled={editingPerson !== null}
                    required
                  >
                    <option value="Estudiante">
                      Estudiante
                    </option>

                    <option value="Docente">
                      Docente
                    </option>
                  </select>
                </label>

                {editingPerson !== null && (
                  <p>
                    El tipo de perfil no se puede cambiar durante la edición.
                  </p>
                )}

                {form.profileType === 'Estudiante' && (
                  <div className="people-profile-fields">
                    <div className="people-profile-description">
                      Información correspondiente al perfil académico del estudiante.
                    </div>

                    <div className="people-form-grid">
                      <label>
                        Código estudiantil (si aplica)

                        <input
                          type="text"
                          name="studentCode"
                          value={form.studentCode}
                          onChange={handleChange}
                          placeholder="Código del estudiante"
                          maxLength={30}
                        />
                      </label>

                      <label>
                        Fecha de ingreso

                        <input
                          type="date"
                          name="entryDate"
                          value={form.entryDate}
                          onChange={handleChange}
                        />
                      </label>

                      <label>
                        Estado académico

                        <select
                          name="academicStatus"
                          value={form.academicStatus}
                          onChange={handleChange}
                        >
                          <option value="Activo">Activo</option>
                          <option value="Inactivo">Inactivo</option>
                        </select>
                      </label>
                    </div>
                  </div>
                )}

                {form.profileType === 'Docente' && (
                  <div className="people-profile-fields">
                    <div className="people-profile-description">
                      Información correspondiente al perfil académico del docente.
                    </div>

                    <div className="people-form-grid">
                      <label>
                        Código docente (opcional)

                        <input
                          type="text"
                          name="teacherCode"
                          value={form.teacherCode}
                          onChange={handleChange}
                          placeholder="Código del docente"
                          maxLength={30}
                        />
                      </label>

                      <label>
                        Estado del docente

                        <select
                          name="teacherStatus"
                          value={form.teacherStatus}
                          onChange={handleChange}
                        >
                          <option value="Activo">Activo</option>
                          <option value="Inactivo">Inactivo</option>
                        </select>
                      </label>
                    </div>
                  </div>
                )}
              </section>

              <section className="people-form-section">
                <h3>Estado de la persona</h3>

                <label className="people-person-status-select">
                  Estado del registro

                  <select
                    name="personStatus"
                    value={form.personStatus}
                    onChange={handleChange}
                  >
                    <option value="Activo">Activo</option>
                    <option value="Inactivo">Inactivo</option>
                  </select>
                </label>
              </section>

              {actionError && (
                <p role="alert" className="people-error-message">
                  {actionError}
                </p>
              )}

              <footer className="people-modal-actions">
                <button
                  type="button"
                  className="people-cancel-button"
                  onClick={closeModal}
                  disabled={saving}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="people-primary-button"
                  disabled={saving}
                >
                  {saving
                    ? 'Guardando...'
                    : editingId !== null
                      ? 'Guardar cambios'
                      : 'Registrar persona'}
                </button>
              </footer>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}

export default People;
