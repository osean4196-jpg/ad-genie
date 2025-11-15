// This file is kept for backward compatibility but API calls should be made through /api/generate-ad
// Note: Gemini 1.5 Flash does not generate images - it only processes text and images as input
// Image generation is now available through the /api/generate-ad route using OpenAI DALL-E 3

import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

/**
 * @deprecated Use the API route /api/generate-ad instead for better security
 * This function is kept for server-side use only
 */
export async function generateAd(prompt: string) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("❌ Missing GEMINI_API_KEY in environment");
  }

  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const result = await model.generateContent([
    "Write a short, catchy advertisement for this product or offer:",
    `${prompt}`,
    "Include a slogan and a brief persuasive sentence. Format it nicely with clear sections.",
  ]);

  return result.response.text();
}

/**
 * @deprecated Use the API route /api/generate-ad with includeImage: true instead
 * Image generation is now handled through the API route using OpenAI DALL-E 3
 */
export async function generateAdImage(prompt: string) {
  throw new Error(
    "Image generation should be done through the /api/generate-ad route with includeImage: true. This function is deprecated."
  );
}
