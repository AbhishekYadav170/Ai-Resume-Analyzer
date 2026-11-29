// AI service: Gemini API connection

async function testGeminiConnection() {
  // Load Gemini SDK
  const { GoogleGenAI } = await import("@google/genai");

  // Check API key
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("Gemini API key is missing in .env");
  }

  // Create Gemini client
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  // Send a test prompt
  const response = await ai.models.generateContent({
    model: "gemini-3.8-flash",
    contents: "Reply with exactly: ResumeAI AI connection successful",
  });

  // Return AI response
  return response.text;
}

module.exports = {
  testGeminiConnection,
};