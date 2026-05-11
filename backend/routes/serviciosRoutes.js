const express = require("express");
const router = express.Router();

const {
  getServicios,
  getServicioById,
  createServicio,
  updateServicio,
  deleteServicio,
} = require("../controllers/serviciosControllers");
const { protect, admin } = require("../middleware/authMiddleware");

router.route("/").get(getServicios).post(protect, admin, createServicio);
router
  .route("/:id")
  .get(getServicioById)
  .put(protect, admin, updateServicio)
  .delete(protect, admin, deleteServicio);

module.exports = router;
