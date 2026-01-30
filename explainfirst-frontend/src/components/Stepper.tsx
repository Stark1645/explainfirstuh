
import React from 'react';
import { Step } from '../types';

interface StepperProps {
  currentStep: Step;
}

const steps = [
  { label: 'Topic', icon: '🎯' },
  { label: 'Teach', icon: '📝' },
  { label: 'Defend', icon: '🛡️' },
  { label: 'Audit', icon: '🎓' }
];

export const Stepper: React.FC<StepperProps> = ({ currentStep }) => {
  return (
    <div className="flex items-center justify-between mb-16 max-w-2xl mx-auto px-4">
      {steps.map((step, idx) => {
        const isActive = currentStep === idx;
        const isCompleted = currentStep > idx;

        return (
          <React.Fragment key={step.label}>
            <div className="flex flex-col items-center relative z-10 group">
              <div 
                className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl transition-all duration-500 border-2
                  ${isActive ? 'bg-indigo-600 border-indigo-600 text-white shadow-xl shadow-indigo-500/30 scale-125 rotate-3' : 
                    isCompleted ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 
                    'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-400 dark:text-slate-600'}`}
              >
                {isCompleted ? '✓' : step.icon}
              </div>
              <span className={`mt-3 text-[10px] font-black uppercase tracking-[0.2em]
                ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-600'}`}>
                {step.label}
              </span>
            </div>
            {idx < steps.length - 1 && (
              <div className="flex-1 h-0.5 mx-4 bg-slate-100 dark:bg-slate-800 relative -top-5 overflow-hidden rounded-full">
                <div 
                  className="h-full bg-indigo-600 dark:bg-indigo-500 transition-all duration-700 ease-in-out" 
                  style={{ width: isCompleted ? '100%' : '0%' }}
                />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
