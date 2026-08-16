package com.careerpath.backend.dto;

public class SkillRequest {

    private String skills;
    private String interests;
    private Long userId;

    public SkillRequest() {
    }

    public SkillRequest(String skills, String interests) {
        this.skills = skills;
        this.interests = interests;
    }

    public SkillRequest(String skills, String interests, Long userId) {
        this.skills = skills;
        this.interests = interests;
        this.userId = userId;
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

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }
}
