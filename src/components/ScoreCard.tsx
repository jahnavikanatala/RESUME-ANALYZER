import React from "react";
import { LucideIcon } from "lucide-react";

interface ScoreCardProps {
  title: string;
  value: string | number;
  subtext: string;
  icon: LucideIcon;
  badgeText?: string;
  badgeType?: "success" | "warning" | "default";
}

export const ScoreCard: React.FC<ScoreCardProps> = ({
  title,
  value,
  subtext,
  icon: Icon,
  badgeText,
  badgeType = "default",
}) => {
  const getBadgeClasses = () => {
    switch (badgeType) {
      case "success":
        return "bg-emerald-50 text-emerald-700 border-emerald-100";
      case "warning":
        return "bg-amber-50 text-amber-700 border-amber-100";
      default:
        return "bg-brand-bg text-brand-text-secondary border-brand-border";
    }
  };

  return (
    <div className="rounded-2xl border border-brand-border bg-brand-card p-6 shadow-sm transition-all hover:shadow-md">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs font-semibold tracking-wider text-brand-text-secondary uppercase">
          {title}
        </span>
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-brand-border bg-brand-bg text-brand-black">
          <Icon className="h-4.5 w-4.5" />
        </div>
      </div>

      <div className="mt-4 flex items-baseline gap-2">
        <span className="font-display text-4xl font-extrabold tracking-tight text-brand-black">
          {value}
        </span>
        {badgeText && (
          <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wide ${getBadgeClasses()}`}>
            {badgeText}
          </span>
        )}
      </div>

      <p className="mt-2 text-xs text-brand-text-secondary leading-relaxed">
        {subtext}
      </p>
    </div>
  );
};
