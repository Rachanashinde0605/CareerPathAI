package com.careerpath.backend.service;

import com.careerpath.backend.dto.SkillRequest;
import com.careerpath.backend.dto.SkillResponse;
import com.careerpath.backend.entity.Skill;
import com.careerpath.backend.entity.User;
import com.careerpath.backend.repository.SkillRepository;
import com.careerpath.backend.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class SkillService {

    private final SkillRepository skillRepository;
    private final UserRepository userRepository;

    public SkillService(SkillRepository skillRepository, UserRepository userRepository) {
        this.skillRepository = skillRepository;
        this.userRepository = userRepository;
    }

    /**
     * Saves a skill request, linking to a user when userId is provided.
     */
    @Transactional
    public SkillResponse saveSkill(SkillRequest request, Long userId) {
        Long targetUserId = (userId != null) ? userId : request.getUserId();

        Skill skill = new Skill(request.getSkills(), request.getInterests());

        if (targetUserId != null) {
            Optional<User> userOpt = userRepository.findById(targetUserId);
            userOpt.ifPresent(skill::setUser);
        }

        Skill saved = skillRepository.save(skill);
        return SkillResponse.fromEntity(saved);
    }

    /**
     * Legacy save overload accepting entity.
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
     * Legacy save overload without user.
     */
    @Transactional
    public Skill saveSkill(Skill skill) {
        return saveSkill(skill, null);
    }

    /**
     * Retrieves all skill records for a specific user ID in descending order as DTOs.
     */
    @Transactional(readOnly = true)
    public List<SkillResponse> getSkillsByUserId(Long userId) {
        return skillRepository.findByUserIdOrderByIdDesc(userId)
                .stream()
                .map(SkillResponse::fromEntity)
                .collect(Collectors.toList());
    }

    /**
     * Retrieves the latest skill record for a specific user ID as DTO.
     */
    @Transactional(readOnly = true)
    public Optional<SkillResponse> getLatestSkillByUserId(Long userId) {
        return skillRepository.findTopByUserIdOrderByIdDesc(userId)
                .map(SkillResponse::fromEntity);
    }
}
