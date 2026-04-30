/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI, Type } from "@google/genai";
import { RoutineItem } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function suggestRoutine(goal: string, preference: string): Promise<RoutineItem[]> {
  const prompt = `Create a daily routine for someone with the following goal: "${goal}" and preference: "${preference}". 
  The routine should cover a full day from morning to evening.
  Return the response as a JSON array of objects with the following structure:
  {
    "id": string (unique slug),
    "title": string,
    "time": string (HH:mm format),
    "duration": number (minutes),
    "category": "work" | "health" | "personal" | "rest"
  }`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            title: { type: Type.STRING },
            time: { type: Type.STRING },
            duration: { type: Type.NUMBER },
            category: { 
              type: Type.STRING,
              enum: ['work', 'health', 'personal', 'rest']
            }
          },
          required: ["id", "title", "time", "duration", "category"]
        }
      }
    }
  });

  try {
    const data = JSON.parse(response.text || "[]");
    return data.map((item: any) => ({ ...item, completed: false }));
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    return [];
  }
}
