package com.aiportal.backend.repository;

import com.aiportal.backend.entity.CodingQuestion;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CodingQuestionRepository extends JpaRepository<CodingQuestion, Long> {

    List<CodingQuestion> findByLanguage(String language);

    List<CodingQuestion> findByDifficulty(String difficulty);

    List<CodingQuestion> findByCategory(String category);

    List<CodingQuestion> findByCompany(String company);

    List<CodingQuestion> findByLanguageAndDifficulty(String language, String difficulty);

    List<CodingQuestion> findByLanguageAndCategory(String language, String category);

}