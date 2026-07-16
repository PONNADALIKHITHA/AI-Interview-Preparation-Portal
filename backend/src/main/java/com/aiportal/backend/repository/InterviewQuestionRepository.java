package com.aiportal.backend.repository;

import com.aiportal.backend.entity.InterviewQuestion;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface InterviewQuestionRepository extends JpaRepository<InterviewQuestion, Long> {

    List<InterviewQuestion> findByRole(String role);

    List<InterviewQuestion> findByDifficulty(String difficulty);

    List<InterviewQuestion> findByCompany(String company);

    List<InterviewQuestion> findByRoleAndDifficulty(String role, String difficulty);

}