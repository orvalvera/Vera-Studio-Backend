const express = require("express");
const router = express.Router();

const {
  getProyectos,
  getProyectosPublicos,
  getMisProyectos,
  getProyectoById,
  createProyecto,
  updateProyecto,
  deleteProyecto,
} = require("../controllers/proyectosControllers");
const { protect, admin } = require("../middleware/authMiddleware");

router
  .route("/")
  .get(protect, admin, getProyectos)
  .post(protect, admin, createProyecto);
router.get("/publicos", getProyectosPublicos);
router.get("/mis-proyectos", protect, getMisProyectos);
router
  .route("/:id")
  .get(protect, getProyectoById)
  .put(protect, admin, updateProyecto)
  .delete(protect, admin, deleteProyecto);

module.exports = router;
