"use client";
import { useState } from "react";

export default function AdGenerator() {
  const [prompt, setPrompt] = useState("");
  const [output, setOutput] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [includeImage, setIncludeImage] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError("Please enter a description of your product or offer");
      return;
    }

    setLoading(true);
    setError("");
    setOutput("✨ Generating your ad...");
    setImageUrl("");

    try {
      const response = await fetch("/api/generate-ad", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt, includeImage }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate ad");
      }

      setOutput(data.text);
      if (data.imageUrl) {
        setImageUrl(data.imageUrl);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An error occurred while generating the ad"
      );
      setOutput("");
      setImageUrl("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen p-8 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h1 className="text-4xl font-bold mb-2 text-gray-800">
            Ad Genie 🪄
          </h1>
          <p className="text-gray-600 mb-6">
            Describe your product or offer, and we'll generate a catchy advertisement for you!
          </p>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="prompt"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Product/Offer Description
              </label>
              <textarea
                id="prompt"
                placeholder="e.g., A new eco-friendly water bottle that keeps drinks cold for 24 hours..."
                value={prompt}
                onChange={(e) => {
                  setPrompt(e.target.value);
                  setError("");
                }}
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                disabled={loading}
              />
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="includeImage"
                checked={includeImage}
                onChange={(e) => setIncludeImage(e.target.checked)}
                disabled={loading}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label
                htmlFor="includeImage"
                className="text-sm font-medium text-gray-700 cursor-pointer"
              >
                Generate image with ad (requires OpenAI API key)
              </label>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            <button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
            >
              {loading ? "Generating..." : "Generate Ad ✨"}
            </button>

            {output && (
              <div className="mt-6 space-y-6">
                <div className="p-6 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
                  <h2 className="text-xl font-semibold mb-3 text-gray-800">
                    Your Generated Ad:
                  </h2>
                  <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                    {output}
                  </div>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(output);
                      alert("Ad copied to clipboard!");
                    }}
                    className="mt-4 text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition-colors"
                  >
                    Copy to Clipboard
                  </button>
                </div>

                {imageUrl && (
                  <div className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                    <h2 className="text-xl font-semibold mb-3 text-gray-800">
                      Generated Ad Image:
                    </h2>
                    <div className="flex flex-col items-center">
                      <img
                        src={imageUrl}
                        alt="Generated Ad"
                        className="max-w-full h-auto rounded-lg shadow-lg mb-4"
                        style={{ maxHeight: "600px" }}
                      />
                      <div className="flex gap-2">
                        <a
                          href={imageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded transition-colors"
                        >
                          Open Full Size
                        </a>
                        <button
                          onClick={async () => {
                            try {
                              const response = await fetch(imageUrl);
                              const blob = await response.blob();
                              const url = window.URL.createObjectURL(blob);
                              const a = document.createElement("a");
                              a.href = url;
                              a.download = "ad-image.png";
                              document.body.appendChild(a);
                              a.click();
                              window.URL.revokeObjectURL(url);
                              document.body.removeChild(a);
                            } catch (err) {
                              alert("Failed to download image");
                            }
                          }}
                          className="text-sm bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded transition-colors"
                        >
                          Download Image
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
