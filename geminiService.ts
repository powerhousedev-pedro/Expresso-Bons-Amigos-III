
import { GoogleGenAI, Type } from "@google/genai";
import { BrandAnalysis } from "./types";

export const analyzeBrand = async (logoBase64: string, description: string): Promise<BrandAnalysis> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Analise a logo anexada (âncora, golfinhos, ondas) e a seguinte descrição da marca: "${description}".
    
    O objetivo é criar uma identidade visual coerente que equilibre "Velocidade" e "Estabilidade".
    Forneça uma análise estratégica da marca em formato JSON, incluindo:
    1. Um resumo da essência visual.
    2. Uma paleta de cores recomendada (3 cores) com justificativa baseada nos valores (segurança, mar, velocidade).
    3. Uma justificativa para a escolha de tipografia que combine o peso da âncora com a fluidez dos golfinhos.
  `;

  const imagePart = {
    inlineData: {
      mimeType: "image/png",
      data: logoBase64.split(',')[1] || logoBase64
    }
  };

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: { parts: [imagePart, { text: prompt }] },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          colorPalette: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                hex: { type: Type.STRING },
                reason: { type: Type.STRING }
              },
              required: ["name", "hex", "reason"]
            }
          },
          justification: { type: Type.STRING }
        },
        required: ["summary", "colorPalette", "justification"]
      }
    }
  });

  return JSON.parse(response.text.trim());
};
