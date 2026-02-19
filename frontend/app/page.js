"use client";

import { useState } from "react";

export default function Home() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [epsilon, setEpsilon] = useState(0.1);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const runAttack = async () => {
    if (!file) return alert("Please upload an image");

    setLoading(true);
    setResult(null);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch(
        `http://127.0.0.1:8000/attack?epsilon=${epsilon}`,
        {
          method: "POST",
          body: formData,
        },
      );

      const data = await res.json();
      setResult(data);
    } catch (error) {
      alert("Error running attack: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 md:p-8 lg:p-12">
      <div className="max-w-6xl mx-auto">
        {/* Header with animated gradient */}
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-block mb-4">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 blur-2xl opacity-50 animate-pulse"></div>
            <h1 className="relative text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-amber-500 bg-clip-text text-transparent mb-3 animate-gradient">
              FGSM Adversarial Attack
            </h1>
          </div>
          <p className="text-slate-300 text-lg md:text-xl">
            Fast Gradient Sign Method Demo
          </p>
          <p className="text-slate-400 text-sm mt-2">
            Upload an image to see how adversarial attacks can fool AI models
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Left Column - Controls */}
          <div className="space-y-6">
            {/* Upload Card */}
            <div className="bg-slate-800/70 backdrop-blur-xl border border-slate-700/50 p-6 rounded-2xl shadow-2xl shadow-purple-500/10 hover:shadow-purple-500/20 transition-all duration-300">
              <label className="block text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-purple-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                Upload Image
              </label>

              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                <div className="flex flex-col items-center justify-center gap-4 p-8 border-2 border-dashed border-slate-600 rounded-xl hover:border-purple-500/50 hover:bg-purple-500/5 transition-all duration-300 min-h-[200px]">
                  {preview ? (
                    <>
                      <img
                        src={preview}
                        alt="Preview"
                        className="max-w-full max-h-48 rounded-lg shadow-lg border-2 border-purple-500/30"
                      />
                      <span className="text-slate-400 text-sm">
                        {file?.name}
                      </span>
                    </>
                  ) : (
                    <>
                      <svg
                        className="w-16 h-16 text-slate-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                        />
                      </svg>
                      <span className="text-slate-400 text-center">
                        Click to upload image
                        <br />
                        <span className="text-xs text-slate-500">
                          PNG, JPG, or GIF
                        </span>
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Epsilon Control Card */}
            <div className="bg-slate-800/70 backdrop-blur-xl border border-slate-700/50 p-6 rounded-2xl shadow-2xl shadow-purple-500/10">
              <div className="flex justify-between items-center mb-4">
                <label className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-purple-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                    />
                  </svg>
                  Attack Strength (ε)
                </label>
                <div className="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-purple-300 rounded-full text-sm font-mono font-bold">
                  {parseFloat(epsilon).toFixed(2)}
                </div>
              </div>

              <input
                type="range"
                min="0"
                max="0.5"
                step="0.01"
                value={epsilon}
                onChange={(e) => setEpsilon(e.target.value)}
                className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500 mb-3"
                style={{
                  background: `linear-gradient(to right, #a855f7 0%, #a855f7 ${(epsilon / 0.5) * 100}%, #334155 ${(epsilon / 0.5) * 100}%, #334155 100%)`,
                }}
              />

              <div className="flex justify-between text-xs text-slate-500 mb-4">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  Subtle (0.0)
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-red-500"></span>
                  Aggressive (0.5)
                </span>
              </div>

              {/* Visual indicator */}
              <div className="mt-4 p-3 bg-slate-900/50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 transition-all duration-300"
                      style={{ width: `${(epsilon / 0.5) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <p className="text-xs text-slate-400 text-center">
                  {epsilon < 0.1
                    ? "Low intensity"
                    : epsilon < 0.3
                      ? "Medium intensity"
                      : "High intensity"}
                </p>
              </div>
            </div>

            {/* Run Button */}
            <button
              onClick={runAttack}
              disabled={loading || !file}
              className="w-full py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-amber-600 hover:from-purple-500 hover:via-pink-500 hover:to-amber-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-xl shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 flex items-center justify-center gap-3 text-lg transform hover:scale-[1.02] active:scale-[0.98]"
            >
              {loading ? (
                <>
                  <svg className="w-6 h-6 animate-spin" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  <span>Running Attack...</span>
                </>
              ) : (
                <>
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                  <span>Launch FGSM Attack</span>
                </>
              )}
            </button>
          </div>

          {/* Right Column - Results Preview */}
          <div className="space-y-6">
            {result ? (
              <>
                {/* Attack Status Card */}
                <div className="bg-slate-800/70 backdrop-blur-xl border border-slate-700/50 p-6 rounded-2xl shadow-2xl animate-fade-in">
                  <div className="flex justify-center mb-4">
                    <div
                      className={`px-6 py-3 rounded-full text-sm font-bold flex items-center gap-2 ${
                        result.attack_success
                          ? "bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-400 border-2 border-green-500/30 animate-pulse"
                          : "bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-400 border-2 border-amber-500/30"
                      }`}
                    >
                      {result.attack_success ? (
                        <>
                          <svg
                            className="w-5 h-5"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                              clipRule="evenodd"
                            />
                          </svg>
                          Attack Successful!
                        </>
                      ) : (
                        <>
                          <svg
                            className="w-5 h-5"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                              clipRule="evenodd"
                            />
                          </svg>
                          Attack Failed
                        </>
                      )}
                    </div>
                  </div>

                  {/* Predictions Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-gradient-to-br from-slate-700/50 to-slate-800/50 p-5 rounded-xl text-center border border-slate-600 hover:border-blue-400/50 transition-all">
                      <p className="text-slate-400 text-xs mb-2 uppercase tracking-wide">
                        Original
                      </p>
                      <div className="text-5xl font-bold text-white font-mono mb-1">
                        {result.clean_prediction}
                      </div>
                      <div className="w-full h-1 bg-slate-600 rounded-full mt-2">
                        <div
                          className="h-full bg-blue-500 rounded-full"
                          style={{ width: "100%" }}
                        ></div>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-amber-500/20 p-5 rounded-xl text-center border-2 border-purple-500/30 hover:border-purple-400/50 transition-all animate-pulse">
                      <p className="text-purple-300 text-xs mb-2 uppercase tracking-wide">
                        Adversarial
                      </p>
                      <div className="text-5xl font-bold text-purple-300 font-mono mb-1">
                        {result.adversarial_prediction}
                      </div>
                      <div className="w-full h-1 bg-slate-600 rounded-full mt-2">
                        <div
                          className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                          style={{ width: "100%" }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Image Comparison */}
                <div className="bg-slate-800/70 backdrop-blur-xl border border-slate-700/50 p-6 rounded-2xl shadow-2xl">
                  <h3 className="text-lg font-semibold text-slate-300 mb-4 text-center flex items-center justify-center gap-2">
                    <svg
                      className="w-5 h-5 text-purple-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                      />
                    </svg>
                    Before & After Comparison
                  </h3>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <p className="text-xs text-slate-400 text-center">
                        Original Image
                      </p>
                      <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-600">
                        {preview && (
                          <img
                            src={preview}
                            alt="Original"
                            className="w-full rounded-lg border-2 border-blue-500/30 shadow-lg"
                          />
                        )}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs text-purple-300 text-center">
                        Adversarial Image
                      </p>
                      <div className="bg-slate-900/50 p-3 rounded-lg border-2 border-purple-500/30 shadow-lg">
                        <img
                          src={`data:image/png;base64,${result.adversarial_image}`}
                          alt="Adversarial"
                          className="w-full rounded-lg"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Difference indicator */}
                  {result.attack_success && (
                    <div className="mt-4 p-3 bg-gradient-to-r from-red-500/10 to-purple-500/10 border border-red-500/20 rounded-lg">
                      <div className="flex items-center justify-center gap-2 text-sm">
                        <svg
                          className="w-4 h-4 text-red-400"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-slate-300">
                          Model prediction changed from{" "}
                          <span className="font-bold text-blue-400">
                            {result.clean_prediction}
                          </span>{" "}
                          to{" "}
                          <span className="font-bold text-purple-400">
                            {result.adversarial_prediction}
                          </span>
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="bg-slate-800/30 backdrop-blur-xl border border-slate-700/30 p-12 rounded-2xl text-center">
                <svg
                  className="w-24 h-24 mx-auto text-slate-600 mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
                <p className="text-slate-500 text-lg">
                  Results will appear here
                </p>
                <p className="text-slate-600 text-sm mt-2">
                  Upload an image and run the attack to see results
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
