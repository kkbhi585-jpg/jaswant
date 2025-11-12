
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const extractTextFromUrl = async (url: string): Promise<string> => {
  if (!url || !url.trim()) {
    throw new Error("URL cannot be empty.");
  }

  try {
    new URL(url);
  } catch (_) {
    throw new Error("Invalid URL format. Please include http:// or https://");
  }

  const prompt = `Please extract the main article or body text from the following URL: ${url}. 
  
  Instructions:
  1. Focus ONLY on the primary content.
  2. Exclude all HTML tags, scripts, CSS styles, and metadata.
  3. Exclude common website boilerplate such as headers, navigation menus, sidebars, footers, and advertisements.
  4. Return only the clean, readable text of the main content.
  5. If the URL is invalid, content cannot be fetched, or it's a non-text page (like a PDF or image), return a clear message stating that the content could not be extracted.`;
  
  const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
  });

  return response.text;
};
