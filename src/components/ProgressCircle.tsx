import React from "react";
import { motion } from "motion/react";

interface ProgressCircleProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  title?: string;
  subtitle?: string;
}

export const ProgressCircle: React.FC<ProgressCircleProps> = ({
  percentage,
  size = 140,
  strokeWidth = 12,
  title,
  subtitle,
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  // Let's define color based on percentage to keep it elegant but informative
  // Black and white theme with slightly dark/soft stroke accents for high scores
  const getStrokeColor = (val: number) => {
    if (val >= 80) return "#000000"; // Excellent match
    if (val >= 60) return "#444444"; // Moderate match
    return "#888888"; // Gaps found
  };

  const strokeColor = getStrokeColor(percentage);

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="h-full w-full -rotate-90" viewBox={`0 0 ${size} ${size}`}>
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="#EAEAEA"
            strokeWidth={strokeWidth}
          />
          {/* Active progress circle */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            strokeLinecap="round"
          />
        </svg>

        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-display text-3xl font-bold tracking-tight text-brand-black">
            {percentage}%
          </span>
          {subtitle && (
            <span className="mt-0.5 font-mono text-[9px] uppercase tracking-wider text-brand-text-secondary">
              {subtitle}
            </span>
          )}
        </div>
      </div>

      {title && (
        <h4 className="mt-3 font-display text-sm font-semibold tracking-tight text-brand-black">
          {title}
        </h4>
      )}
    </div>
  );
};
