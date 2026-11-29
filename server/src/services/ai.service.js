// // AI service: Gemini API connection

// async function testGeminiConnection() {
//   // Load Gemini SDK
//   const { GoogleGenAI } = await import("@google/genai");

//   // Check API key
//   if (!process.env.GEMINI_API_KEY) {
//     throw new Error("Gemini API key is missing in .env");
//   }

//   // Create Gemini client
//   const ai = new GoogleGenAI({
//     apiKey: process.env.GEMINI_API_KEY,
//   });

//   // Send a test prompt
//   const response = await ai.models.generateContent({
//     model: "gemini-3.8-flash",
//     contents: "Reply with exactly: ResumeAI AI connection successful",
//   });

//   // Return AI response
//   return response.text;
// }

// module.exports = {
//   testGeminiConnection,
// };


async function testGeminiConnection() {
  const { GoogleGenAI } = await import("@google/genai");

  if (!process.env.GEMINI_API_KEY) {
    throw new Error("Gemini API key is missing in .env");
  }

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  const model = process.env.GEMINI_MODEL || "gemini-3.8-flash";

  // Maximum 3 attempts
  const maxAttempts = 3;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      console.log(`Gemini request attempt: ${attempt}`);

      const response = await ai.models.generateContent({
        model,
        contents: "Reply with exactly: ResumeAI AI connection successful",
      });

      return response.text;
    } catch (error) {
      const errorMessage = String(error.message || error);

      const isTemporaryError =
        errorMessage.includes("503") ||
        errorMessage.includes("UNAVAILABLE") ||
        errorMessage.includes("high demand");

      // Permanent error: don't retry
      if (!isTemporaryError) {
        throw error;
      }

      // No attempts left
      if (attempt === maxAttempts) {
        throw new Error(
          "Gemini is temporarily overloaded. Please try again later."
        );
      }

      // Exponential backoff
      const delay = 2000 * Math.pow(2, attempt - 1);

      console.log(`Gemini busy. Retrying after ${delay / 1000} seconds...`);

      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
}

module.exports = {
  testGeminiConnection,
};