import React, { useState } from "react";
import { Check, AlertCircle, Search, Sparkles } from "lucide-react";

interface SkillGapProps {
  matchedSkills: string[];
  missingSkills: string[];
  missingKeywords: string[];
}

export const SkillGap: React.FC<SkillGapProps> = ({
  matchedSkills = [],
  missingSkills = [],
  missingKeywords = [],
}) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredMatched = matchedSkills.filter((s) =>
    s.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const filteredMissing = missingSkills.filter((s) =>
    s.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="rounded-2xl border border-brand-border bg-brand-card p-6 shadow-sm">
      <div className="flex flex-col justify-between gap-4 border-b border-brand-border pb-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-display text-lg font-bold tracking-tight text-brand-black">
            Skills Gap Analysis
          </h3>
          <p className="text-xs text-brand-text-secondary leading-normal">
            Side-by-side comparison of skills detected on your resume versus requirements.
          </p>
        </div>

        {/* Search filter */}
        <div className="relative max-w-xs">
          <Search className="absolute top-2.5 left-3 h-4 w-4 text-brand-text-secondary/60" />
          <input
            type="text"
            placeholder="Filter skills..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-xl border border-brand-border bg-brand-bg py-2 pr-4 pl-9 text-xs text-brand-black placeholder-brand-text-secondary/60 focus:border-brand-black focus:outline-none focus:ring-0"
          />
        </div>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {/* Matched Skills */}
        <div className="rounded-xl border border-brand-border/60 bg-brand-bg/30 p-4">
          <div className="mb-3 flex items-center justify-between">
            <h4 className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-brand-black uppercase">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500"></span>
              Matched Skills ({matchedSkills.length})
            </h4>
          </div>

          {filteredMatched.length === 0 ? (
            <p className="py-4 text-center font-mono text-[11px] text-brand-text-secondary">
              {searchTerm ? "No matching skills found for search term." : "No matching skills detected."}
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {filteredMatched.map((skill, idx) => (
                <span
                  key={idx}
                  className="flex items-center gap-1.5 rounded-lg border border-brand-border bg-brand-card px-2.5 py-1 text-xs text-brand-black shadow-2xs font-medium"
                >
                  <Check className="h-3 w-3 text-emerald-500 shrink-0" />
                  {skill}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Missing Skills */}
        <div className="rounded-xl border border-brand-border/60 bg-brand-bg/30 p-4">
          <div className="mb-3 flex items-center justify-between">
            <h4 className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-brand-black uppercase">
              <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-pulse"></span>
              Missing Skills ({missingSkills.length})
            </h4>
          </div>

          {filteredMissing.length === 0 ? (
            <p className="py-4 text-center font-mono text-[11px] text-brand-text-secondary">
              {searchTerm ? "No missing skills found for search term." : "Perfect! No missing skills."}
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {filteredMissing.map((skill, idx) => (
                <span
                  key={idx}
                  className="flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50/50 px-2.5 py-1 text-xs text-amber-900 shadow-2xs font-medium"
                >
                  <AlertCircle className="h-3 w-3 text-amber-500 shrink-0" />
                  {skill}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Missing Keywords Section */}
      {missingKeywords.length > 0 && (
        <div className="mt-6 border-t border-brand-border pt-4">
          <h4 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-text-secondary uppercase">
            <Sparkles className="h-4 w-4 text-brand-black shrink-0" />
            Recommended Keywords to Inject ({missingKeywords.length})
          </h4>
          <p className="mt-1 text-xs text-brand-text-secondary">
            Adding these terms naturally to your professional history improves searchability in enterprise ATS databases.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {missingKeywords.map((keyword, idx) => (
              <span
                key={idx}
                className="rounded-lg border border-brand-border bg-brand-bg px-2.5 py-1 font-mono text-[11px] text-brand-text-secondary"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
