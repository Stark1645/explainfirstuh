
package com.explainfirst.api.dto;

import java.util.List;

public class EvaluationRequest {
    private String conceptName;
    private String initialExplanation;
    private int userConfidence;
    private List<AnswerDTO> answers;

    public String getConceptName() { return conceptName; }
    public void setConceptName(String conceptName) { this.conceptName = conceptName; }
    
    public String getInitialExplanation() { return initialExplanation; }
    public void setInitialExplanation(String initialExplanation) { this.initialExplanation = initialExplanation; }
    
    public int getUserConfidence() { return userConfidence; }
    public void setUserConfidence(int userConfidence) { this.userConfidence = userConfidence; }
    
    public List<AnswerDTO> getAnswers() { return answers; }
    public void setAnswers(List<AnswerDTO> answers) { this.answers = answers; }
}
