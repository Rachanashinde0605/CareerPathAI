package com.careerpath.backend.service;

import com.careerpath.backend.dto.UserLoginRequest;
import com.careerpath.backend.dto.UserRegisterRequest;
import com.careerpath.backend.dto.UserResponse;
import com.careerpath.backend.entity.User;
import com.careerpath.backend.exception.DuplicateResourceException;
import com.careerpath.backend.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    /**
     * Registers a new user with email uniqueness check.
     */
    @Transactional
    public UserResponse register(UserRegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("An account with email '" + request.getEmail() + "' already exists.");
        }
        User user = new User(request.getName(), request.getEmail(), request.getPassword());
        User saved = userRepository.save(user);
        return UserResponse.fromEntity(saved);
    }

    /**
     * Legacy registration support accepting entity directly.
     */
    @Transactional
    public User register(User user) {
        if (userRepository.existsByEmail(user.getEmail())) {
            throw new DuplicateResourceException("An account with email '" + user.getEmail() + "' already exists.");
        }
        return userRepository.save(user);
    }

    /**
     * Authenticates user with email and password.
     * Returns "Login Successful" or "Invalid Email or Password" to maintain exact API contract.
     */
    @Transactional(readOnly = true)
    public String login(UserLoginRequest request) {
        if (request == null || request.getEmail() == null || request.getPassword() == null) {
            return "Invalid Email or Password";
        }
        return login(request.getEmail(), request.getPassword());
    }

    /**
     * Authenticates user with email and password parameters.
     */
    @Transactional(readOnly = true)
    public String login(String email, String password) {
        if (email == null || password == null) {
            return "Invalid Email or Password";
        }
        Optional<User> existingUser = userRepository.findByEmail(email);
        if (existingUser.isPresent() && existingUser.get().getPassword().equals(password)) {
            return "Login Successful";
        }
        return "Invalid Email or Password";
    }

    /**
     * Finds user by email and returns clean UserResponse.
     */
    @Transactional(readOnly = true)
    public Optional<UserResponse> findUserResponseByEmail(String email) {
        return userRepository.findByEmail(email).map(UserResponse::fromEntity);
    }

    /**
     * Finds user entity by email.
     */
    @Transactional(readOnly = true)
    public Optional<User> findByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    /**
     * Finds user entity by ID.
     */
    @Transactional(readOnly = true)
    public Optional<User> findById(Long id) {
        return userRepository.findById(id);
    }
}
