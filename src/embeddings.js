import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

export async function gerarEmbedding(texto) {
  const response = await ai.models.embedContent({
    model: "gemini-embedding-001",

    contents: texto,

    config: {
      outputDimensionality: 768
    }
  });

  return response.embeddings[0].values;
}