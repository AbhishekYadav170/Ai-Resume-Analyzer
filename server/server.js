// 1. Load environment variables
require("dotenv").config();

// 2. Import packages
const express = require("express");
const cors = require("cors");

// 3. Create Express application
const app = express();

// 4. Define port
const PORT = process.env.PORT || 5000;

// 5. Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
  })
);

app.use(express.json());

// 6. Health route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "ResumeAI Backend is running 🚀",
  });
});

// 7. API routes
const healthRoutes = require("./src/routes/health.routes");
app.use("/api/health", healthRoutes);

//Ai routes
const aiRoutes = require("./src/routes/ai.routes");
app.use("/api/ai", aiRoutes);

// 8. Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});