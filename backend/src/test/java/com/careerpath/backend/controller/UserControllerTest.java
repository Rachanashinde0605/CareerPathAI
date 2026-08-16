package com.careerpath.backend.controller;

import com.careerpath.backend.dto.UserLoginRequest;
import com.careerpath.backend.dto.UserRegisterRequest;
import com.careerpath.backend.dto.UserResponse;
import com.careerpath.backend.exception.DuplicateResourceException;
import com.careerpath.backend.exception.GlobalExceptionHandler;
import com.careerpath.backend.service.UserService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(UserController.class)
@Import(GlobalExceptionHandler.class)
class UserControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private UserService userService;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void testRegisterSuccess() throws Exception {
        UserRegisterRequest request = new UserRegisterRequest("John Doe", "john@example.com", "secret123");
        UserResponse response = new UserResponse(1L, "John Doe", "john@example.com");

        when(userService.register(any(UserRegisterRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.name").value("John Doe"))
                .andExpect(jsonPath("$.email").value("john@example.com"))
                .andExpect(jsonPath("$.password").doesNotExist());
    }

    @Test
    void testRegisterDuplicateEmailReturns409() throws Exception {
        UserRegisterRequest request = new UserRegisterRequest("John Doe", "john@example.com", "secret123");

        when(userService.register(any(UserRegisterRequest.class)))
                .thenThrow(new DuplicateResourceException("An account with email 'john@example.com' already exists."));

        mockMvc.perform(post("/api/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.status").value(409))
                .andExpect(jsonPath("$.error").value("Conflict"))
                .andExpect(jsonPath("$.message").value("An account with email 'john@example.com' already exists."));
    }

    @Test
    void testRegisterValidationFailureReturns400() throws Exception {
        UserRegisterRequest request = new UserRegisterRequest("", "invalid-email", "12");

        mockMvc.perform(post("/api/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.errors.name").exists())
                .andExpect(jsonPath("$.errors.email").exists())
                .andExpect(jsonPath("$.errors.password").exists());
    }

    @Test
    void testLoginSuccess() throws Exception {
        UserLoginRequest request = new UserLoginRequest("john@example.com", "secret123");

        when(userService.login(any(UserLoginRequest.class))).thenReturn("Login Successful");

        mockMvc.perform(post("/api/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(content().string("Login Successful"));
    }

    @Test
    void testLoginFailure() throws Exception {
        UserLoginRequest request = new UserLoginRequest("john@example.com", "wrong");

        when(userService.login(any(UserLoginRequest.class))).thenReturn("Invalid Email or Password");

        mockMvc.perform(post("/api/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isUnauthorized())
                .andExpect(content().string("Invalid Email or Password"));
    }

    @Test
    void testGetUserByEmailFound() throws Exception {
        UserResponse response = new UserResponse(1L, "John Doe", "john@example.com");

        when(userService.findUserResponseByEmail("john@example.com")).thenReturn(Optional.of(response));

        mockMvc.perform(get("/api/user/by-email").param("email", "john@example.com"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.name").value("John Doe"))
                .andExpect(jsonPath("$.password").doesNotExist());
    }

    @Test
    void testGetUserByEmailNotFound() throws Exception {
        when(userService.findUserResponseByEmail("missing@example.com")).thenReturn(Optional.empty());

        mockMvc.perform(get("/api/user/by-email").param("email", "missing@example.com"))
                .andExpect(status().isNotFound());
    }
}
