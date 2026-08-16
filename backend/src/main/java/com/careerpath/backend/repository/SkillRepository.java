package com.careerpath.backend.repository;

import com.careerpath.backend.entity.Skill;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SkillRepository extends JpaRepository<Skill, Long> {
    List<Skill> findByUserId(Long userId);
    List<Skill> findByUserIdOrderByIdDesc(Long userId);
    Optional<Skill> findTopByUserIdOrderByIdDesc(Long userId);
}