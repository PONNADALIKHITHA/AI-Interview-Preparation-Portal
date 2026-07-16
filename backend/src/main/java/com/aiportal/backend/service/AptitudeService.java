package com.aiportal.backend.service;

import com.aiportal.backend.entity.AptitudeQuestion;
import com.aiportal.backend.repository.AptitudeRepository;

import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AptitudeService {

    private final AptitudeRepository aptitudeRepository;

    public AptitudeService(AptitudeRepository aptitudeRepository) {
        this.aptitudeRepository = aptitudeRepository;
    }

    // Add Question
    public AptitudeQuestion addQuestion(@NonNull AptitudeQuestion question) {
        return aptitudeRepository.save(question);
    }

    // Get All Questions
    public List<AptitudeQuestion> getAllQuestions() {
        return aptitudeRepository.findAll();
    }

    // Get Questions By Category
    public List<AptitudeQuestion> getQuestionsByCategory(String category) {
        return aptitudeRepository.findByCategory(category);
    }

    // Get Questions By Difficulty
    public List<AptitudeQuestion> getQuestionsByDifficulty(String difficulty) {
        return aptitudeRepository.findByDifficulty(difficulty);
    }

    // Get Questions By Company
    public List<AptitudeQuestion> getQuestionsByCompany(String company) {
        return aptitudeRepository.findByCompany(company);
    }

    // Get Question By ID
    public AptitudeQuestion getQuestionById(@NonNull Long id) {
        return aptitudeRepository.findById(id).orElse(null);
    }

    // Update Question
    public AptitudeQuestion updateQuestion(@NonNull AptitudeQuestion question) {
        return aptitudeRepository.save(question);
    }

    // Delete Question
    public void deleteQuestion(@NonNull Long id) {
        aptitudeRepository.deleteById(id);
    }
}