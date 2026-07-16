package com.aiportal.backend.controller;

import com.aiportal.backend.entity.AptitudeQuestion;
import com.aiportal.backend.service.AptitudeService;

import org.springframework.lang.NonNull;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/aptitude")
@CrossOrigin(origins = "http://localhost:3000")
public class AptitudeController {

    private final AptitudeService aptitudeService;

    public AptitudeController(AptitudeService aptitudeService) {
        this.aptitudeService = aptitudeService;
    }

    // Add Question
    @PostMapping("/add")
    public AptitudeQuestion addQuestion(@RequestBody @NonNull AptitudeQuestion question) {
        return aptitudeService.addQuestion(question);
    }

    // Get All Questions
    @GetMapping("/all")
    public List<AptitudeQuestion> getAllQuestions() {
        return aptitudeService.getAllQuestions();
    }

    // Get Questions By Category
    @GetMapping("/category/{category}")
    public List<AptitudeQuestion> getQuestionsByCategory(@PathVariable String category) {
        return aptitudeService.getQuestionsByCategory(category);
    }

    // Get Questions By Difficulty
    @GetMapping("/difficulty/{difficulty}")
    public List<AptitudeQuestion> getQuestionsByDifficulty(@PathVariable String difficulty) {
        return aptitudeService.getQuestionsByDifficulty(difficulty);
    }

    // Get Questions By Company
    @GetMapping("/company/{company}")
    public List<AptitudeQuestion> getQuestionsByCompany(@PathVariable String company) {
        return aptitudeService.getQuestionsByCompany(company);
    }

    // Get Question By ID
    @GetMapping("/{id}")
    public AptitudeQuestion getQuestionById(@PathVariable @NonNull Long id) {
        return aptitudeService.getQuestionById(id);
    }

    // Update Question
    @PutMapping("/update")
    public AptitudeQuestion updateQuestion(@RequestBody @NonNull AptitudeQuestion question) {
        return aptitudeService.updateQuestion(question);
    }

    // Delete Question
    @DeleteMapping("/{id}")
    public String deleteQuestion(@PathVariable @NonNull Long id) {
        aptitudeService.deleteQuestion(id);
        return "Question deleted successfully!";
    }
}