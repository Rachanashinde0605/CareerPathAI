package com.careerpath.backend.service;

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
        when(skillRepository.save(any(Skill.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Skill saved = skillService.saveSkill(skill, 1L);
        assertNotNull(saved);
        assertNotNull(saved.getUser());
        assertEquals(1L, saved.getUser().getId());
    }

    @Test
    void testSaveSkillLegacyWithoutUser() {
        Skill skill = new Skill("Python, AI", "Machine Learning");
        when(skillRepository.save(any(Skill.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Skill saved = skillService.saveSkill(skill);
        assertNotNull(saved);
        assertNull(saved.getUser());
        assertEquals("Python, AI", saved.getSkills());
    }

    @Test
    void testGetSkillsByUserId() {
        Skill s1 = new Skill("Java", "Backend");
        Skill s2 = new Skill("Python", "AI");
        when(skillRepository.findByUserIdOrderByIdDesc(1L)).thenReturn(Arrays.asList(s1, s2));

        List<Skill> skills = skillService.getSkillsByUserId(1L);
        assertEquals(2, skills.size());
    }

    @Test
    void testGetLatestSkillByUserId() {
        Skill s1 = new Skill("Java, Docker", "Backend");
        when(skillRepository.findTopByUserIdOrderByIdDesc(1L)).thenReturn(Optional.of(s1));

        Optional<Skill> latest = skillService.getLatestSkillByUserId(1L);
        assertTrue(latest.isPresent());
        assertEquals("Java, Docker", latest.get().getSkills());
    }
}
