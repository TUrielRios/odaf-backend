const express = require("express")
const cors = require("cors")
const rateLimit = require("express-rate-limit")
require("dotenv").config()

// Importar rutas
const authRoutes = require("./routes/auth")
const pacienteRoutes = require("./routes/pacientes")
const turnoRoutes = require("./routes/turnos")
const profesionalRoutes = require("./routes/profesionales")
const servicioRoutes = require("./routes/servicios")
const configuracionRoutes = require("./routes/configuracion")
const odontogramaRoutes = require("./routes/odontogramas")
const historialClinicoRoutes = require("./routes/historiales-clinicos")
const prescripcionRoutes = require("./routes/prescripciones")
const planTratamientoRoutes = require("./routes/planes-tratamiento")
const presupuestoRoutes = require("./routes/presupuestos")
const archivoRoutes = require("./routes/archivos")
const prestacionRoutes = require("./routes/prestaciones")
const liquidacionRoutes = require("./routes/liquidaciones")
const whatsappRoutes = require("./routes/whatsapp")
const usuarioPacienteRoutes = require("./routes/usuarios-pacientes")

const app = express()

app.use(
  cors({
    // Se mantiene el dominio viejo por si vuelve; el nuevo (con y sin www) es el oficial desde 11/2026
    origin: [
      // FRONTEND_URL admite varias URLs separadas por coma (ej. dominio propio + vercel.app)
      ...(process.env.FRONTEND_URL || "").split(",").map((url) => url.trim()).filter(Boolean),
      "https://odaf-frontend.vercel.app",
      "http://localhost:5173",
      "https://www.odafodontologia.com",
      "https://odafodontologiaestetica.com",
      "https://www.odafodontologiaestetica.com",
    ],
    credentials: true,
  }),
)
// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 1000, // máximo 1000 requests por ventana de tiempo
})
app.use("/api/", limiter)

// Middlewares de parsing
app.use(express.json({ limit: "10mb" }))
app.use(express.urlencoded({ extended: true }))

// Servir archivos estáticos
app.use("/uploads", express.static("src/uploads"))
app.use("/uploads/fotos-pacientes", express.static("src/uploads/fotos-pacientes"))

// Rutas de la API
app.use("/api/auth", authRoutes)
app.use("/api/pacientes", pacienteRoutes)
app.use("/api/turnos", turnoRoutes)
app.use("/api/profesionales", profesionalRoutes)
app.use("/api/servicios", servicioRoutes)
app.use("/api/configuracion", configuracionRoutes)
app.use("/api/odontogramas", odontogramaRoutes)
app.use("/api/historiales-clinicos", historialClinicoRoutes)
app.use("/api/prescripciones", prescripcionRoutes)
app.use("/api/planes-tratamiento", planTratamientoRoutes)
app.use("/api/presupuestos", presupuestoRoutes)
app.use("/api/archivos", archivoRoutes)
app.use("/api/prestaciones", prestacionRoutes)
app.use("/api/liquidaciones", liquidacionRoutes)
app.use("/api/obras-sociales", require("./routes/obras-sociales"))
app.use("/api/usuarios-pacientes", require("./routes/usuarios-pacientes"))
app.use("/api/feriados", require("./routes/feriados"))
app.use("/api/ausencias", require("./routes/ausencias"))
app.use("/api/copagos", require("./routes/copagos"))
app.use("/api/cuenta-corriente", require("./routes/cuentaCorriente"))
app.use("/api/recordatorios", require("./routes/recordatorios"))
app.use("/api/procedimientos", require("./routes/procedimientos"))

app.use("/auth", authRoutes)
app.use("/pacientes", pacienteRoutes)
app.use("/turnos", turnoRoutes)
app.use("/profesionales", profesionalRoutes)
app.use("/servicios", servicioRoutes)
app.use("/configuracion", configuracionRoutes)
app.use("/odontogramas", odontogramaRoutes)
app.use("/historiales-clinicos", historialClinicoRoutes)
app.use("/prescripciones", prescripcionRoutes)
app.use("/planes-tratamiento", planTratamientoRoutes)
app.use("/presupuestos", presupuestoRoutes)
app.use("/archivos", archivoRoutes)
app.use("/prestaciones", prestacionRoutes)
app.use("/liquidaciones", liquidacionRoutes)
app.use("/obras-sociales", require("./routes/obras-sociales"))
app.use("/copagos", require("./routes/copagos"))
app.use("/cuenta-corriente", require("./routes/cuentaCorriente"))
app.use("/feriados", require("./routes/feriados"))
app.use("/recordatorios", require("./routes/recordatorios"))
app.use("/procedimientos", require("./routes/procedimientos"))
app.use("/whatsapp", whatsappRoutes)
app.use("/usuarios-pacientes", usuarioPacienteRoutes)

// WhatsApp routes (Twilio)
app.use("/api/whatsapp", whatsappRoutes)

// Portal paciente routes
app.use("/api/usuarios-pacientes", usuarioPacienteRoutes)

// Ruta de salud
app.get("/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() })
})

// Manejo de errores 404
app.use("*", (req, res) => {
  res.status(404).json({ error: "Endpoint no encontrado" })
})

// Manejo global de errores
app.use((error, req, res, next) => {
  console.error("Error:", error)
  res.status(error.status || 500).json({
    error: error.message || "Error interno del servidor",
    stack: error.stack, // Removed the conditional check for NODE_ENV
  })
})

module.exports = app
