const mongoose = require("mongoose");

const solicitudesSchema = mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, "Por favor ingrese su nombre"],
    },
    email: {
      type: String,
      required: [true, "Por favor ingrese su correo"],
      lowercase: true,
      trim: true,
    },
    empresa: {
      type: String,
      default: "No especificada",
    },
    servicioInteres: {
      type: String,
      required: [true, "Por favor ingrese el servicio de interés"],
    },
    presupuesto: {
      type: Number,
      default: 0,
    },
    mensaje: {
      type: String,
      required: [true, "Por favor ingrese un mensaje"],
    },
    estado: {
      type: String,
      enum: ["nuevo", "en_proceso", "cerrado"],
      default: "nuevo",
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Solicitud", solicitudesSchema);
