package com.aiportal.backend.service;

import com.aiportal.backend.entity.InterviewQuestion;
import com.aiportal.backend.repository.InterviewQuestionRepository;

import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class InterviewQuestionService {

    private final InterviewQuestionRepository repository;

    public InterviewQuestionService(InterviewQuestionRepository repository) {
        this.repository = repository;
    }

    public InterviewQuestion addQuestion(@NonNull InterviewQuestion question) {
        return repository.save(question);
    }

    public List<InterviewQuestion> getAllQuestions() {
        return repository.findAll();
    }

    public InterviewQuestion getQuestionById(@NonNull Long id) {
        return repository.findById(id).orElse(null);
    }

    public List<InterviewQuestion> getQuestionsByRole(String role) {
        return repository.findByRole(role);
    }

    public List<InterviewQuestion> getQuestionsByDifficulty(String difficulty) {
        return repository.findByDifficulty(difficulty);
    }

    public List<InterviewQuestion> getQuestionsByCompany(String company) {
        return repository.findByCompany(company);
    }

    public InterviewQuestion updateQuestion(@NonNull InterviewQuestion question) {
        return repository.save(question);
    }

    public void deleteQuestion(@NonNull Long id) {
        repository.deleteById(id);
    }
}