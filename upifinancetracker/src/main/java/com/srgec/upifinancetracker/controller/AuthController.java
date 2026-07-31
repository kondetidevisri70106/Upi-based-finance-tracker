package com.srgec.upifinancetracker.controller;

import com.srgec.upifinancetracker.dto.LoginRequest;
import com.srgec.upifinancetracker.model.User;
import com.srgec.upifinancetracker.service.UserService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin("*")
public class AuthController {
    private final UserService service;
    
    public AuthController(UserService service) {
        this.service = service;
    }
    
    @PostMapping("/login")
    public String login(@RequestBody LoginRequest loginRequest) throws Exception {
        return service.login(loginRequest.getEmail(), loginRequest.getPassword());
    }
    
    @PostMapping("/register")
    public User register(@RequestBody User user) throws Exception {
        return service.createUser(user);
    }
}