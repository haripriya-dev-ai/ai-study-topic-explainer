import { NextResponse } from "next/server";
import { model } from "@/lib/aiClient";

export async function POST(req: Request) {
  try {
    const { topic } = await req.json();

    if (!topic || !topic.trim()) {
      return NextResponse.json(
        { error: "Please enter a topic" },
        { status: 400 }
      );
    }

    const result = await model.generateContent(
      `Explain "${topic}" in simple terms for a student. Keep it clear and short.`
    );

    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ explanation: text });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "AI generation failed" },
      { status: 500 }
    );
  }
}
