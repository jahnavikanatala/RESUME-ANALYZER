import React, { useState, useEffect } from "react";
import { Cpu, Loader2 } from "lucide-react";
import { motion } from "motion/react";

export const Loading: React.FC = () => {
  const [stepIndex, setStepIndex] = useState(0);

  const steps = [
    "Reading resume file...",
    "Extracting file layout & contents...",
    "Comparing skills against job requirements...",
    "Evaluating experience depth...",
    "Formulating ATS optimization tips...",
    "Generating recommendations from Gemini AI...",
    "Finalizing dashboard view..."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setStepIndex((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center p-8 text-center">
      <div className="relative mb-6">
        {/* Decorative ambient ring */}
        <div className="absolute -inset-4 rounded-full border border-dashed border-brand-border animate-spin [animation-duration:15s]"></div>
        
        {/* Core rotating loader */}
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-border bg-brand-card shadow-sm">
          <Loader2 className="h-8 w-8 animate-spin text-brand-black" />
        </div>
      </div>

      <motion.h3 
        key={stepIndex}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="font-display text-lg font-medium tracking-tight text-brand-black"
      >
        {steps[stepIndex]}
      </motion.h3>
      
      <p className="mt-2 text-xs text-brand-text-secondary max-w-xs font-mono">
        This takes about 10-15 seconds. Google Gemini 2.5 Flash is currently building your scores.
      </p>

      {/* Progress Line */}
      <div className="mt-6 h-1.5 w-48 overflow-hidden rounded-full bg-brand-border">
        <motion.div 
          initial={{ width: "5%" }}
          animate={{ width: `${((stepIndex + 1) / steps.length) * 100}%` }}
          transition={{ duration: 2.5, ease: "easeInOut" }}
          className="h-full bg-brand-black"
        ></motion.div>
      </div>
    </div>
  );
};
