package com.aiportal.backend.service;

import com.aiportal.backend.entity.CodingQuestion;
import com.aiportal.backend.repository.CodingQuestionRepository;

import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CodingQuestionService {

    private final CodingQuestionRepository codingQuestionRepository;

    public CodingQuestionService(CodingQuestionRepository codingQuestionRepository) {
        this.codingQuestionRepository = codingQuestionRepository;
    }

    // Add Question
    public CodingQuestion addQuestion(@NonNull CodingQuestion question) {
        return codingQuestionRepository.save(question);
    }

    // Get All Questions
    public List<CodingQuestion> getAllQuestions() {
        return codingQuestionRepository.findAll();
    }

    // Get Question By Id
    public CodingQuestion getQuestionById(@NonNull Long id) {
        return codingQuestionRepository.findById(id).orElse(null);
    }

    // Get Questions By Language
    public List<CodingQuestion> getByLanguage(String language) {
        return codingQuestionRepository.findByLanguage(language);
    }

    // Get Questions By Difficulty
    public List<CodingQuestion> getByDifficulty(String difficulty) {
        return codingQuestionRepository.findByDifficulty(difficulty);
    }

    // Get Questions By Category
    public List<CodingQuestion> getByCategory(String category) {
        return codingQuestionRepository.findByCategory(category);
    }

    // Get Questions By Company
    public List<CodingQuestion> getByCompany(String company) {
        return codingQuestionRepository.findByCompany(company);
    }

    // Update Question
    public CodingQuestion updateQuestion(@NonNull CodingQuestion question) {
        return codingQuestionRepository.save(question);
    }

    // Delete Question
    public void deleteQuestion(@NonNull Long id) {
        codingQuestionRepository.deleteById(id);
    }
}