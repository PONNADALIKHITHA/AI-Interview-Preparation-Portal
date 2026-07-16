package com.aiportal.backend.controller;

import com.aiportal.backend.entity.Progress;
import com.aiportal.backend.service.ProgressService;

import org.springframework.lang.NonNull;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/progress")
@CrossOrigin(origins = "http://localhost:3000")
public class ProgressController {

    private final ProgressService progressService;

    public ProgressController(ProgressService progressService) {
        this.progressService = progressService;
    }

    // Save Progress
    @PostMapping("/save")
    public Progress saveProgress(@RequestBody @NonNull Progress progress) {
        return progressService.saveProgress(progress);
    }

    // Get Progress by User ID
    @GetMapping("/{userId}")
    public Progress getProgress(@PathVariable Long userId) {
        return progressService.getProgressByUserId(userId);
    }

    // Get All Progress
    @GetMapping("/all")
    public List<Progress> getAllProgress() {
        return progressService.getAllProgress();
    }

    // Update Progress
    @PutMapping("/update")
    public Progress updateProgress(@RequestBody @NonNull Progress progress) {
        return progressService.saveProgress(progress);
    }

    // Delete Progress
    @DeleteMapping("/{id}")
    public String deleteProgress(@PathVariable @NonNull Long id) {
        progressService.deleteProgress(id);
        return "Progress deleted successfully!";
    }
}