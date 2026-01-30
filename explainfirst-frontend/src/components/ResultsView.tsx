
import React from 'react';
import { EvaluationResult, Verdict } from '../types';

interface ResultsViewProps {
  result: EvaluationResult;
  confidence: number;
  onRestart: () => void;
}

export const ResultsView: React.FC<ResultsViewProps> = ({ result, confidence, onRestart }) => {
  const getVerdictStyle = (verdict: Verdict) => {
    switch (verdict) {
      case Verdict.TEACH_READY:
        return { color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-950/30', border: 'border-emerald-100 dark:border-emerald-900/50', icon: '🏆' };
      case Verdict.PARTIALLY_UNDERSTOOD:
        return { color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-950/30', border: 'border-amber-100 dark:border-amber-900/50', icon: '💡' };
      case Verdict.MEMORIZED_ONLY:
        return { color: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-50 dark:bg-rose-950/30', border: 'border-rose-100 dark:border-rose-900/50', icon: '📚' };
    }
  };

  const style = getVerdictStyle(result.verdict);
  const confidenceScore = confidence * 20; // Scale 1-5 to 0-100
  const realityGap = result.score - confidenceScore;
  
  let gapLabel = "Realistic Assessment";
  let gapColor = "text-emerald-500";
  if (realityGap < -15) {
    gapLabel = "Overconfident";
    gapColor = "text-rose-500";
  } else if (realityGap > 15) {
    gapLabel = "Underconfident";
    gapColor = "text-amber-500";
  }

  const dimensions = [
    { label: 'Core Reasoning', val: result.dimensions.reasoning.score, feedback: result.dimensions.reasoning.feedback, color: 'indigo' },
    { label: 'Assumptions', val: result.dimensions.assumptions.score, feedback: result.dimensions.assumptions.feedback, color: 'violet' },
    { label: 'Failure Cases', val: result.dimensions.failures.score, feedback: result.dimensions.failures.feedback, color: 'fuchsia' },
  ].sort((a, b) => a.val - b.val); // Sort to show weakest first

  return (
    <div className="animate-fade-in space-y-12 max-w-4xl mx-auto pb-20">
      <div className="text-center space-y-4">
        <div className="text-6xl mb-4">{style.icon}</div>
        <h2 className="text-4xl font-serif font-bold text-slate-900 dark:text-slate-100">Learning Insights</h2>
        <p className="text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
          Comparison of your perceived confidence vs. your conceptual reality.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Main Mastery Meter */}
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col items-center justify-center space-y-4 transition-colors">
          <div className="relative w-40 h-40 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-100 dark:text-slate-800" />
              <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray={440} strokeDashoffset={440 - (440 * result.score) / 100} className={`${style.color} transition-all duration-1000 ease-out`} strokeLinecap="round" />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className={`text-5xl font-bold ${style.color}`}>{result.score}</span>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">Mastery</span>
            </div>
          </div>
          <div className={`px-4 py-2 rounded-full border ${style.bg} ${style.border} ${style.color} font-bold text-sm`}>
            {result.verdict}
          </div>
        </div>

        {/* Confidence vs Reality Meter */}
        <div className="md:col-span-2 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-center transition-colors">
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center justify-between">
            Confidence vs Reality
            <span className={`text-xs font-black uppercase tracking-widest px-2 py-1 rounded bg-slate-50 dark:bg-slate-800/50 ${gapColor}`}>
              {gapLabel}
            </span>
          </h3>
          <div className="space-y-8">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                <span>Perceived Confidence ({confidence}/5)</span>
                <span>{confidenceScore}%</span>
              </div>
              <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-slate-300 dark:bg-slate-600 transition-all duration-1000" style={{ width: `${confidenceScore}%` }} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                <span>Actual Mastery</span>
                <span>{result.score}%</span>
              </div>
              <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className={`h-full ${style.color.replace('text', 'bg')} transition-all duration-1000`} style={{ width: `${result.score}%` }} />
              </div>
            </div>
          </div>
          <p className="mt-6 text-sm text-slate-500 dark:text-slate-400 italic leading-relaxed border-l-2 border-indigo-100 dark:border-indigo-900 pl-4">
            {realityGap < -15 ? "You might be overestimating your current depth. Focus more on the 'why' rather than just 'what'." : 
             realityGap > 15 ? "You know more than you think! Trust your reasoning abilities." : 
             "Your self-assessment is highly accurate. Great awareness of your knowledge boundaries."}
          </p>
        </div>
      </div>

      {/* Weakness Breakdown */}
      <div className="bg-slate-900 dark:bg-slate-950 p-10 rounded-[3rem] text-white space-y-8 shadow-2xl transition-colors">
        <div>
          <h3 className="text-2xl font-serif font-bold mb-2">Dimensional Mastery</h3>
          <p className="text-slate-400">Analysis of your performance across cognitive dimensions.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {dimensions.map((dim, idx) => (
            <div key={idx} className={`p-6 rounded-2xl border ${idx === 0 ? 'bg-rose-500/10 border-rose-500/20' : 'bg-white/5 border-white/10'} space-y-4`}>
              <div className="flex justify-between items-start">
                <span className="text-sm font-bold opacity-60 uppercase tracking-widest">{dim.label}</span>
                {idx === 0 && <span className="bg-rose-500 text-[10px] font-black uppercase px-2 py-1 rounded shadow-lg shadow-rose-500/20">Weakest</span>}
              </div>
              <div className="text-3xl font-bold">{dim.val}%</div>
              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                <div className={`h-full ${idx === 0 ? 'bg-rose-500' : 'bg-emerald-400'} transition-all`} style={{ width: `${dim.val}%` }} />
              </div>
              <p className="text-xs text-slate-300 leading-relaxed italic line-clamp-3">
                {dim.feedback}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-emerald-50/50 dark:bg-emerald-950/20 p-8 rounded-3xl border border-emerald-100 dark:border-emerald-900/40">
          <h3 className="text-lg font-bold text-emerald-800 dark:text-emerald-400 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
            Mastered Patterns
          </h3>
          <ul className="space-y-3">
            {result.strengths.map((s, i) => (
              <li key={i} className="flex gap-3 text-slate-700 dark:text-slate-300 text-sm">
                <span className="text-emerald-500 mt-1">•</span>
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-rose-50/50 dark:bg-rose-950/20 p-8 rounded-3xl border border-rose-100 dark:border-rose-900/40">
          <h3 className="text-lg font-bold text-rose-800 dark:text-rose-400 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
            Cognitive Gaps
          </h3>
          <ul className="space-y-3">
            {result.understandingGaps.map((g, i) => (
              <li key={i} className="flex gap-3 text-slate-700 dark:text-slate-300 text-sm">
                <span className="text-rose-500 mt-1">•</span>
                {g}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex justify-center pt-8">
        <button onClick={onRestart} className="px-10 py-4 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-full font-bold hover:bg-slate-800 dark:hover:bg-white hover:shadow-xl transition-all active:scale-95 shadow-lg">
          Audit New Concept
        </button>
      </div>
    </div>
  );
};
