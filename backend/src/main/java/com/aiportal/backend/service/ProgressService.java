package com.aiportal.backend.service;

import com.aiportal.backend.entity.Progress;
import com.aiportal.backend.repository.ProgressRepository;

import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProgressService {

    private final ProgressRepository progressRepository;

    public ProgressService(ProgressRepository progressRepository) {
        this.progressRepository = progressRepository;
    }

    // Save or Update Progress
    public Progress saveProgress(Progress progress) {

        Progress existing = progressRepository.findByUserId(progress.getUserId());

        if (existing != null) {

            existing.setCodingSolved(progress.getCodingSolved());
            existing.setAptitudeScore(progress.getAptitudeScore());
            existing.setMockInterviewScore(progress.getMockInterviewScore());
            existing.setResumeScore(progress.getResumeScore());

            return progressRepository.save(existing);
        }

        return progressRepository.save(progress);
    }

    // Get Progress By User ID
    public Progress getProgressByUserId(Long userId) {
        return progressRepository.findByUserId(userId);
    }

    // Get All Progress
    public List<Progress> getAllProgress() {
        return progressRepository.findAll();
    }

    // Delete Progress
    public void deleteProgress(@NonNull Long id) {
        progressRepository.deleteById(id);
    }
}