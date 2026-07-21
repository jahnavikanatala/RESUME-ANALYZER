import React, { useEffect, useState } from "react";
import { AlertOctagon, RefreshCcw, Home as HomeIcon, AlertCircle } from "lucide-react";
import { apiService, AnalysisResponse } from "../services/api.js";
import { Loading } from "../components/Loading.js";
import { Dashboard } from "../components/Dashboard.js";

interface AnalyseProps {
  file: File;
  jobDescription: string;
  onBackToHome: () => void;
}

export const Analyse: React.FC<AnalyseProps> = ({ file, jobDescription, onBackToHome }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [errorDetails, setErrorDetails] = useState<string | null>(null);
  const [analysisData, setAnalysisData] = useState<AnalysisResponse | null>(null);

  const performAnalysis = async () => {
    setLoading(true);
    setError(null);
    setErrorDetails(null);

    try {
      const response = await apiService.analyzeResume(file, jobDescription);
      setAnalysisData(response);
    } catch (err: any) {
      console.error("Analysis process failed:", err);
      
      // Extract detailed messages from server response if available
      const errMsg = err.response?.data?.error || "Unable to complete analysis. Please try again.";
      const errDetail = err.response?.data?.details || err.message || "";
      
      setError(errMsg);
      setErrorDetails(errDetail);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    performAnalysis();
  }, [file, jobDescription]);

  // Loading State
  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <Loading />
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <div className="rounded-3xl border border-brand-border bg-brand-card p-8 shadow-sm text-center space-y-6">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-red-200 bg-red-50 text-red-600">
            <AlertOctagon className="h-7 w-7" />
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-xl font-bold tracking-tight text-brand-black">
              Analysis Failed
            </h3>
            <p className="text-sm text-brand-text-secondary leading-normal">
              {error}
            </p>
            {errorDetails && (
              <p className="mt-3 block rounded-lg bg-brand-bg p-3 font-mono text-[11px] text-brand-text-secondary leading-relaxed text-left border border-brand-border/60">
                <AlertCircle className="inline h-3.5 w-3.5 text-brand-black mr-1" />
                <span className="font-semibold">Developer Log:</span> {errorDetails}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center pt-4 border-t border-brand-border">
            <button
              onClick={performAnalysis}
              className="flex items-center justify-center gap-2 rounded-xl bg-brand-black px-5 py-3 text-xs font-semibold text-white transition-all hover:bg-brand-hover cursor-pointer"
            >
              <RefreshCcw className="h-3.5 w-3.5" />
              Retry Analysis
            </button>
            <button
              onClick={onBackToHome}
              className="flex items-center justify-center gap-2 rounded-xl border border-brand-border bg-white px-5 py-3 text-xs font-semibold text-brand-black transition-all hover:bg-brand-bg cursor-pointer"
            >
              <HomeIcon className="h-3.5 w-3.5" />
              Adjust Inputs
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Success State
  if (analysisData) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
        <Dashboard data={analysisData} onReset={onBackToHome} />
      </div>
    );
  }

  return null;
};
