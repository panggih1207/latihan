const mongoose = require("mongoose");

// Definisikan struktur (schema) data Todo
const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,   // wajib diisi
  },
  completed: {
    type: Boolean,
    default: false,   // nilai default = belum selesai
  },
}, { timestamps: true }); // otomatis buat field createdAt & updatedAt

// Buat model dari schema di atas
module.exports = mongoose.model("Todo", todoSchema);
