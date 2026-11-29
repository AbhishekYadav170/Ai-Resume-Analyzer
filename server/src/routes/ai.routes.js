const express = require("express");

const router = express.Router();

const { testAI } = require("../controllers/ai.controller");

// GET /api/ai/test
router.get("/test", testAI);

module.exports = router;