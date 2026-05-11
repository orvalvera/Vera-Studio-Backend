const asyncHandler = require("express-async-handler");
const Servicio = require("../models/serviciosModel");

const getServicios = asyncHandler(async (req, res) => {
  const servicios = await Servicio.find({ activo: { $ne: false } }).sort({
    createdAt: 1,
  });
  res.status(200).json(servicios);
});

const getServicioById = asyncHandler(async (req, res) => {
  const servicio = await Servicio.findById(req.params.id);

  if (!servicio) {
    res.status(404);
    throw new Error("No se encontró ese servicio");
  }

  res.status(200).json(servicio);
});

const createServicio = asyncHandler(async (req, res) => {
  const { nombre, descripcion, categoria, precioDesde } = req.body;

  if (!nombre || !descripcion || !categoria || precioDesde === undefined) {
    res.status(400);
    throw new Error("Faltan datos obligatorios para crear el servicio");
  }

  const servicio = await Servicio.create({
    nombre,
    descripcion,
    categoria,
    precioDesde,
    imagenUrl: req.body.imagenUrl,
    activo: req.body.activo,
  });

  if (servicio) {
    res.status(201).json(servicio);
  } else {
    res.status(500);
    throw new Error("Error al crear el servicio");
  }
});

const updateServicio = asyncHandler(async (req, res) => {
  const servicio = await Servicio.findById(req.params.id);

  if (!servicio) {
    res.status(404);
    throw new Error("No se encontró ese servicio");
  }

  const servicioUpdated = await Servicio.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true,
      runValidators: true,
    },
  );

  res.status(200).json(servicioUpdated);
});

const deleteServicio = asyncHandler(async (req, res) => {
  const servicio = await Servicio.findById(req.params.id);

  if (!servicio) {
    res.status(404);
    throw new Error("No se encontró ese servicio");
  }

  await servicio.deleteOne();

  res.status(200).json({ mensaje: "Servicio eliminado" });
});

module.exports = {
  getServicios,
  getServicioById,
  createServicio,
  updateServicio,
  deleteServicio,
};
