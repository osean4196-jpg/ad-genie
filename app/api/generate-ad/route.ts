import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import OpenAI from "openai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

export async function POST(request: NextRequest) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "Missing GEMINI_API_KEY in environment" },
        { status: 500 }
      );
    }

    const { prompt, includeImage } = await request.json();

    if (!prompt || typeof prompt !== "string" || prompt.trim().length === 0) {
      return NextResponse.json(
        { error: "Prompt is required and must be a non-empty string" },
        { status: 400 }
      );
    }

    // Generate ad text and image in parallel for better performance
    const [textResult, imageResult] = await Promise.allSettled([
      // Generate ad text
      (async () => {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent([
          "Write a short, catchy advertisement for this product or offer:",
          prompt,
          "Include a slogan and a brief persuasive sentence. Format it nicely with clear sections.",
        ]);
        return result.response.text();
      })(),
      // Generate image if requested and OpenAI is available
      includeImage && openai
        ? (async () => {
            const imagePrompt = `Professional marketing advertisement image for: ${prompt}. High quality, eye-catching, modern design, suitable for social media and print advertising. Clean background, professional lighting, commercial photography style.`;
            const response = await openai.images.generate({
              model: "dall-e-3",
              prompt: imagePrompt,
              n: 1,
              size: "1024x1024",
              quality: "standard",
            });
            return response.data[0]?.url || null;
          })()
        : Promise.resolve(null),
    ]);

    // Extract results
    const text =
      textResult.status === "fulfilled"
        ? textResult.value
        : "Failed to generate ad text";

    const imageUrl =
      imageResult.status === "fulfilled" ? imageResult.value : null;

    // If text generation failed, return error
    if (textResult.status === "rejected") {
      throw textResult.reason;
    }

    return NextResponse.json({ text, imageUrl });
  } catch (error) {
    console.error("Error generating ad:", error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Failed to generate ad",
      },
      { status: 500 }
    );
  }
}

