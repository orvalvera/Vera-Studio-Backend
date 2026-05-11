const asyncHandler = require("express-async-handler");
const Solicitud = require("../models/solicitudesModel");

const getSolicitudes = asyncHandler(async (req, res) => {
  const solicitudes = await Solicitud.find({}).sort({ createdAt: -1 });
  res.status(200).json(solicitudes);
});

const getSolicitudById = asyncHandler(async (req, res) => {
  const solicitud = await Solicitud.findById(req.params.id);

  if (!solicitud) {
    res.status(404);
    throw new Error("No se encontró esa solicitud");
  }

  res.status(200).json(solicitud);
});

const createSolicitud = asyncHandler(async (req, res) => {
  const { nombre, email, servicioInteres, mensaje } = req.body;

  if (!nombre || !email || !servicioInteres || !mensaje) {
    res.status(400);
    throw new Error("Faltan datos obligatorios para crear la solicitud");
  }

  const solicitud = await Solicitud.create({
    nombre: nombre.trim(),
    email: email.trim().toLowerCase(),
    empresa: req.body.empresa,
    servicioInteres,
    presupuesto: req.body.presupuesto,
    mensaje,
    estado: req.body.estado,
  });

  if (solicitud) {
    res.status(201).json(solicitud);
  } else {
    res.status(500);
    throw new Error("Error al crear la solicitud");
  }
});

const updateSolicitud = asyncHandler(async (req, res) => {
  const solicitud = await Solicitud.findById(req.params.id);

  if (!solicitud) {
    res.status(404);
    throw new Error("No se encontró esa solicitud");
  }

  const solicitudUpdated = await Solicitud.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true,
      runValidators: true,
    },
  );

  res.status(200).json(solicitudUpdated);
});

const deleteSolicitud = asyncHandler(async (req, res) => {
  const solicitud = await Solicitud.findById(req.params.id);

  if (!solicitud) {
    res.status(404);
    throw new Error("No se encontró esa solicitud");
  }

  await solicitud.deleteOne();

  res.status(200).json({ mensaje: "Solicitud eliminada" });
});

module.exports = {
  getSolicitudes,
  getSolicitudById,
  createSolicitud,
  updateSolicitud,
  deleteSolicitud,
};
