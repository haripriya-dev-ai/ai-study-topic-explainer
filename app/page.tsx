"use client";

import { useState } from "react";

export default function Home() {
  const [topic, setTopic] = useState("");
  const [result, setResult] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [error, setError] = useState("");
  const [loadingText, setLoadingText] = useState(false);
  const [loadingImage, setLoadingImage] = useState(false);
  const [copied, setCopied] = useState(false);

  const explainTopic = async () => {
    setError("");
    setResult("");
    setCopied(false);

    if (!topic.trim()) {
      setError("Please enter a topic to continue.");
      return;
    }

    try {
      setLoadingText(true);

      const res = await fetch("/api/explain", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ topic }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }

      setResult(data.explanation);
    } catch {
      setError("Failed to connect to the server.");
    } finally {
      setLoadingText(false);
    }
  };

  const generateImage = async () => {
    setError("");
    setImageUrl("");

    if (!topic.trim()) {
      setError("Please enter a topic to continue.");
      return;
    }

    try {
      setLoadingImage(true);

      const res = await fetch("/api/generate-image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ topic }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Image generation failed.");
        return;
      }

      setImageUrl(data.image);
    } catch {
      setError("Failed to connect to the server.");
    } finally {
      setLoadingImage(false);
    }
  };

  const copyExplanation = async () => {
    if (!result) return;

    await navigator.clipboard.writeText(result);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const exampleTopics = [
    "Photosynthesis",
    "Newton's Laws",
    "Binary Search",
    "World War II",
    "Automation",
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-4xl rounded-3xl bg-white/20 backdrop-blur-lg shadow-2xl border border-white/30 p-6 md:p-10">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg">
            📘 AI Study Topic Explainer
          </h1>
          <p className="text-white/90 mt-3 text-lg">
            Learn any topic in a simple and fun way.
          </p>
        </div>

        <div className="space-y-4">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full rounded-2xl border border-white/40 bg-white/80 px-5 py-4 text-gray-800 text-lg outline-none focus:ring-4 focus:ring-yellow-300"
          />

          <div className="flex flex-wrap gap-3">
            <button
              onClick={explainTopic}
              className="rounded-2xl bg-yellow-400 text-gray-900 px-6 py-3 font-bold shadow-md hover:bg-yellow-300 transition"
            >
              Explain Topic
            </button>

            <button
              onClick={generateImage}
              className="rounded-2xl bg-pink-500 text-white px-6 py-3 font-bold shadow-md hover:bg-pink-400 transition"
            >
              Generate Image
            </button>

            <button
              onClick={() => {
                setTopic("");
                setResult("");
                setImageUrl("");
                setError("");
                setCopied(false);
              }}
              className="rounded-2xl bg-white text-purple-700 px-6 py-3 font-bold shadow-md hover:bg-gray-100 transition"
            >
              Clear
            </button>
          </div>

          <div>
            <p className="text-white font-medium mb-3">Try example topics:</p>
            <div className="flex flex-wrap gap-2">
              {exampleTopics.map((item) => (
                <button
                  key={item}
                  onClick={() => setTopic(item)}
                  className="rounded-full bg-white/80 text-purple-700 px-4 py-2 text-sm font-semibold shadow hover:bg-white transition"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        {loadingText && (
          <div className="mt-6 rounded-2xl bg-blue-100 text-blue-800 px-4 py-4 font-medium shadow">
            Generating explanation...
          </div>
        )}

        {loadingImage && (
          <div className="mt-6 rounded-2xl bg-pink-100 text-pink-800 px-4 py-4 font-medium shadow">
            Generating image...
          </div>
        )}

        {error && (
          <div className="mt-6 rounded-2xl bg-red-100 text-red-700 px-4 py-4 font-medium shadow">
            {error}
          </div>
        )}

        {result && (
          <div className="mt-8 rounded-3xl bg-white shadow-2xl p-6 border border-purple-200">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h2 className="text-2xl font-bold text-purple-700">
                Explanation
              </h2>

              <button
                onClick={copyExplanation}
                className="rounded-xl bg-green-500 text-white px-4 py-2 text-sm font-semibold hover:bg-green-600 transition"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>

            <p className="text-sm text-gray-500 mb-3">
              Topic: <span className="font-semibold text-gray-800">{topic}</span>
            </p>

            <p className="text-gray-800 leading-8 whitespace-pre-line text-lg">
              {result}
            </p>
          </div>
        )}

        {imageUrl && (
          <div className="mt-8 rounded-3xl bg-white shadow-2xl p-6 border border-pink-200">
            <h2 className="text-2xl font-bold text-pink-600 mb-4">
              Generated Image
            </h2>
            <img
              src={imageUrl}
              alt={`Generated illustration for ${topic}`}
              className="w-full rounded-2xl shadow-lg"
            />
          </div>
        )}

        <p className="mt-8 text-center text-white/90 text-sm">
          Built for students using Next.js, Gemini AI, and Tailwind CSS
        </p>
      </div>
    </main>
  );
}
