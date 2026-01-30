
import React, { useState } from 'react';
import { Step, Concept, ChallengeQuestion, ChallengeAnswer, EvaluationResult } from './types';
import { Stepper } from './components/Stepper';
import { ConceptSelector } from './components/ConceptSelector';
import { ConfidencePicker } from './components/ConfidencePicker';
import { ExplanationForm } from './components/ExplanationForm';
import { ChallengeForm } from './components/ChallengeForm';
import { ResultsView } from './components/ResultsView';
import { LoginPage } from './components/LoginPage';
import { RegisterPage } from './components/RegisterPage';
import { generateChallengeQuestions, evaluateUnderstanding } from './services/geminiService';
import { useTheme } from './contexts/ThemeContext';
import { useAuth } from './contexts/AuthContext';

const App: React.FC = () => {
  const [step, setStep] = useState<Step>(Step.SELECT_CONCEPT);
  const [selectedConcept, setSelectedConcept] = useState<Concept | null>(null);
  const [confidence, setConfidence] = useState<number>(0);
  const [explanation, setExplanation] = useState<string>('');
  const [questions, setQuestions] = useState<ChallengeQuestion[]>([]);
  const [answers, setAnswers] = useState<ChallengeAnswer[]>([]);
  const [result, setResult] = useState<EvaluationResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [authView, setAuthView] = useState<'login' | 'register'>('login');
  
  const { theme, toggleTheme } = useTheme();
  const { isAuthenticated, logout, user, isLoading: isAuthLoading } = useAuth();

  const handleConceptSelect = (concept: Concept) => {
    setSelectedConcept(concept);
    setStep(Step.CONFIDENCE);
  };

  const handleGenerateChallenges = async () => {
    if (!selectedConcept || explanation.trim() === '') return;
    
    setIsLoading(true);
    try {
      const qs = await generateChallengeQuestions(selectedConcept.name, explanation);
      setQuestions(qs);
      setAnswers(qs.map(q => ({ questionId: q.id, answer: '' })));
      setStep(Step.CHALLENGE);
    } catch (err) {
      alert("Failed to connect to the learning module. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnswerChange = (id: number, answer: string) => {
    setAnswers(prev => prev.map(a => a.questionId === id ? { ...a, answer } : a));
  };

  const handleGetResults = async () => {
    if (!selectedConcept) return;

    setIsLoading(true);
    try {
      const challengePayload = questions.map(q => ({
        question: q.question,
        answer: answers.find(a => a.questionId === q.id)?.answer || '',
        type: q.type
      }));

      const res = await evaluateUnderstanding(selectedConcept.name, explanation, challengePayload);
      setResult(res);
      setStep(Step.EVALUATION);
    } catch (err) {
      alert("Analysis failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setStep(Step.SELECT_CONCEPT);
    setSelectedConcept(null);
    setConfidence(0);
    setExplanation('');
    setQuestions([]);
    setAnswers([]);
    setResult(null);
  };

  if (isAuthLoading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-indigo-600/30 border-t-indigo-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col">
      <header className="py-4 px-8 border-b border-slate-100 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={reset}>
            <img 
              src="/explainfirst-logo.png" 
              alt="ExplainFirst Logo" 
              className="h-12 w-auto object-contain transition-transform group-hover:scale-105 rounded-lg" 
            />
            <h1 className="text-2xl font-serif font-bold tracking-tight text-slate-900 dark:text-white hidden sm:block">ExplainFirst</h1>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
              )}
            </button>
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <div className="hidden md:block text-right">
                  <div className="text-xs font-black uppercase text-slate-400 dark:text-slate-500">Learner</div>
                  <div className="text-sm font-bold text-slate-700 dark:text-slate-300">{user?.name}</div>
                </div>
                <button 
                  onClick={logout}
                  className="px-4 py-2 text-sm font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/30 rounded-lg hover:bg-rose-100 dark:hover:bg-rose-900/50 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <span className="hidden md:inline-block text-xs bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 px-3 py-1 rounded-full border border-indigo-100 dark:border-indigo-800/50 uppercase tracking-widest font-black">
                Cognitive Engine
              </span>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto py-12 px-6">
        {!isAuthenticated ? (
          authView === 'login' ? (
            <LoginPage onSwitchToRegister={() => setAuthView('register')} />
          ) : (
            <RegisterPage onSwitchToLogin={() => setAuthView('login')} />
          )
        ) : (
          <>
            {step !== Step.EVALUATION && <Stepper currentStep={step > 1 ? step - 1 : 0} />}

            <div className="max-w-5xl mx-auto">
              {step === Step.SELECT_CONCEPT && (
                <ConceptSelector 
                  selectedConcept={selectedConcept} 
                  onSelect={handleConceptSelect} 
                  onNext={() => setStep(Step.CONFIDENCE)} 
                />
              )}

              {step === Step.CONFIDENCE && (
                <ConfidencePicker
                  confidence={confidence}
                  onSelect={setConfidence}
                  onNext={() => setStep(Step.EXPLAIN)}
                  onBack={() => setStep(Step.SELECT_CONCEPT)}
                />
              )}

              {step === Step.EXPLAIN && selectedConcept && (
                <ExplanationForm 
                  concept={selectedConcept}
                  explanation={explanation}
                  onChange={setExplanation}
                  onNext={handleGenerateChallenges}
                  onBack={() => setStep(Step.CONFIDENCE)}
                  isLoading={isLoading}
                />
              )}

              {step === Step.CHALLENGE && (
                <ChallengeForm 
                  questions={questions}
                  answers={answers}
                  onAnswerChange={handleAnswerChange}
                  onNext={handleGetResults}
                  isLoading={isLoading}
                />
              )}

              {step === Step.EVALUATION && result && (
                <ResultsView 
                  result={result} 
                  confidence={confidence}
                  onRestart={reset} 
                />
              )}
            </div>
          </>
        )}
      </main>

      <footer className="py-12 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 mt-20 transition-colors">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
             <img 
               src="/explainfirst-logo.png" 
               alt="ExplainFirst Logo Small" 
               className="h-8 w-auto grayscale opacity-50 transition-all hover:grayscale-0 hover:opacity-100 rounded-md" 
             />
            <div className="text-slate-400 dark:text-slate-500 text-sm">
              © 2024 ExplainFirst Learning Analytics.
            </div>
          </div>
          <div className="flex gap-4 text-xs font-bold text-slate-300 dark:text-slate-700 uppercase tracking-widest">
            <span>Cognitive Audit</span>
            <span>•</span>
            <span>Meta-Intelligence</span>
            <span>•</span>
            <span>Feynman Engine</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
