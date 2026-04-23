const express = require("express");
const router = express.Router();

const {
  getProyectos,
  getProyectoById,
  createProyecto,
  updateProyecto,
  deleteProyecto,
} = require("../controllers/proyectosControllers");
const { protect } = require("../middleware/authMiddleware");

router.route("/").get(getProyectos).post(protect, createProyecto);
router
  .route("/:id")
  .get(getProyectoById)
  .put(protect, updateProyecto)
  .delete(protect, deleteProyecto);

module.exports = router;
