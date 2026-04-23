const express = require("express");
const router = express.Router();

const {
  getSolicitudes,
  getSolicitudById,
  createSolicitud,
  updateSolicitud,
  deleteSolicitud,
} = require("../controllers/solicitudesControllers");
const { protect } = require("../middleware/authMiddleware");

router.route("/").get(protect, getSolicitudes).post(createSolicitud);
router
  .route("/:id")
  .get(protect, getSolicitudById)
  .put(protect, updateSolicitud)
  .delete(protect, deleteSolicitud);

module.exports = router;
