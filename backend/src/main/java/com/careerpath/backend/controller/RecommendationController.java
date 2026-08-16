package com.careerpath.backend.controller;

import com.careerpath.backend.dto.RecommendationResponse;
import com.careerpath.backend.service.RecommendationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class RecommendationController {

    private final RecommendationService recommendationService;

    public RecommendationController(RecommendationService recommendationService) {
        this.recommendationService = recommendationService;
    }

    /**
     * Legacy & standard career recommendation endpoint returning role string.
     * Matches exact frontend integration expectations.
     */
    @GetMapping("/recommend")
    public String recommend(
            @RequestParam(required = false, defaultValue = "") String skills,
            @RequestParam(required = false, defaultValue = "") String interests) {
        return recommendationService.getRecommendation(skills, interests);
    }

    /**
     * Structured career recommendation details.
     */
    @GetMapping("/recommend/details")
    public ResponseEntity<RecommendationResponse> recommendDetails(
            @RequestParam(required = false, defaultValue = "") String skills,
            @RequestParam(required = false, defaultValue = "") String interests) {
        return ResponseEntity.ok(recommendationService.getRecommendationDetails(skills, interests));
    }
}
