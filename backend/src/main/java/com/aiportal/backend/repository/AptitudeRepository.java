package com.aiportal.backend.repository;

import com.aiportal.backend.entity.AptitudeQuestion;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AptitudeRepository extends JpaRepository<AptitudeQuestion, Long> {

    // Get questions by category
    List<AptitudeQuestion> findByCategory(String category);

    // Get questions by difficulty
    List<AptitudeQuestion> findByDifficulty(String difficulty);

    // Get questions by company
    List<AptitudeQuestion> findByCompany(String company);

}