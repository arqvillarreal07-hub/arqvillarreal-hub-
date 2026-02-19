
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getProjectInsights(projectName: string, completion: number, spent: number, budget: number) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analiza este proyecto de construcción: 
      Nombre: ${projectName}
      Progreso: ${completion}%
      Gastado: $${spent}
      Presupuesto: $${budget}
      Proporciona un resumen ejecutivo muy breve (máximo 2 oraciones) sobre la salud financiera y operativa del proyecto.`,
      config: {
        systemInstruction: "Eres un consultor senior de gestión de proyectos de arquitectura de lujo.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error al obtener insights del proyecto.";
  }
}
