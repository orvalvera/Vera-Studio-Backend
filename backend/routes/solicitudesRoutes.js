const express = require("express");
const router = express.Router();

const {
  getSolicitudes,
  getSolicitudById,
  createSolicitud,
  updateSolicitud,
  deleteSolicitud,
} = require("../controllers/solicitudesControllers");
const { protect, admin } = require("../middleware/authMiddleware");

router.route("/").get(protect, admin, getSolicitudes).post(createSolicitud);
router
  .route("/:id")
  .get(protect, admin, getSolicitudById)
  .put(protect, admin, updateSolicitud)
  .delete(protect, admin, deleteSolicitud);

module.exports = router;
