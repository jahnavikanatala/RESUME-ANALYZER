import React, { useState } from "react";
import { Navbar } from "./components/Navbar.js";
import { Home } from "./pages/Home.js";
import { Analyse } from "./pages/Analyse.js";

export default function App() {
  const [analysisInputs, setAnalysisInputs] = useState<{ file: File; jobDescription: string } | null>(null);

  const handleStartAnalysis = (file: File, jobDescription: string) => {
    setAnalysisInputs({ file, jobDescription });
  };

  const handleReset = () => {
    setAnalysisInputs(null);
  };

  return (
    <div className="min-h-screen bg-brand-bg flex flex-col">
      {/* Dynamic Navbar */}
      <Navbar onReset={handleReset} showReset={!!analysisInputs} />

      {/* Main Container */}
      <main className="flex-1">
        {!analysisInputs ? (
          <Home onAnalyze={handleStartAnalysis} />
        ) : (
          <Analyse
            file={analysisInputs.file}
            jobDescription={analysisInputs.jobDescription}
            onBackToHome={handleReset}
          />
        )}
      </main>

      {/* Fine-print Footer */}
      <footer className="border-t border-brand-border bg-brand-card/30 py-6 text-center">
        <p className="font-mono text-[10px] tracking-wider text-brand-text-secondary uppercase">
          RESUME ANALYSER © 2026 • Powered by Gemini 2.5 Flash API
        </p>
      </footer>
    </div>
  );
}

