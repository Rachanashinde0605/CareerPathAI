package com.careerpath.backend.service;

import com.careerpath.backend.dto.SkillRequest;
import com.careerpath.backend.dto.SkillResponse;
import com.careerpath.backend.entity.Skill;
import com.careerpath.backend.entity.User;
import com.careerpath.backend.repository.SkillRepository;
import com.careerpath.backend.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class SkillServiceTest {

    @Mock
    private SkillRepository skillRepository;

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private SkillService skillService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void testSaveSkillWithUserId() {
        User user = new User("Alice", "alice@example.com", "pass");
        user.setId(1L);
        when(userRepository.findById(1L)).thenReturn(Optional.of(user));

        Skill skill = new Skill("Java, SQL", "Backend");
        skill.setId(10L);
        skill.setUser(user);
        when(skillRepository.save(any(Skill.class))).thenReturn(skill);

        SkillRequest request = new SkillRequest("Java, SQL", "Backend");
        SkillResponse saved = skillService.saveSkill(request, 1L);

        assertNotNull(saved);
        assertEquals(10L, saved.getId());
        assertEquals(1L, saved.getUserId());
        assertEquals("Alice", saved.getUserName());
        assertEquals("Java, SQL", saved.getSkills());
    }

    @Test
    void testSaveSkillWithoutUser() {
        Skill skill = new Skill("Python, AI", "Machine Learning");
        skill.setId(20L);
        when(skillRepository.save(any(Skill.class))).thenReturn(skill);

        SkillRequest request = new SkillRequest("Python, AI", "Machine Learning");
        SkillResponse saved = skillService.saveSkill(request, null);

        assertNotNull(saved);
        assertEquals(20L, saved.getId());
        assertNull(saved.getUserId());
        assertEquals("Python, AI", saved.getSkills());
    }

    @Test
    void testGetSkillsByUserId() {
        User user = new User("Alice", "alice@example.com", "pass");
        user.setId(1L);
        Skill s1 = new Skill("Java", "Backend", user);
        s1.setId(1L);
        Skill s2 = new Skill("Python", "AI", user);
        s2.setId(2L);

        when(skillRepository.findByUserIdOrderByIdDesc(1L)).thenReturn(Arrays.asList(s1, s2));

        List<SkillResponse> skills = skillService.getSkillsByUserId(1L);
        assertEquals(2, skills.size());
        assertEquals(1L, skills.get(0).getId());
        assertEquals("Java", skills.get(0).getSkills());
    }

    @Test
    void testGetLatestSkillByUserId() {
        User user = new User("Alice", "alice@example.com", "pass");
        user.setId(1L);
        Skill s1 = new Skill("Java, Docker", "Backend", user);
        s1.setId(5L);

        when(skillRepository.findTopByUserIdOrderByIdDesc(1L)).thenReturn(Optional.of(s1));

        Optional<SkillResponse> latest = skillService.getLatestSkillByUserId(1L);
        assertTrue(latest.isPresent());
        assertEquals(5L, latest.get().getId());
        assertEquals("Java, Docker", latest.get().getSkills());
    }
}
