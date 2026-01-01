const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config(); // Load file .env
connectDB(); // Hubungkan ke MongoDB

const app = express();
app.use(express.json()); // Supaya bisa baca JSON di request body

app.get("/", (req, res) => {
  res.send("Server berjalan dan MongoDB terkoneksi 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
