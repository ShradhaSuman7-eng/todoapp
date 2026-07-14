const express = require("express");
const dotenv = require("dotenv");
const app = express();

const connectDB = require("./config/db");
const authRoutes = require("./routes/auth.routes");

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.send("Home page");
});

app.use("/api/auth", authRoutes);

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
