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
      default: "Cliente anónimo",
    },
    clienteEmail: {
      type: String,
      default: "",
      lowercase: true,
      trim: true,
    },
    estado: {
      type: String,
      enum: [
        "planeacion",
        "diseno",
        "desarrollo",
        "revision",
        "lanzado",
        "pausado",
      ],
      default: "planeacion",
    },
    avance: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },
    fechaEntrega: {
      type: String,
      default: "Por definir",
    },
    resultado: {
      type: String,
      default: "Sin resultado registrado",
    },
    imagenUrl: {
      type: String,
      default: "",
    },
    publico: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Proyecto", proyectosSchema);
