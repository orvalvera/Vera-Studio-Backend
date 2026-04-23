const express = require("express");
const router = express.Router();

const {
  getServicios,
  getServicioById,
  createServicio,
  updateServicio,
  deleteServicio,
} = require("../controllers/serviciosControllers");
const { protect } = require("../middleware/authMiddleware");

router.route("/").get(getServicios).post(protect, createServicio);
router
  .route("/:id")
  .get(getServicioById)
  .put(protect, updateServicio)
  .delete(protect, deleteServicio);

module.exports = router;
