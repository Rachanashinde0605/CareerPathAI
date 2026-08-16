package com.careerpath.backend.service;

import com.careerpath.backend.entity.Skill;
import com.careerpath.backend.entity.User;
import com.careerpath.backend.repository.SkillRepository;
import com.careerpath.backend.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class SkillService {

    private final SkillRepository skillRepository;
    private final UserRepository userRepository;

    public SkillService(SkillRepository skillRepository, UserRepository userRepository) {
        this.skillRepository = skillRepository;
        this.userRepository = userRepository;
    }

    /**
     * Saves a skill entity, optionally linking to a user.
     * Supports both direct userId linkage and legacy unauthenticated usage.
     */
    @Transactional
    public Skill saveSkill(Skill skill, Long userId) {
        if (userId != null) {
            Optional<User> userOpt = userRepository.findById(userId);
            userOpt.ifPresent(skill::setUser);
        } else if (skill.getUser() != null && skill.getUser().getId() != null) {
            Optional<User> userOpt = userRepository.findById(skill.getUser().getId());
            userOpt.ifPresent(skill::setUser);
        }
        return skillRepository.save(skill);
    }

    /**
     * Legacy save overload.
     */
    @Transactional
    public Skill saveSkill(Skill skill) {
        return saveSkill(skill, null);
    }

    /**
     * Retrieves all skill records for a specific user ID in descending order.
     */
    public List<Skill> getSkillsByUserId(Long userId) {
        return skillRepository.findByUserIdOrderByIdDesc(userId);
    }

    /**
     * Retrieves the latest skill record for a specific user ID.
     */
    public Optional<Skill> getLatestSkillByUserId(Long userId) {
        return skillRepository.findTopByUserIdOrderByIdDesc(userId);
    }
}
