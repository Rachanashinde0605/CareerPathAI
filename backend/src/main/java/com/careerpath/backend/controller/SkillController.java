package com.careerpath.backend.controller;

import com.careerpath.backend.dto.SkillRequest;
import com.careerpath.backend.dto.SkillResponse;
import com.careerpath.backend.service.SkillService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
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

    /**
     * Saves user skills and interests with optional user association.
     */
    @PostMapping
    public ResponseEntity<SkillResponse> saveSkill(
            @Valid @RequestBody SkillRequest request,
            @RequestParam(required = false) Long userId) {
        SkillResponse saved = skillService.saveSkill(request, userId);
        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }

    /**
     * Retrieves all skill submissions for a specific user ID.
     */
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<SkillResponse>> getSkillsByUserId(@PathVariable Long userId) {
        List<SkillResponse> skills = skillService.getSkillsByUserId(userId);
        return ResponseEntity.ok(skills);
    }

    /**
     * Retrieves the most recent skill submission for a specific user ID.
     */
    @GetMapping("/user/{userId}/latest")
    public ResponseEntity<SkillResponse> getLatestSkillByUserId(@PathVariable Long userId) {
        return skillService.getLatestSkillByUserId(userId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}