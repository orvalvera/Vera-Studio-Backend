const asyncHandler = require("express-async-handler");
const Proyecto = require("../models/proyectosModel");

const getProyectos = asyncHandler(async (req, res) => {
  const proyectos = await Proyecto.find({});
  res.status(200).json(proyectos);
});

const getProyectoById = asyncHandler(async (req, res) => {
  const proyecto = await Proyecto.findById(req.params.id);

  if (!proyecto) {
    res.status(404);
    throw new Error("No se encontró ese proyecto");
  }

  res.status(200).json(proyecto);
});

const createProyecto = asyncHandler(async (req, res) => {
  const { titulo, tipo, descripcion } = req.body;

  if (!titulo || !tipo || !descripcion) {
    res.status(400);
    throw new Error("Faltan datos obligatorios para crear el proyecto");
  }

  const proyecto = await Proyecto.create({
    titulo,
    tipo,
    descripcion,
    cliente: req.body.cliente,
    resultado: req.body.resultado,
    imagenUrl: req.body.imagenUrl,
    destacado: req.body.destacado,
  });

  if (proyecto) {
    res.status(201).json(proyecto);
  } else {
    res.status(500);
    throw new Error("Error al crear el proyecto");
  }
});

const updateProyecto = asyncHandler(async (req, res) => {
  const proyecto = await Proyecto.findById(req.params.id);

  if (!proyecto) {
    res.status(404);
    throw new Error("No se encontró ese proyecto");
  }

  const proyectoUpdated = await Proyecto.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true,
    },
  );

  res.status(200).json(proyectoUpdated);
});

const deleteProyecto = asyncHandler(async (req, res) => {
  const proyecto = await Proyecto.findById(req.params.id);

  if (!proyecto) {
    res.status(404);
    throw new Error("No se encontró ese proyecto");
  }

  await proyecto.deleteOne();

  res.status(200).json({ mensaje: "Proyecto eliminado" });
});

module.exports = {
  getProyectos,
  getProyectoById,
  createProyecto,
  updateProyecto,
  deleteProyecto,
};
