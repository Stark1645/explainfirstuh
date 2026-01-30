package com.explainfirst.api.service;

import com.explainfirst.api.dto.EvaluationRequest;
import com.explainfirst.api.dto.EvaluationResultDTO;
import com.explainfirst.api.entity.Evaluation;
import com.explainfirst.api.entity.User;
import com.explainfirst.api.repository.EvaluationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class EvaluationService {

    @Autowired
    private EvaluationRepository evaluationRepository;

    public EvaluationResultDTO performAudit(EvaluationRequest request, User user) {
        int score = calculateSimulatedScore(request);
        String verdict = determineVerdict(score);
        String feedback = "Synthesized analysis based on explanation of " + request.getConceptName();

        // Save to database
        Evaluation evaluation = new Evaluation();
        evaluation.setUser(user);
        evaluation.setConceptName(request.getConceptName());
        evaluation.setExplanation(request.getInitialExplanation());
        evaluation.setScore(score);
        evaluation.setVerdict(verdict);
        evaluation.setFeedback(feedback);
        evaluationRepository.save(evaluation);

        // Return DTO
        EvaluationResultDTO result = new EvaluationResultDTO();
        result.setScore(score);
        result.setVerdict(verdict);
        result.setFeedback(feedback);
        result.setStrengths(List.of(
            "Clear conceptual understanding",
            "Good use of analogies",
            "Logical flow of ideas"
        ));
        result.setGaps(List.of(
            "Could elaborate on edge cases",
            "Missing practical applications",
            "Needs more concrete examples"
        ));
        
        return result;
    }
    
    public List<Evaluation> getUserEvaluationHistory(Long userId) {
        return evaluationRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    private int calculateSimulatedScore(EvaluationRequest request) {
        return (int) (Math.random() * 40 + 60);
    }

    private String determineVerdict(int score) {
        if (score >= 85) return "Teach-Ready";
        if (score >= 50) return "Partially Understood";
        return "Memorized Only";
    }
}
