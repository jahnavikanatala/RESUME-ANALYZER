import React, { useState } from "react";
import { AlertTriangle, Info, ArrowUpCircle, CheckCircle, HelpCircle } from "lucide-react";
import { Suggestion } from "../services/api.js";

interface SuggestionsProps {
  suggestions: Suggestion[];
  grammarIssues: string[];
  recommendedImprovements: string[];
}

export const Suggestions: React.FC<SuggestionsProps> = ({
  suggestions = [],
  grammarIssues = [],
  recommendedImprovements = [],
}) => {
  const [filter, setFilter] = useState<"All" | "High" | "Medium" | "Low">("All");

  const filteredSuggestions = suggestions.filter(
    (s) => filter === "All" || s.priority.toLowerCase() === filter.toLowerCase()
  );

  const getPriorityStyles = (priority: string) => {
    switch (priority.toLowerCase()) {
      case "high":
        return "bg-red-50 text-red-700 border-red-200";
      case "medium":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "low":
        return "bg-zinc-100 text-zinc-700 border-zinc-200";
      default:
        return "bg-brand-bg text-brand-text-secondary border-brand-border";
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Prioritized Action Items */}
      <div className="rounded-2xl border border-brand-border bg-brand-card p-6 shadow-sm">
        <div className="flex flex-col gap-4 border-b border-brand-border pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-display text-lg font-bold tracking-tight text-brand-black">
              Actionable Fixes & Priority Suggestions
            </h3>
            <p className="text-xs text-brand-text-secondary leading-normal">
              Step-by-step optimizations categorized by impact.
            </p>
          </div>

          {/* Filter badges */}
          <div className="flex flex-wrap gap-1">
            {(["All", "High", "Medium", "Low"] as const).map((p) => (
              <button
                key={p}
                onClick={() => setFilter(p)}
                className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-all cursor-pointer ${
                  filter === p
                    ? "bg-brand-black text-white border-brand-black"
                    : "bg-brand-card text-brand-text-secondary border-brand-border hover:bg-brand-bg"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {filteredSuggestions.length === 0 ? (
          <p className="py-8 text-center font-mono text-[11px] text-brand-text-secondary">
            No suggestions found matching the selected priority level.
          </p>
        ) : (
          <div className="mt-6 divide-y divide-brand-border">
            {filteredSuggestions.map((item, idx) => (
              <div key={idx} className="py-4 first:pt-0 last:pb-0">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  {/* Issue description */}
                  <div className="space-y-1">
                    <span className={`inline-block rounded-md border px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wide ${getPriorityStyles(item.priority)}`}>
                      {item.priority} Impact
                    </span>
                    <h4 className="font-display text-sm font-bold tracking-tight text-brand-black">
                      {item.issue}
                    </h4>
                  </div>
                </div>

                {/* Recommendation */}
                <div className="mt-3 flex gap-2.5 rounded-xl border border-brand-border/60 bg-brand-bg/40 p-3 text-xs leading-relaxed text-brand-text-secondary">
                  <Info className="h-4.5 w-4.5 text-brand-black shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-brand-black">Recommendation: </span>
                    {item.recommendation}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 2. Grammar, Spelling & Formatting Checks */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Recommended Improvements Bullets */}
        <div className="rounded-2xl border border-brand-border bg-brand-card p-6 shadow-sm">
          <h3 className="font-display text-base font-bold tracking-tight text-brand-black">
            Formatting & Style Checklist
          </h3>
          <p className="text-xs text-brand-text-secondary">
            Key professional presentation guidelines for resume formats.
          </p>

          <div className="mt-4 space-y-3">
            {recommendedImprovements.length === 0 ? (
              <p className="font-mono text-[11px] text-brand-text-secondary">
                No style suggestions recommended. Your formatting is clean!
              </p>
            ) : (
              recommendedImprovements.map((imp, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs leading-relaxed text-brand-text-secondary">
                  <CheckCircle className="h-4 w-4 text-brand-black shrink-0 mt-0.5" />
                  <span>{imp}</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Spelling & Grammar Audits */}
        <div className="rounded-2xl border border-brand-border bg-brand-card p-6 shadow-sm">
          <h3 className="font-display text-base font-bold tracking-tight text-brand-black">
            Linguistic & Phrasing Check
          </h3>
          <p className="text-xs text-brand-text-secondary">
            Spelling, grammatical alignment, or awkward formatting details.
          </p>

          <div className="mt-4 space-y-3">
            {grammarIssues.length === 0 ? (
              <div className="flex items-start gap-2 rounded-xl border border-emerald-100 bg-emerald-50/50 p-3 text-xs text-emerald-800">
                <CheckCircle className="h-4.5 w-4.5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold">Excellent phrasing: </span>
                  No spelling errors, active-voice failures, or obvious grammatical issues were detected in this resume!
                </div>
              </div>
            ) : (
              grammarIssues.map((issue, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs leading-relaxed text-brand-text-secondary">
                  <AlertTriangle className="h-4 w-4 text-brand-black shrink-0 mt-0.5" />
                  <span>{issue}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
