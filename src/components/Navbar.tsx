import React from "react";
import { FileText, Cpu, RefreshCw } from "lucide-react";

interface NavbarProps {
  onReset?: () => void;
  showReset?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onReset, showReset = false }) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-brand-border bg-brand-card/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-border bg-brand-black text-white">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-display text-lg font-bold tracking-tight text-brand-black">
              RESUME ANALYSER
            </h1>
            <p className="text-[10px] font-mono tracking-widest text-brand-text-secondary uppercase">
              AI-Powered Evaluation
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-1.5 rounded-full border border-brand-border px-3 py-1 font-mono text-[10px] text-brand-text-secondary sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            GEMINI 2.5 FLASH ACTIVE
          </div>
          
          {showReset && onReset && (
            <button
              onClick={onReset}
              className="flex items-center gap-2 rounded-xl border border-brand-border bg-brand-card px-4 py-2 text-xs font-medium tracking-tight text-brand-black transition-all hover:bg-brand-bg hover:border-brand-text cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Analyze Another
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
