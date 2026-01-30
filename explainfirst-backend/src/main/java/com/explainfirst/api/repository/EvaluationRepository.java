package com.explainfirst.api.repository;

import com.explainfirst.api.entity.Evaluation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface EvaluationRepository extends JpaRepository<Evaluation, Long> {
    List<Evaluation> findByUserIdOrderByCreatedAtDesc(Long userId);
}