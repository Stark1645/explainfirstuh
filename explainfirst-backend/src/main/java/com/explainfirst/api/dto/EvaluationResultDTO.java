package com.explainfirst.api.dto;

import java.util.List;

public class EvaluationResultDTO {
    private int score;
    private String verdict;
    private String feedback;
    private List<String> strengths;
    private List<String> gaps;

    public int getScore() { return score; }
    public void setScore(int score) { this.score = score; }
    
    public String getVerdict() { return verdict; }
    public void setVerdict(String verdict) { this.verdict = verdict; }
    
    public String getFeedback() { return feedback; }
    public void setFeedback(String feedback) { this.feedback = feedback; }
    
    public List<String> getStrengths() { return strengths; }
    public void setStrengths(List<String> strengths) { this.strengths = strengths; }
    
    public List<String> getGaps() { return gaps; }
    public void setGaps(List<String> gaps) { this.gaps = gaps; }
}
