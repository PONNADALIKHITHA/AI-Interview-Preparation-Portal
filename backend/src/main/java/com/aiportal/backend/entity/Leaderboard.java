package com.aiportal.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "leaderboard")
public class Leaderboard {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private int codingScore;

    private int aptitudeScore;

    private int mockInterviewScore;

    private int totalScore;

    public Leaderboard() {
    }

    public Leaderboard(Long id, String name, int codingScore,
                       int aptitudeScore,
                       int mockInterviewScore,
                       int totalScore) {

        this.id = id;
        this.name = name;
        this.codingScore = codingScore;
        this.aptitudeScore = aptitudeScore;
        this.mockInterviewScore = mockInterviewScore;
        this.totalScore = totalScore;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public int getCodingScore() {
        return codingScore;
    }

    public void setCodingScore(int codingScore) {
        this.codingScore = codingScore;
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

    public int getTotalScore() {
        return totalScore;
    }

    public void setTotalScore(int totalScore) {
        this.totalScore = totalScore;
    }
}