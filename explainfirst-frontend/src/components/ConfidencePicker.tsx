
import React from 'react';

interface ConfidencePickerProps {
  confidence: number;
  onSelect: (val: number) => void;
  onNext: () => void;
  onBack: () => void;
}

export const ConfidencePicker: React.FC<ConfidencePickerProps> = ({ confidence, onSelect, onNext, onBack }) => {
  const options = [
    { value: 1, label: 'Novice', desc: 'Familiar with the name only' },
    { value: 2, label: 'Beginner', desc: 'I know the basic definitions' },
    { value: 3, label: 'Intermediate', desc: 'I can solve standard problems' },
    { value: 4, label: 'Advanced', desc: 'I understand the inner logic' },
    { value: 5, label: 'Expert', desc: 'I can explain this to a child' }
  ];

  return (
    <div className="animate-fade-in space-y-10 max-w-2xl mx-auto">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">Set Confidence Level</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Honest self-assessment is key to the Feynman technique.</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onSelect(opt.value)}
            className={`p-5 rounded-2xl text-left border-2 transition-all flex items-center justify-between group
              ${confidence === opt.value 
                ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 shadow-md scale-[1.01]' 
                : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-200 dark:hover:border-indigo-800'}`}
          >
            <div>
              <div className="text-lg font-bold text-slate-800 dark:text-white">{opt.label}</div>
              <div className="text-sm text-slate-500 dark:text-slate-400">{opt.desc}</div>
            </div>
            <div className={`w-8 h-8 rounded-xl border-2 flex items-center justify-center font-bold transition-all
              ${confidence === opt.value ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg' : 'border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-600 group-hover:border-indigo-300'}`}>
              {opt.value}
            </div>
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between pt-6">
        <button onClick={onBack} className="text-slate-400 dark:text-slate-600 font-bold hover:text-slate-600 transition-colors uppercase text-xs tracking-widest">← Back</button>
        <button
          onClick={onNext}
          disabled={confidence === 0}
          className={`px-10 py-4 rounded-full font-black text-lg shadow-xl transition-all uppercase tracking-widest
            ${confidence > 0 
              ? 'bg-indigo-600 text-white hover:bg-indigo-700' 
              : 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed'}`}
        >
          Begin Teach-Test
        </button>
      </div>
    </div>
  );
};
