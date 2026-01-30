
import React, { useState, useMemo } from 'react';
import { Concept } from '../types';
import { CONCEPTS } from '../constants';

interface ConceptSelectorProps {
  selectedConcept: Concept | null;
  onSelect: (concept: Concept) => void;
  onNext: () => void;
}

type SortOption = 'name' | 'category';

export const ConceptSelector: React.FC<ConceptSelectorProps> = ({ selectedConcept, onSelect, onNext }) => {
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortOption>('name');

  const categories = useMemo(() => {
    const cats = new Set(CONCEPTS.map(c => c.category));
    return ['All', ...Array.from(cats).sort()];
  }, []);

  const filteredAndSortedConcepts = useMemo(() => {
    let result = [...CONCEPTS];
    if (filterCategory !== 'All') {
      result = result.filter(c => c.category === filterCategory);
    }
    result.sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      } else {
        const catCompare = a.category.localeCompare(b.category);
        if (catCompare !== 0) return catCompare;
        return a.name.localeCompare(b.name);
      }
    });
    return result;
  }, [filterCategory, sortBy]);

  return (
    <div className="animate-fade-in space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Choose your subject</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Pick a concept you feel you understand well. You'll be asked to teach it.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm mb-8 transition-colors">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest shrink-0">Filter:</span>
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all
                  ${filterCategory === cat 
                    ? 'bg-indigo-600 text-white shadow-md' 
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto border-t md:border-t-0 pt-4 md:pt-0 dark:border-slate-800">
          <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest shrink-0">Sort:</span>
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="bg-slate-50 dark:bg-slate-800 border-none text-sm font-semibold text-slate-700 dark:text-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 cursor-pointer p-2 outline-none transition-colors"
          >
            <option value="name">A to Z</option>
            <option value="category">By Category</option>
          </select>
        </div>
      </div>

      {filteredAndSortedConcepts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredAndSortedConcepts.map((concept) => (
            <button
              key={concept.id}
              onClick={() => onSelect(concept)}
              className={`p-6 rounded-2xl text-left transition-all border-2 group
                ${selectedConcept?.id === concept.id 
                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 shadow-lg scale-[1.02]' 
                  : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-200 dark:hover:border-indigo-800 hover:shadow-md'}`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/40 px-2 py-1 rounded">
                  {concept.category}
                </span>
                {selectedConcept?.id === concept.id && (
                  <div className="text-indigo-600 dark:text-indigo-400">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white group-hover:text-indigo-700 dark:group-hover:text-indigo-400 transition-colors">
                {concept.name}
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 line-clamp-2 leading-relaxed">
                {concept.description}
              </p>
            </button>
          ))}
        </div>
      ) : (
        <div className="py-20 text-center bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800">
          <p className="text-slate-400 dark:text-slate-500 font-medium">No concepts match these filters.</p>
        </div>
      )}

      <div className="flex justify-center mt-12">
        <button
          disabled={!selectedConcept}
          onClick={onNext}
          className={`px-12 py-4 rounded-full font-black text-lg transition-all shadow-xl uppercase tracking-widest
            ${selectedConcept 
              ? 'bg-indigo-600 text-white hover:bg-indigo-700 hover:scale-105 active:scale-95' 
              : 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed'}`}
        >
          Confirm Topic
        </button>
      </div>
    </div>
  );
};
