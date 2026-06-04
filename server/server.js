const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const menuRoutes = require("./routes/menuRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/menu", menuRoutes);

// connect database
connectDB();

// 👇 ADD THIS
app.use("/api/users", userRoutes);
app.use("/api/menu", menuRoutes);

app.get("/", (req, res) => {
  res.send("Restaurant ERP API is running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});