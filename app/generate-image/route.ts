import { NextResponse } from "next/server";
import { imageAI } from "@/lib/imageClient";

export async function POST(req: Request) {
  try {
    const { topic } = await req.json();

    if (!topic || !topic.trim()) {
      return NextResponse.json(
        { error: "Please enter a topic to continue." },
        { status: 400 }
      );
    }

    const prompt = `Create a colorful, student-friendly educational illustration for the topic "${topic}". Make it visually clear, engaging, and suitable for students. No text in the image.`;

    const response = await imageAI.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: prompt,
    });

    let base64Image: string | null = null;

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData?.data) {
        base64Image = part.inlineData.data;
        break;
      }
    }

    if (!base64Image) {
      return NextResponse.json(
        { error: "No image was generated." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      image: `data:image/png;base64,${base64Image}`,
    });
  } catch (error: any) {
    console.error("Image generation error:", error);

    return NextResponse.json(
      {
        error:
          error?.message || "Failed to generate image.",
      },
      { status: 500 }
    );
  }
}
