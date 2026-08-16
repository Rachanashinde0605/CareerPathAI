package com.careerpath.backend.controller;

import com.careerpath.backend.dto.SkillRequest;
import com.careerpath.backend.dto.SkillResponse;
import com.careerpath.backend.exception.GlobalExceptionHandler;
import com.careerpath.backend.service.SkillService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Arrays;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(SkillController.class)
@Import(GlobalExceptionHandler.class)
class SkillControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private SkillService skillService;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void testSaveSkillSuccess() throws Exception {
        SkillRequest request = new SkillRequest("Java, Spring Boot", "Backend Development", 1L);
        SkillResponse response = new SkillResponse(10L, "Java, Spring Boot", "Backend Development", 1L, "Alice");

        when(skillService.saveSkill(any(SkillRequest.class), eq(1L))).thenReturn(response);

        mockMvc.perform(post("/api/skills")
                        .param("userId", "1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(10))
                .andExpect(jsonPath("$.skills").value("Java, Spring Boot"))
                .andExpect(jsonPath("$.userId").value(1))
                .andExpect(jsonPath("$.userName").value("Alice"));
    }

    @Test
    void testGetSkillsByUserId() throws Exception {
        SkillResponse s1 = new SkillResponse(1L, "Java", "Backend", 1L, "Alice");
        SkillResponse s2 = new SkillResponse(2L, "React", "Frontend", 1L, "Alice");

        when(skillService.getSkillsByUserId(1L)).thenReturn(Arrays.asList(s1, s2));

        mockMvc.perform(get("/api/skills/user/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2))
                .andExpect(jsonPath("$[0].skills").value("Java"))
                .andExpect(jsonPath("$[1].skills").value("React"));
    }

    @Test
    void testGetLatestSkillByUserIdFound() throws Exception {
        SkillResponse s1 = new SkillResponse(5L, "Python, AI", "Machine Learning", 1L, "Alice");

        when(skillService.getLatestSkillByUserId(1L)).thenReturn(Optional.of(s1));

        mockMvc.perform(get("/api/skills/user/1/latest"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(5))
                .andExpect(jsonPath("$.skills").value("Python, AI"));
    }

    @Test
    void testGetLatestSkillByUserIdNotFound() throws Exception {
        when(skillService.getLatestSkillByUserId(99L)).thenReturn(Optional.empty());

        mockMvc.perform(get("/api/skills/user/99/latest"))
                .andExpect(status().isNotFound());
    }
}
