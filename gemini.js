import {GoogleGenAI} from '@google/genai';

const API_KEY = "Your_API_KEY";

const ai = new GoogleGenAI({apiKey: API_KEY});


async function runGemini(prompt) {
  const response = await ai.models.generateContentStream({
    model: 'gemini-2.0-flash-001',
    contents: (prompt),
  });

  return response;
  
}
export default runGemini;

