import React, { useState } from "react";
import { Sparkles, ArrowRight, ShieldAlert, FileText, Cpu } from "lucide-react";
import { UploadResume } from "../components/UploadResume.js";
import { JobDescription } from "../components/JobDescription.js";

interface HomeProps {
  onAnalyze: (file: File, jobDescription: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onAnalyze }) => {
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (!file) {
      setValidationError("Please upload your resume (PDF, DOCX, or TXT).");
      return;
    }

    if (!jobDescription || jobDescription.trim() === "") {
      setValidationError("Please paste or write the job description to run comparison.");
      return;
    }

    onAnalyze(file, jobDescription);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-16">
      {/* Hero Section */}
      <div className="text-center mb-12 space-y-4">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-white px-3 py-1 font-mono text-[10px] text-brand-black tracking-wider uppercase shadow-2xs">
          <Sparkles className="h-3 w-3 text-brand-black shrink-0 animate-pulse" />
          Modern Resume Optimization
        </div>
        
        <h2 className="font-display text-4xl font-extrabold tracking-tight text-brand-black sm:text-5xl lg:text-6xl">
          Surgical ATS Audit & Resume Alignment
        </h2>
        <p className="mx-auto max-w-xl text-base text-brand-text-secondary leading-relaxed">
          Upload your resume and paste your target job description. Google Gemini 2.5 Flash will perform a deep semantic audit, skills gap, and ATS score comparison.
        </p>
      </div>

      {/* Main Form Card */}
      <form onSubmit={handleSubmit} className="rounded-3xl border border-brand-border bg-brand-card p-6 shadow-xs sm:p-10 space-y-8">
        
        {/* Step 1: Upload Resume */}
        <UploadResume onFileSelect={setFile} selectedFile={file} />

        {/* Step 2: Job Description */}
        <JobDescription value={jobDescription} onChange={setJobDescription} />

        {/* Error Alert Box */}
        {validationError && (
          <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-800 leading-normal">
            <ShieldAlert className="h-4.5 w-4.5 shrink-0 text-red-600" />
            <div>
              <span className="font-semibold">Review issues: </span>
              {validationError}
            </div>
          </div>
        )}

        {/* Action Button */}
        <div className="pt-4 border-t border-brand-border">
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-black py-4 text-sm font-bold tracking-tight text-white transition-all hover:bg-brand-hover hover:scale-[1.005] cursor-pointer"
          >
            Run ATS Resume Analysis
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </form>

      {/* Trust & Features Footer */}
      <div className="mt-12 grid gap-6 sm:grid-cols-3 border-t border-brand-border pt-10 text-center sm:text-left">
        <div>
          <h4 className="font-display text-xs font-bold tracking-wider text-brand-black uppercase">
            100% Secure In-Memory Setup
          </h4>
          <p className="mt-1.5 text-xs text-brand-text-secondary leading-relaxed">
            Your files are parsed and routed entirely in memory. No database is connected, and your professional details are never saved.
          </p>
        </div>
        <div>
          <h4 className="font-display text-xs font-bold tracking-wider text-brand-black uppercase">
            Semantic Overlap Engine
          </h4>
          <p className="mt-1.5 text-xs text-brand-text-secondary leading-relaxed">
            Gemini 2.5 Flash goes far beyond simple string matching to analyze concepts, technologies, and achievements.
          </p>
        </div>
        <div>
          <h4 className="font-display text-xs font-bold tracking-wider text-brand-black uppercase">
            ATS Compatibility Rating
          </h4>
          <p className="mt-1.5 text-xs text-brand-text-secondary leading-relaxed">
            Get actionable recommendations to adjust keywords, structure headers, and optimize for recruiter databases.
          </p>
        </div>
      </div>
    </div>
  );
};
