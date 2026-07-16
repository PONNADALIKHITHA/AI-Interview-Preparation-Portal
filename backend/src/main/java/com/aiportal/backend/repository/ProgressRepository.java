package com.aiportal.backend.repository;

import com.aiportal.backend.entity.Progress;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProgressRepository extends JpaRepository<Progress, Long> {

    Progress findByUserId(Long userId);

}