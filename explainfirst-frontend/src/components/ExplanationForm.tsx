import React, { useState } from "react";
import { Concept } from "../types";
import { DepthIndicator } from "./DepthIndicator";

interface ExplanationFormProps {
  concept: Concept;
  explanation: string;
  onChange: (val: string) => void;
  onNext: () => void;
  onBack: () => void;
  isLoading: boolean;
}

export const ExplanationForm: React.FC<ExplanationFormProps> = ({
  concept,
  explanation,
  onChange,
  onNext,
  onBack,
  isLoading,
}) => {
  const handleSubmit = async () => {
    if (explanation.trim().length < 50) {
      alert("Please explain at least 50 words");
      return;
    }
    onNext();
  };

  return (
    <div className="animate-fade-in space-y-8 max-w-3xl mx-auto">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
          Explain {concept.name}
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2">
          Teach this concept to a 10-year-old. Be clear, use analogies, and focus on the "why".
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 p-1 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800">
        <textarea
          value={explanation}
          onChange={(e) => onChange(e.target.value)}
          placeholder={`"Think of ${concept.name} like..."`}
          className="w-full min-h-[300px] p-8 text-lg text-slate-700 dark:text-slate-200 outline-none rounded-2xl resize-none bg-transparent"
        />

        <div className="px-8 pb-4 flex justify-between items-center">
          <div className="max-w-[200px]">
            <DepthIndicator text={explanation} />
          </div>
          <div className="text-[10px] font-bold text-slate-400 uppercase">
            {explanation.trim() === ""
              ? 0
              : explanation.trim().split(/\s+/).length}{" "}
            Words
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center pt-4">
        <button
          onClick={onBack}
          className="text-slate-500 font-semibold hover:text-slate-800"
        >
          ← Adjust Confidence
        </button>

        <button
          disabled={explanation.trim().length < 50 || isLoading}
          onClick={handleSubmit}
          className={`px-10 py-4 rounded-full font-bold text-lg transition-all
            ${
              explanation.trim().length >= 50 && !isLoading
                ? "bg-indigo-600 text-white hover:bg-indigo-700"
                : "bg-slate-300 text-slate-500 cursor-not-allowed"
            }`}
        >
          {isLoading ? "Generating Challenges..." : "Submit Explanation"}
        </button>
      </div>
    </div>
  );
};
