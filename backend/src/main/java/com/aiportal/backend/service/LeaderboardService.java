package com.aiportal.backend.service;

import com.aiportal.backend.entity.Leaderboard;
import com.aiportal.backend.repository.LeaderboardRepository;

import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LeaderboardService {

    private final LeaderboardRepository repository;

    public LeaderboardService(LeaderboardRepository repository) {
        this.repository = repository;
    }

    public Leaderboard saveScore(Leaderboard leaderboard) {
        leaderboard.setTotalScore(
                leaderboard.getCodingScore()
                + leaderboard.getAptitudeScore()
                + leaderboard.getMockInterviewScore()
        );

        return repository.save(leaderboard);
    }

    public List<Leaderboard> getLeaderboard() {
        return repository.findAllByOrderByTotalScoreDesc();
    }

    public void deleteScore(@NonNull Long id) {
        repository.deleteById(id);
    }
}