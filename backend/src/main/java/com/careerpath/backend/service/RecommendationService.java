package com.careerpath.backend.service;

import org.springframework.stereotype.Service;

@Service
public class RecommendationService {

    /**
     * Recommends a career path based on user skills and interests.
     * Preserves exact rule logic while providing a clean service abstraction.
     *
     * @param skills comma-separated or text of user skills
     * @param interests comma-separated or text of user interests
     * @return recommended career title
     */
    public String getRecommendation(String skills, String interests) {
        if (skills == null) {
            skills = "";
        }
        if (interests == null) {
            interests = "";
        }

        String normalizedSkills = skills.toLowerCase();
        String normalizedInterests = interests.toLowerCase();

        if (normalizedSkills.contains("java") && normalizedInterests.contains("backend")) {
            return "Backend Developer";
        }

        if (normalizedSkills.contains("python") && normalizedInterests.contains("ai")) {
            return "AI Engineer";
        }

        if (normalizedSkills.contains("aws") || normalizedInterests.contains("cloud")) {
            return "Cloud Engineer";
        }

        if (normalizedSkills.contains("sql")) {
            return "Data Analyst";
        }

        return "Software Engineer";
    }

    /**
     * Recommends a career path and returns a structured RecommendationResponse DTO.
     */
    public com.careerpath.backend.dto.RecommendationResponse getRecommendationDetails(String skills, String interests) {
        String role = getRecommendation(skills, interests);
        return new com.careerpath.backend.dto.RecommendationResponse(role, skills, interests);
    }
}
