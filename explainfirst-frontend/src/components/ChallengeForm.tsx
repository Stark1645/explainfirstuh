
import React from 'react';
import { ChallengeQuestion, ChallengeAnswer } from '../types';
import { DepthIndicator } from './DepthIndicator';

interface ChallengeFormProps {
  questions: ChallengeQuestion[];
  answers: ChallengeAnswer[];
  onAnswerChange: (id: number, answer: string) => void;
  onNext: () => void;
  isLoading: boolean;
}

export const ChallengeForm: React.FC<ChallengeFormProps> = ({ 
  questions, answers, onAnswerChange, onNext, isLoading 
}) => {
  const isComplete = questions.every(q => {
    const ans = answers.find(a => a.questionId === q.id);
    return ans && ans.answer.trim().length > 20;
  });

  return (
    <div className="animate-fade-in space-y-12 max-w-3xl mx-auto pb-12">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">The Socratic Challenge</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2">
          Your explanation was analyzed. Now, defend it by answering these critical questions.
        </p>
      </div>

      <div className="space-y-8">
        {questions.map((q, idx) => {
          const answer = answers.find(a => a.questionId === q.id)?.answer || '';
          return (
            <div key={q.id} className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md transition-all">
              <div className="flex items-start gap-4">
                <span className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold shrink-0">
                  {idx + 1}
                </span>
                <div className="flex-1 space-y-4">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 leading-snug">
                    {q.question}
                  </h3>
                  <textarea
                    value={answer}
                    onChange={(e) => onAnswerChange(q.id, e.target.value)}
                    placeholder="Think deeply and respond..."
                    className="w-full min-h-[120px] p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all dark:text-slate-200"
                  />
                  <div className="w-1/2">
                    <DepthIndicator text={answer} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-center pt-4">
        <button
          disabled={!isComplete || isLoading}
          onClick={onNext}
          className={`px-12 py-5 rounded-full font-bold text-xl transition-all shadow-xl flex items-center gap-3
            ${isComplete && !isLoading
              ? 'bg-indigo-600 text-white hover:bg-indigo-700 hover:scale-105 active:scale-95 shadow-indigo-500/20' 
              : 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed'}`}
        >
          {isLoading ? (
            <>
              <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
              Evaluating Mastery...
            </>
          ) : (
            'Finalize Audit'
          )}
        </button>
      </div>
    </div>
  );
};
