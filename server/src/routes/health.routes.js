const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    status: "Healthy",
    message: "ResumeAI API is working properly",
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;