package com.aiportal.backend.controller;

import com.aiportal.backend.entity.InterviewQuestion;
import com.aiportal.backend.service.InterviewQuestionService;

import org.springframework.lang.NonNull;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/interview")
@CrossOrigin(origins = "http://localhost:3000")
public class InterviewQuestionController {

    private final InterviewQuestionService service;

    public InterviewQuestionController(InterviewQuestionService service) {
        this.service = service;
    }

    @PostMapping("/add")
    public InterviewQuestion addQuestion(@RequestBody @NonNull InterviewQuestion question) {
        return service.addQuestion(question);
    }

    @GetMapping("/all")
    public List<InterviewQuestion> getAllQuestions() {
        return service.getAllQuestions();
    }

    @GetMapping("/{id}")
    public InterviewQuestion getQuestion(@PathVariable @NonNull Long id) {
        return service.getQuestionById(id);
    }

    @GetMapping("/role/{role}")
    public List<InterviewQuestion> getByRole(@PathVariable String role) {
        return service.getQuestionsByRole(role);
    }

    @GetMapping("/difficulty/{difficulty}")
    public List<InterviewQuestion> getByDifficulty(@PathVariable String difficulty) {
        return service.getQuestionsByDifficulty(difficulty);
    }

    @GetMapping("/company/{company}")
    public List<InterviewQuestion> getByCompany(@PathVariable String company) {
        return service.getQuestionsByCompany(company);
    }

    @PutMapping("/update")
    public InterviewQuestion updateQuestion(@RequestBody @NonNull InterviewQuestion question) {
        return service.updateQuestion(question);
    }

    @DeleteMapping("/{id}")
    public String deleteQuestion(@PathVariable @NonNull Long id) {
        service.deleteQuestion(id);
        return "Interview Question Deleted Successfully!";
    }
}