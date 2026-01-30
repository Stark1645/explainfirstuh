
import React from 'react';

interface DepthIndicatorProps {
  text: string;
}

export const DepthIndicator: React.FC<DepthIndicatorProps> = ({ text }) => {
  const length = text.trim().length;
  
  let label = "Too Short";
  let color = "text-rose-400 bg-rose-50 dark:bg-rose-950/30";
  let width = "w-1/4";

  if (length > 250) {
    label = "Good Depth";
    color = "text-emerald-500 bg-emerald-50 dark:bg-emerald-950/30";
    width = "w-full";
  } else if (length > 80) {
    label = "Moderate Depth";
    color = "text-amber-500 bg-amber-50 dark:bg-amber-950/30";
    width = "w-2/3";
  }

  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <div className={`h-full transition-all duration-500 rounded-full ${color.replace('text', 'bg').replace('50', '400')} ${width}`} />
      </div>
      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${color}`}>
        {label}
      </span>
    </div>
  );
};
