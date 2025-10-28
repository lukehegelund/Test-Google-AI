
import { GoogleGenAI, Modality } from "@google/genai";
import type { ImageData } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const model = 'gemini-2.5-flash-image';

const extractImageData = (response: any): ImageData => {
  const parts = response?.candidates?.[0]?.content?.parts;
  if (!parts) {
    throw new Error('Invalid response structure from Gemini API.');
  }
  for (const part of parts) {
    if (part.inlineData) {
      return {
        base64: part.inlineData.data,
        mimeType: part.inlineData.mimeType,
      };
    }
  }
  throw new Error('No image data found in the Gemini API response.');
};


export const generateInitialImage = async (numberPrompt: string): Promise<ImageData> => {
  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            text: `Create a vibrant and visually interesting abstract painting inspired by the number ${numberPrompt}.`,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });
    return extractImageData(response);
  } catch (error) {
    console.error("Error generating initial image:", error);
    throw new Error("Failed to generate the initial image. Please check the console for more details.");
  }
};


export const editImage = async (editPrompt: string, originalImage: ImageData): Promise<ImageData> => {
  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              data: originalImage.base64,
              mimeType: originalImage.mimeType,
            },
          },
          {
            text: editPrompt,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });
    return extractImageData(response);
  } catch (error) {
    console.error("Error editing image:", error);
    throw new Error("Failed to edit the image. Please check the console for more details.");
  }
};
