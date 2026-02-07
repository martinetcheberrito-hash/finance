
import { GoogleGenAI, Type } from "@google/genai";
import { Income } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function analyzeFinances(incomes: Income[]) {
  const incomesSummary = incomes.map(i => `${i.client}: $${i.amount} (${i.category}, ${i.isRecurring ? 'Recurrente' : 'Puntual'})`).join('\n');
  
  const prompt = `Analiza mis ingresos actuales y proporciona insights estratégicos:
  
${incomesSummary}

Considera:
1. Concentración de clientes.
2. Salud de los ingresos recurrentes vs puntuales.
3. Sugerencias para escalar.
4. Categorías que están rindiendo mejor.

Responde en formato JSON con la siguiente estructura:
{
  "summary": "Breve resumen",
  "insights": ["Insight 1", "Insight 2", ...],
  "recommendations": ["Rec 1", "Rec 2", ...],
  "score": 85 (un número del 0 al 100 indicando salud financiera)
}`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            insights: { type: Type.ARRAY, items: { type: Type.STRING } },
            recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
            score: { type: Type.NUMBER }
          },
          required: ["summary", "insights", "recommendations", "score"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error analyzing finances:", error);
    return null;
  }
}
