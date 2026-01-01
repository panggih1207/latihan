const mongoose = require("mongoose"); // Import mongoose untuk koneksi database

// Fungsi untuk menghubungkan MongoDB
const connectDB = async () => {
  try {
    // Ambil URL MongoDB dari file .env
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1); // Keluar dari proses kalau koneksi gagal
  }
};

module.exports = connectDB; // Export agar bisa dipakai di file lain (server.js)
