const mongoose = require("mongoose");

const serviciosSchema = mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, "Por favor ingrese el nombre del servicio"],
    },
    descripcion: {
      type: String,
      required: [true, "Por favor ingrese la descripción del servicio"],
    },
    categoria: {
      type: String,
      required: [true, "Por favor ingrese la categoría del servicio"],
    },
    precioDesde: {
      type: Number,
      required: [true, "Por favor ingrese el precio base del servicio"],
    },
    imagenUrl: {
      type: String,
      default: "",
    },
    activo: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Servicio", serviciosSchema);
