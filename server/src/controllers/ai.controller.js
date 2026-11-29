const { testGeminiConnection } = require("../services/ai.service");

async function testAI(req, res) {
  try {
    const result = await testGeminiConnection();

    res.status(200).json({
      success: true,
      message: "Gemini AI connected successfully",
      result,
    });
  } catch (error) {
    console.error("Gemini test failed:", error.message);

    res.status(500).json({
      success: false,
      message: "Gemini connection failed",
      error: error.message,
    });
  }
}

module.exports = {
  testAI,
};