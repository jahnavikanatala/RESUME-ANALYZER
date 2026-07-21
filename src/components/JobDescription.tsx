import React from "react";
import { FileCode, ShieldAlert, Sparkles } from "lucide-react";

interface JobDescriptionProps {
  value: string;
  onChange: (val: string) => void;
}

export const JobDescription: React.FC<JobDescriptionProps> = ({ value, onChange }) => {
  const charCount = value.length;

  const samples = [
    {
      title: "React Developer",
      text: `We are looking for a Senior React Developer to build high-performance web applications.
Required Skills:
- 5+ years of software engineering experience, focusing on modern React (hooks, context, suspense).
- Strong proficiency in TypeScript, JavaScript (ES6+), HTML5, and CSS3.
- Hands-on experience with Tailwind CSS, Framer Motion (or motion), and responsive design.
- Experience integrating RESTful APIs and optimizing state management (Redux, Zustand, or React Query).
- Understanding of web vitals, bundle optimization, and high-quality unit/integration testing.`
    },
    {
      title: "Node.js Engineer",
      text: `We are seeking a Backend Software Engineer specialized in Node.js and Express to scale our core APIs.
Requirements:
- 3+ years of experience developing robust backend services using Node.js and Express.
- Expert knowledge of TypeScript and ES Modules.
- Experience with middleware, authentication flows, and file uploads (Multer).
- Deep integration skills with third-party LLM APIs (Google Gemini, OpenAI).
- Excellent database query optimization, security best practices (CORS, Helmet), and MVC architecture design.`
    }
  ];

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between">
        <label className="text-xs font-semibold tracking-wider text-brand-text-secondary uppercase">
          2. Job Description
        </label>
        
        {/* Sample Selectors */}
        <div className="flex gap-2">
          {samples.map((sample, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onChange(sample.text)}
              className="flex items-center gap-1 rounded-lg border border-brand-border bg-brand-card px-2 py-1 text-[10px] font-medium text-brand-text-secondary transition-all hover:bg-brand-bg hover:border-brand-text cursor-pointer"
            >
              <Sparkles className="h-2.5 w-2.5" />
              Use {sample.title} Sample
            </button>
          ))}
        </div>
      </div>

      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste the target job description here. Be as detailed as possible to get a highly accurate skills gap match and ATS optimization guide."
          className="min-h-48 w-full rounded-2xl border border-brand-border bg-brand-card p-4 text-sm leading-relaxed text-brand-black placeholder-brand-text-secondary/60 shadow-sm focus:border-brand-black focus:outline-none focus:ring-0"
        />
        
        {/* Stats footer */}
        <div className="absolute right-3 bottom-3 rounded bg-brand-bg px-2 py-0.5 font-mono text-[10px] text-brand-text-secondary border border-brand-border/60">
          {charCount} chars
        </div>
      </div>
    </div>
  );
};
