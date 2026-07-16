package com.aiportal.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "progress")
public class Progress {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;

    private int codingSolved;

    private int aptitudeScore;

    private int mockInterviewScore;

    private int resumeScore;

    public Progress() {
    }

    public Progress(Long id, Long userId, int codingSolved,
                    int aptitudeScore, int mockInterviewScore,
                    int resumeScore) {
        this.id = id;
        this.userId = userId;
        this.codingSolved = codingSolved;
        this.aptitudeScore = aptitudeScore;
        this.mockInterviewScore = mockInterviewScore;
        this.resumeScore = resumeScore;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public int getCodingSolved() {
        return codingSolved;
    }

    public void setCodingSolved(int codingSolved) {
        this.codingSolved = codingSolved;
    }

    public int getAptitudeScore() {
        return aptitudeScore;
    }

    public void setAptitudeScore(int aptitudeScore) {
        this.aptitudeScore = aptitudeScore;
    }

    public int getMockInterviewScore() {
        return mockInterviewScore;
    }

    public void setMockInterviewScore(int mockInterviewScore) {
        this.mockInterviewScore = mockInterviewScore;
    }

    public int getResumeScore() {
        return resumeScore;
    }

    public void setResumeScore(int resumeScore) {
        this.resumeScore = resumeScore;
    }
}