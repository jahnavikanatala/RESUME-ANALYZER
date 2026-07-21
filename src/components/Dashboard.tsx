import React, { useState } from "react";
import { 
  FileCheck2, 
  Sparkles, 
  ThumbsUp, 
  AlertCircle, 
  HelpCircle, 
  BarChart2, 
  BookOpen, 
  Terminal, 
  Layers, 
  GraduationCap, 
  BadgeCheck, 
  PlusSquare,
  Award,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from "recharts";
import { AnalysisResponse } from "../services/api.js";
import { ProgressCircle } from "./ProgressCircle.js";
import { ScoreCard } from "./ScoreCard.js";
import { SkillGap } from "./SkillGap.js";
import { Suggestions } from "./Suggestions.js";

interface DashboardProps {
  data: AnalysisResponse;
  onReset: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ data, onReset }) => {
  const [activeTab, setActiveTab] = useState<keyof typeof data.sectionAnalysis>("experience");

  const scoreData = [
    { name: "Match Alignment", score: data.overallMatch },
    { name: "ATS Scoring", score: data.atsScore },
    { name: "Resume Layout", score: data.resumeScore },
    { name: "Keyword Overlap", score: data.keywordMatchPercentage }
  ];

  // Map section key names to clean display titles and icons
  const sectionMeta = {
    summary: { title: "Summary & Objective", icon: FileCheck2 },
    experience: { title: "Work Experience", icon: Layers },
    projects: { title: "Projects & Impact", icon: Terminal },
    education: { title: "Education & Details", icon: GraduationCap },
    skills: { title: "Technical Skills", icon: BadgeCheck },
    certifications: { title: "Certifications", icon: Award },
  };

  const getHiringBadgeStyle = (rec: string) => {
    const r = rec.toLowerCase();
    if (r.includes("strong fit") || r.includes("excellent")) {
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    }
    if (r.includes("not recommended") || r.includes("poor")) {
      return "bg-red-50 text-red-700 border-red-200";
    }
    return "bg-amber-50 text-amber-700 border-amber-200";
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* 1. Header Hero section */}
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div>
          <span className="font-mono text-xs font-semibold tracking-wider text-brand-text-secondary uppercase">
            Analysis Complete
          </span>
          <h2 className="font-display text-2xl font-bold tracking-tight text-brand-black sm:text-3xl">
            Candidate Match Dashboard
          </h2>
          <p className="mt-1 text-sm text-brand-text-secondary leading-normal">
            Real-time parsing, evaluation, and suggestions powered by Google Gemini.
          </p>
        </div>

        <button
          onClick={onReset}
          className="rounded-xl border border-brand-black bg-brand-black px-6 py-2.5 text-xs font-semibold text-white transition-all hover:bg-brand-hover hover:scale-[1.01] shadow-xs cursor-pointer text-center"
        >
          Analyze New Resume
        </button>
      </div>

      {/* 2. Top-level Gauges & Metrics */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* Match Circle */}
        <div className="flex flex-col items-center justify-center rounded-2xl border border-brand-border bg-brand-card p-6 shadow-sm">
          <ProgressCircle 
            percentage={data.overallMatch} 
            subtitle="Overall Align" 
            title="Job Alignment Score"
          />
          <p className="mt-3 text-center text-xs text-brand-text-secondary leading-relaxed max-w-xs">
            Reflects overall semantic alignment of professional skills and achievements to job specs.
          </p>
        </div>

        {/* ATS Score */}
        <ScoreCard 
          title="ATS Optimization"
          value={`${data.atsScore}/100`}
          subtext="Indicates how well your resume is formatted, indexed, and evaluated by standard enterprise systems."
          icon={FileCheck2}
          badgeText={data.atsScore >= 85 ? "Excellent" : data.atsScore >= 70 ? "Good" : "Needs Work"}
          badgeType={data.atsScore >= 85 ? "success" : data.atsScore >= 70 ? "default" : "warning"}
        />

        {/* Resume Layout Rating */}
        <ScoreCard 
          title="Resume Score"
          value={`${data.resumeScore}/100`}
          subtext="Assesses grammar, clarity, formatting, objective structure, impact verbs, and missing records."
          icon={ThumbsUp}
          badgeText={data.resumeScore >= 80 ? "Premium" : "Standard"}
        />
      </div>

      {/* 3. Recharts Score Comparison Chart & Final Recommendation */}
      <div className="grid gap-6 lg:grid-cols-5">
        {/* Score Breakdown Chart */}
        <div className="rounded-2xl border border-brand-border bg-brand-card p-6 shadow-sm lg:col-span-3">
          <h3 className="mb-1 font-display text-base font-bold tracking-tight text-brand-black">
            Metrics Benchmark
          </h3>
          <p className="mb-6 text-xs text-brand-text-secondary leading-normal">
            Core scores breakdown representing individual audit metrics.
          </p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={scoreData}
                layout="vertical"
                margin={{ top: 10, right: 20, left: 10, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#EAEAEA" />
                <XAxis type="number" domain={[0, 100]} stroke="#666666" fontSize={11} />
                <YAxis dataKey="name" type="category" stroke="#666666" fontSize={11} width={100} />
                <Tooltip 
                  cursor={{ fill: "rgba(0, 0, 0, 0.02)" }}
                  contentStyle={{ 
                    backgroundColor: "#FFFFFF", 
                    borderColor: "#DADADA",
                    borderRadius: "12px",
                    fontSize: "12px"
                  }} 
                />
                <Bar dataKey="score" radius={[0, 8, 8, 0]} barSize={16}>
                  {scoreData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.score >= 80 ? "#000000" : entry.score >= 60 ? "#444444" : "#888888"} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Professional Recommendation */}
        <div className="flex flex-col rounded-2xl border border-brand-border bg-brand-card p-6 shadow-sm lg:col-span-2 justify-between">
          <div>
            <div className="flex items-center gap-2 border-b border-brand-border pb-3">
              <Sparkles className="h-4.5 w-4.5 text-brand-black shrink-0" />
              <h3 className="font-display text-base font-bold tracking-tight text-brand-black">
                Hiring Fit Verdict
              </h3>
            </div>

            <div className="mt-4">
              <span className={`inline-block rounded-lg border px-3 py-1 text-xs font-bold tracking-wide ${getHiringBadgeStyle(data.hiringRecommendation)}`}>
                {data.hiringRecommendation}
              </span>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <h4 className="text-xs font-semibold tracking-wider text-brand-text-secondary uppercase">
                  Highlights Checklist
                </h4>
                <div className="mt-2.5 space-y-2">
                  {data.strengths.slice(0, 3).map((st, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-brand-text-secondary">
                      <span className="mt-1 flex h-1.5 w-1.5 shrink-0 rounded-full bg-brand-black"></span>
                      <span>{st}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-brand-border pt-4">
            <h4 className="text-xs font-semibold tracking-wider text-brand-text-secondary uppercase">
              Core Weakness Alerts
            </h4>
            <div className="mt-2.5 space-y-2">
              {data.weakAreas.slice(0, 2).map((wk, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-brand-text-secondary">
                  <AlertCircle className="h-4 w-4 shrink-0 text-brand-black mt-0.5" />
                  <span>{wk}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4. Skills Gap Analysis */}
      <SkillGap 
        matchedSkills={data.matchedSkills} 
        missingSkills={data.missingSkills} 
        missingKeywords={data.missingKeywords}
      />

      {/* 5. Resume Section Critique Analysis */}
      <div className="rounded-2xl border border-brand-border bg-brand-card p-6 shadow-sm">
        <h3 className="font-display text-lg font-bold tracking-tight text-brand-black">
          Detailed Section Critique
        </h3>
        <p className="text-xs text-brand-text-secondary leading-normal">
          Click the sections below to read specific structural audits from Google Gemini.
        </p>

        {/* Section selectors */}
        <div className="mt-6 grid gap-2 sm:grid-cols-3 lg:grid-cols-6 border-b border-brand-border pb-2">
          {(Object.keys(sectionMeta) as Array<keyof typeof data.sectionAnalysis>).map((secKey) => {
            const meta = sectionMeta[secKey];
            const SecIcon = meta.icon;
            const isSelected = activeTab === secKey;
            return (
              <button
                key={secKey}
                onClick={() => setActiveTab(secKey)}
                className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? "bg-brand-black text-white"
                    : "bg-transparent text-brand-text-secondary hover:bg-brand-bg hover:text-brand-black"
                }`}
              >
                <SecIcon className="h-4 w-4 shrink-0" />
                <span>{meta.title.split(" ")[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Section Content */}
        <div className="mt-5 rounded-xl border border-brand-border/60 bg-brand-bg/25 p-5 text-sm leading-relaxed text-brand-text-secondary">
          <div className="flex items-center gap-2 mb-3">
            {React.createElement(sectionMeta[activeTab].icon, { className: "h-5 w-5 text-brand-black" })}
            <h4 className="font-display text-sm font-bold text-brand-black uppercase tracking-wider">
              {sectionMeta[activeTab].title} Critique
            </h4>
          </div>
          <p className="whitespace-pre-line text-brand-text-secondary">
            {data.sectionAnalysis[activeTab] || "This section was not thoroughly detailed in the uploaded resume. Ensure to add appropriate details for better alignment."}
          </p>
        </div>
      </div>

      {/* 6. Actionable Fixes & Priority Suggestions */}
      <Suggestions 
        suggestions={data.suggestions} 
        grammarIssues={data.grammarIssues} 
        recommendedImprovements={data.recommendedImprovements}
      />
    </div>
  );
};
