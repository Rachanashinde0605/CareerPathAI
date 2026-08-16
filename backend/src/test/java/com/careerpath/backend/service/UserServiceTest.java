package com.careerpath.backend.service;

import com.careerpath.backend.entity.User;
import com.careerpath.backend.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class UserServiceTest {

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private UserService userService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void testRegisterUser() {
        User user = new User("Alice", "alice@example.com", "secret123");
        when(userRepository.save(any(User.class))).thenReturn(user);

        User saved = userService.register(user);
        assertNotNull(saved);
        assertEquals("Alice", saved.getName());
        assertEquals("alice@example.com", saved.getEmail());
    }

    @Test
    void testLoginSuccess() {
        User user = new User("Alice", "alice@example.com", "secret123");
        when(userRepository.findByEmail("alice@example.com")).thenReturn(Optional.of(user));

        String result = userService.login("alice@example.com", "secret123");
        assertEquals("Login Successful", result);
    }

    @Test
    void testLoginInvalidPassword() {
        User user = new User("Alice", "alice@example.com", "secret123");
        when(userRepository.findByEmail("alice@example.com")).thenReturn(Optional.of(user));

        String result = userService.login("alice@example.com", "wrongpass");
        assertEquals("Invalid Email or Password", result);
    }

    @Test
    void testLoginUserNotFound() {
        when(userRepository.findByEmail("unknown@example.com")).thenReturn(Optional.empty());

        String result = userService.login("unknown@example.com", "secret123");
        assertEquals("Invalid Email or Password", result);
    }
}
