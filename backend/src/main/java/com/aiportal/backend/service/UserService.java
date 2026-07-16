package com.aiportal.backend.service;

import com.aiportal.backend.entity.User;
import com.aiportal.backend.repository.UserRepository;
import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // Register
    public User registerUser(User user) {

        User existingUser = userRepository.findByEmail(user.getEmail());

        if (existingUser != null) {
            throw new RuntimeException("Email already exists!");
        }

        return userRepository.save(user);
    }

    // Login
    public User loginUser(String email, String password) {

        User user = userRepository.findByEmail(email);

        if (user == null) {
            throw new RuntimeException("User not found!");
        }

        if (!user.getPassword().equals(password)) {
            throw new RuntimeException("Invalid password!");
        }

        return user;
    }

    // Get by Email
    public User getUserByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    // Get by Id
    public User getUserById(@NonNull Long id) {
        return userRepository.findById(id).orElse(null);
    }

    // Get All
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // Delete
    public void deleteUser(@NonNull Long id) {
        userRepository.deleteById(id);
    }
}