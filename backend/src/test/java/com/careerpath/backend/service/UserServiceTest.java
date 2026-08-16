package com.careerpath.backend.service;

import com.careerpath.backend.dto.UserLoginRequest;
import com.careerpath.backend.dto.UserRegisterRequest;
import com.careerpath.backend.dto.UserResponse;
import com.careerpath.backend.entity.User;
import com.careerpath.backend.exception.DuplicateResourceException;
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
    void testRegisterUserDtoSuccess() {
        UserRegisterRequest request = new UserRegisterRequest("Alice", "alice@example.com", "secret123");
        User user = new User("Alice", "alice@example.com", "secret123");
        user.setId(1L);

        when(userRepository.existsByEmail("alice@example.com")).thenReturn(false);
        when(userRepository.save(any(User.class))).thenReturn(user);

        UserResponse response = userService.register(request);
        assertNotNull(response);
        assertEquals(1L, response.getId());
        assertEquals("Alice", response.getName());
        assertEquals("alice@example.com", response.getEmail());
    }

    @Test
    void testRegisterUserDuplicateEmailThrowsException() {
        UserRegisterRequest request = new UserRegisterRequest("Alice", "alice@example.com", "secret123");
        when(userRepository.existsByEmail("alice@example.com")).thenReturn(true);

        assertThrows(DuplicateResourceException.class, () -> userService.register(request));
        verify(userRepository, never()).save(any());
    }

    @Test
    void testLoginWithDtoSuccess() {
        User user = new User("Alice", "alice@example.com", "secret123");
        when(userRepository.findByEmail("alice@example.com")).thenReturn(Optional.of(user));

        UserLoginRequest request = new UserLoginRequest("alice@example.com", "secret123");
        String result = userService.login(request);
        assertEquals("Login Successful", result);
    }

    @Test
    void testLoginInvalidPassword() {
        User user = new User("Alice", "alice@example.com", "secret123");
        when(userRepository.findByEmail("alice@example.com")).thenReturn(Optional.of(user));

        UserLoginRequest request = new UserLoginRequest("alice@example.com", "wrongpass");
        String result = userService.login(request);
        assertEquals("Invalid Email or Password", result);
    }

    @Test
    void testLoginUserNotFound() {
        when(userRepository.findByEmail("unknown@example.com")).thenReturn(Optional.empty());

        UserLoginRequest request = new UserLoginRequest("unknown@example.com", "secret123");
        String result = userService.login(request);
        assertEquals("Invalid Email or Password", result);
    }

    @Test
    void testFindUserResponseByEmail() {
        User user = new User("Bob", "bob@example.com", "pass");
        user.setId(2L);
        when(userRepository.findByEmail("bob@example.com")).thenReturn(Optional.of(user));

        Optional<UserResponse> response = userService.findUserResponseByEmail("bob@example.com");
        assertTrue(response.isPresent());
        assertEquals("Bob", response.get().getName());
        assertEquals(2L, response.get().getId());
    }
}
