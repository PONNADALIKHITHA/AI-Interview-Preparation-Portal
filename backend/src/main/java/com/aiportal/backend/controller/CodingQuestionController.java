package com.aiportal.backend.controller;

import com.aiportal.backend.entity.CodingQuestion;
import com.aiportal.backend.service.CodingQuestionService;

import org.springframework.lang.NonNull;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/coding")
@CrossOrigin(origins = "http://localhost:3000")
public class CodingQuestionController {

    private final CodingQuestionService codingQuestionService;

    public CodingQuestionController(CodingQuestionService codingQuestionService) {
        this.codingQuestionService = codingQuestionService;
    }

    // Add Coding Question
    @PostMapping("/add")
    public CodingQuestion addQuestion(@RequestBody @NonNull CodingQuestion question) {
        return codingQuestionService.addQuestion(question);
    }

    // Get All Coding Questions
    @GetMapping("/all")
    public List<CodingQuestion> getAllQuestions() {
        return codingQuestionService.getAllQuestions();
    }

    // Get Coding Question By ID
    @GetMapping("/{id}")
    public CodingQuestion getQuestionById(@PathVariable @NonNull Long id) {
        return codingQuestionService.getQuestionById(id);
    }

    // Get Questions By Language
    @GetMapping("/language/{language}")
    public List<CodingQuestion> getByLanguage(@PathVariable String language) {
        return codingQuestionService.getByLanguage(language);
    }

    // Get Questions By Difficulty
    @GetMapping("/difficulty/{difficulty}")
    public List<CodingQuestion> getByDifficulty(@PathVariable String difficulty) {
        return codingQuestionService.getByDifficulty(difficulty);
    }

    // Get Questions By Category
    @GetMapping("/category/{category}")
    public List<CodingQuestion> getByCategory(@PathVariable String category) {
        return codingQuestionService.getByCategory(category);
    }

    // Get Questions By Company
    @GetMapping("/company/{company}")
    public List<CodingQuestion> getByCompany(@PathVariable String company) {
        return codingQuestionService.getByCompany(company);
    }

    // Update Coding Question
    @PutMapping("/update")
    public CodingQuestion updateQuestion(@RequestBody @NonNull CodingQuestion question) {
        return codingQuestionService.updateQuestion(question);
    }

    // Delete Coding Question
    @DeleteMapping("/{id}")
    public String deleteQuestion(@PathVariable @NonNull Long id) {
        codingQuestionService.deleteQuestion(id);
        return "Coding Question Deleted Successfully!";
    }
}