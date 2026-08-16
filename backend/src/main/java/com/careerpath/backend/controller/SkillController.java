package com.careerpath.backend.controller;

import com.careerpath.backend.entity.Skill;
import com.careerpath.backend.service.SkillService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/skills")
@CrossOrigin(origins = "*")
public class SkillController {

    private final SkillService skillService;

    public SkillController(SkillService skillService) {
        this.skillService = skillService;
    }

    @PostMapping
    public Skill saveSkill(
            @RequestBody Skill skill,
            @RequestParam(required = false) Long userId) {
        return skillService.saveSkill(skill, userId);
    }

    @GetMapping("/user/{userId}")
    public List<Skill> getSkillsByUserId(@PathVariable Long userId) {
        return skillService.getSkillsByUserId(userId);
    }

    @GetMapping("/user/{userId}/latest")
    public ResponseEntity<Skill> getLatestSkillByUserId(@PathVariable Long userId) {
        return skillService.getLatestSkillByUserId(userId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}