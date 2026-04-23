const mongoose = require("mongoose");

const proyectosSchema = mongoose.Schema(
  {
    titulo: {
      type: String,
      required: [true, "Por favor ingrese el titulo del proyecto"],
    },
    tipo: {
      type: String,
      required: [true, "Por favor ingrese el tipo de proyecto"],
    },
    descripcion: {
      type: String,
      required: [true, "Por favor ingrese la descripcion del proyecto"],
    },
    cliente: {
      type: String,
      default: "Cliente anonimo",
    },
    resultado: {
      type: String,
      default: "Sin resultado registrado",
    },
    imagenUrl: {
      type: String,
      default: "",
    },
    destacado: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Proyecto", proyectosSchema);
