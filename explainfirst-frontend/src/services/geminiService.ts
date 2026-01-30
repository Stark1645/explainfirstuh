import { ChallengeQuestion, EvaluationResult, Verdict } from "../types";
import { submitEvaluation } from "./api";

// Mock challenge questions since backend doesn't have challenge endpoint yet
export const generateChallengeQuestions = async (
  concept: string,
  explanation: string
): Promise<ChallengeQuestion[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  return [
    {
      id: 1,
      question: `What assumptions are you making about ${concept}?`,
      type: 'assumption'
    },
    {
      id: 2,
      question: `How would you explain ${concept} if your current explanation failed?`,
      type: 'failure'
    },
    {
      id: 3,
      question: `What's the logical reasoning behind ${concept}?`,
      type: 'logic'
    }
  ];
};

export const evaluateUnderstanding = async (
  concept: string,
  explanation: string,
  challengeAnswers: any[]
): Promise<EvaluationResult> => {
  const backendResult = await submitEvaluation({
    conceptName: concept,
    initialExplanation: explanation,
    userConfidence: 3,
    answers: challengeAnswers
  });

  // Transform backend response to match frontend types
  return {
    score: backendResult.score,
    verdict: backendResult.verdict as Verdict,
    feedback: backendResult.feedback,
    understandingGaps: backendResult.gaps || [],
    strengths: backendResult.strengths || [],
    dimensions: {
      reasoning: { score: backendResult.score, feedback: "Reasoning analysis" },
      assumptions: { score: backendResult.score, feedback: "Assumptions analysis" },
      failures: { score: backendResult.score, feedback: "Failure modes analysis" }
    }
  };
};
