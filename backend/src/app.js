
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const estudianteRoutes = require("./routes/estudianteRoutes");
const docenteRoutes = require("./routes/docenteRoutes");
const asignaturaRoutes = require("./routes/asignaturaRoutes");
const matriculaRoutes = require("./routes/matriculaRoutes");
const periodoAcademicoRoutes = require("./routes/periodoAcademicoRoutes");
const grupoAcademicoRoutes = require("./routes/grupoAcademicoRoutes");
const evaluacionRoutes = require("./routes/evaluacionRoutes");
const calificacionRoutes = require("./routes/calificacionRoutes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

// ==========================================
// RUTAS DE AUTENTICACION
// ==========================================

app.use("/api/auth", authRoutes);

// ==========================================
// RUTAS DE MODULOS ACADEMICOS
// ==========================================

app.use("/api/estudiantes", estudianteRoutes);
app.use("/api/docentes", docenteRoutes);
app.use("/api/asignaturas", asignaturaRoutes);
app.use("/api/matriculas", matriculaRoutes);
app.use("/api/periodos-academicos", periodoAcademicoRoutes);
app.use("/api/grupos-academicos", grupoAcademicoRoutes);
app.use("/api/evaluaciones", evaluacionRoutes);
app.use("/api/calificaciones", calificacionRoutes);

// ==========================================
// MANEJO GLOBAL DE ERRORES
// ==========================================

app.use(errorHandler);

module.exports = app;
