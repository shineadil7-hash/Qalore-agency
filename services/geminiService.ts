
import { GoogleGenAI } from "@google/genai";

export const getProjectEstimate = async (description: string) => {
  // Use strictly direct process.env.API_KEY as per guidelines.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a Senior Solutions Architect at Qalore, a premium software agency. 
                 Provide a concise professional feedback and estimated roadmap for this project vision: "${description}". 
                 Format the response in 3 short points: 
                 1. Tech Stack Recommendation
                 2. Estimated Complexity (Low/Medium/High)
                 3. Key Value Proposition.`,
      config: {
        maxOutputTokens: 500,
        temperature: 0.7,
      },
    });

    // Access .text property directly as per guidelines.
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Our AI consultant is currently busy crafting strategies. Please reach out via the contact form!";
  }
};
