package com.srgec.upifinancetracker.service;

import java.util.List;

import org.springframework.lang.NonNull;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.srgec.upifinancetracker.config.JwtService;
import com.srgec.upifinancetracker.exception.UserNotFoundException;
import com.srgec.upifinancetracker.model.User;
import com.srgec.upifinancetracker.repository.UserRepository;

@Service
public class UserService implements UserDetailsService {
    private final UserRepository repository;
    private final PasswordEncoder encoder;
    private final JwtService jwtService;

    public UserService(UserRepository repository, PasswordEncoder encoder, JwtService jwtService) {
        this.repository = repository;
        this.encoder = encoder;
        this.jwtService = jwtService;
    }

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        User user = repository.findByEmail(email);
        if (user == null) {
            throw new UsernameNotFoundException("User not found with email: " + email);
        }
        
        return org.springframework.security.core.userdetails.User
            .withUsername(user.getEmail())
            .password(user.getPassword())
            .authorities("USER")
            .build();
    }

    public List<User> getAllUsers() {
        return repository.findAll();
    }
    
    public String login(String email, String password) throws Exception {
        User user = repository.findByEmail(email);
        if (user == null) {
            throw new UserNotFoundException();
        }
        
        boolean matches = encoder.matches(password, user.getPassword());
        if (!matches) {
            throw new RuntimeException("Invalid Password");
        }
        return jwtService.generateToken(email);
    }

    public User createUser(User user) throws Exception {
        User existingUser = repository.findByEmail(user.getEmail());
        if (existingUser != null) {
            throw new Exception("User Already Exist");
        }
        
        String encodedPassword = encoder.encode(user.getPassword());
        user.setPassword(encodedPassword);
        return repository.save(user);
    }
    
    public String deleteUser(@NonNull Long id) {
        repository.deleteById(id);
        return "Deleted Successfully";
    }

    public User updateUser(Long id, User user) {
        user.setUserId(id);
        return repository.save(user);
    }
}