package com.careerpath.backend.dto;

import com.careerpath.backend.entity.Skill;

public class SkillResponse {

    private Long id;
    private String skills;
    private String interests;
    private Long userId;
    private String userName;

    public SkillResponse() {
    }

    public SkillResponse(Long id, String skills, String interests, Long userId, String userName) {
        this.id = id;
        this.skills = skills;
        this.interests = interests;
        this.userId = userId;
        this.userName = userName;
    }

    public static SkillResponse fromEntity(Skill skill) {
        if (skill == null) {
            return null;
        }
        Long userId = null;
        String userName = null;
        if (skill.getUser() != null) {
            userId = skill.getUser().getId();
            userName = skill.getUser().getName();
        }
        return new SkillResponse(
                skill.getId(),
                skill.getSkills(),
                skill.getInterests(),
                userId,
                userName
        );
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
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

    public String getUserName() {
        return userName;
    }

    public void setUserName(String userName) {
        this.userName = userName;
    }
}
