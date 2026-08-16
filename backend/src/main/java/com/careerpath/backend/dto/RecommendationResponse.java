package com.careerpath.backend.dto;

public class RecommendationResponse {

    private String recommendedRole;
    private String skills;
    private String interests;

    public RecommendationResponse() {
    }

    public RecommendationResponse(String recommendedRole, String skills, String interests) {
        this.recommendedRole = recommendedRole;
        this.skills = skills;
        this.interests = interests;
    }

    public String getRecommendedRole() {
        return recommendedRole;
    }

    public void setRecommendedRole(String recommendedRole) {
        this.recommendedRole = recommendedRole;
    }

    public String getSkills() {
        return skills;
    }

    public void setSkills(String skills) {
        this.skills = skills;
    }

    public String getInterests() {
        return interests;
    }

    public void setInterests(String interests) {
        this.interests = interests;
    }
}
