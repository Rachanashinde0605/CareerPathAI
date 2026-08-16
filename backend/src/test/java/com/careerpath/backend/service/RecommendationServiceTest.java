package com.careerpath.backend.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class RecommendationServiceTest {

    private RecommendationService recommendationService;

    @BeforeEach
    void setUp() {
        recommendationService = new RecommendationService();
    }

    @Test
    void testBackendDeveloperRecommendation() {
        String result = recommendationService.getRecommendation("Java, Spring Boot, SQL", "Backend engineering");
        assertEquals("Backend Developer", result);
    }

    @Test
    void testAIEngineerRecommendation() {
        String result = recommendationService.getRecommendation("Python, PyTorch", "AI, Deep Learning");
        assertEquals("AI Engineer", result);
    }

    @Test
    void testCloudEngineerRecommendation() {
        String result = recommendationService.getRecommendation("AWS, Docker", "DevOps, Cloud");
        assertEquals("Cloud Engineer", result);
    }

    @Test
    void testDataAnalystRecommendation() {
        String result = recommendationService.getRecommendation("SQL, Excel", "Business Intelligence");
        assertEquals("Data Analyst", result);
    }

    @Test
    void testDefaultSoftwareEngineerRecommendation() {
        String result = recommendationService.getRecommendation("C++, Git", "Problem Solving");
        assertEquals("Software Engineer", result);
    }

    @Test
    void testNullInputsFallbackSafely() {
        String result = recommendationService.getRecommendation(null, null);
        assertEquals("Software Engineer", result);
    }
}
