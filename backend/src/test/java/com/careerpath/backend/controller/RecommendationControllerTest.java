package com.careerpath.backend.controller;

import com.careerpath.backend.dto.RecommendationResponse;
import com.careerpath.backend.service.RecommendationService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(RecommendationController.class)
class RecommendationControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private RecommendationService recommendationService;

    @Test
    void testRecommendPlainTextEndpoint() throws Exception {
        when(recommendationService.getRecommendation("Java, Spring", "Backend"))
                .thenReturn("Backend Developer");

        mockMvc.perform(get("/api/recommend")
                        .param("skills", "Java, Spring")
                        .param("interests", "Backend"))
                .andExpect(status().isOk())
                .andExpect(content().string("Backend Developer"));
    }

    @Test
    void testRecommendDetailsEndpoint() throws Exception {
        RecommendationResponse response = new RecommendationResponse("AI Engineer", "Python, PyTorch", "AI");
        when(recommendationService.getRecommendationDetails("Python, PyTorch", "AI"))
                .thenReturn(response);

        mockMvc.perform(get("/api/recommend/details")
                        .param("skills", "Python, PyTorch")
                        .param("interests", "AI"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.recommendedRole").value("AI Engineer"))
                .andExpect(jsonPath("$.skills").value("Python, PyTorch"))
                .andExpect(jsonPath("$.interests").value("AI"));
    }
}
