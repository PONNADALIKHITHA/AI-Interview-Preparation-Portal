package com.aiportal.backend.controller;

import com.aiportal.backend.entity.Leaderboard;
import com.aiportal.backend.service.LeaderboardService;

import org.springframework.lang.NonNull;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leaderboard")
@CrossOrigin(origins = "http://localhost:3000")
public class LeaderboardController {

    private final LeaderboardService service;

    public LeaderboardController(LeaderboardService service) {
        this.service = service;
    }

    @PostMapping("/save")
    public Leaderboard saveScore(@RequestBody Leaderboard leaderboard) {
        return service.saveScore(leaderboard);
    }

    @GetMapping("/all")
    public List<Leaderboard> getLeaderboard() {
        return service.getLeaderboard();
    }

    @DeleteMapping("/{id}")
    public String deleteScore(@PathVariable @NonNull Long id) {
        service.deleteScore(id);
        return "Score deleted successfully";
    }
}