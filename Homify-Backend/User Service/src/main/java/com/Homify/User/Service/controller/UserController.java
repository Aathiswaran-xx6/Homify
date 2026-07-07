package com.Homify.User.Service.controller;
import com.Homify.User.Service.dto.*;
import com.Homify.User.Service.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // ---------- AUTH ----------
//    @PostMapping("/register")
//    public String register(@RequestBody String body) {
//        return "RECEIVED: " + body;
//    }


    @PostMapping("/register")
    public UserResponseDTO register(@RequestBody UserRequestDTO request) {
        return userService.createUser(request);
    }

    @PostMapping("/login")
    public String login(@RequestBody LoginRequest request) {
        return userService.login(request);
    }

    @PostMapping("/forgot-password")
    public String forgotPassword(@RequestBody ForgotPasswordRequest request) {
        return userService.forgotPassword(request);
    }

    @PostMapping("/reset-password")
    public String resetPassword(@RequestBody ResetPasswordRequest request) {
        return userService.resetPassword(request);
    }


    @PostMapping("/change-password")
    public String changePassword(@RequestBody ChangePasswordRequest request) {
        return userService.changePassword(request);
    }

    // ---------- GET USERS ----------

    @GetMapping
    public List<UserResponseDTO> getAllUsers() {
        return userService.getAllUsers();
    }

    @GetMapping("/role/{role}")
    public List<UserResponseDTO> getUsersByRole(@PathVariable String role) {
        return userService.getUsersByRole(role);
    }

    @GetMapping("/{id}")
    public UserResponseDTO getUserById(@PathVariable Long id) {
        return userService.getUserById(id);
    }

    // ---------- UPDATE ----------

    @PutMapping("/{id}")
    public UserResponseDTO updateProfile(
            @PathVariable Long id,
            @RequestBody UpdateUserRequest request) {
        return userService.updateProfile(id, request);
    }

    // ---------- DELETE ----------

    @DeleteMapping("/{id}")
    public String deleteUser(@PathVariable Long id) {
        return userService.deleteUser(id);
    }

    @DeleteMapping("/owner/{id}")
    public String deleteOwner(@PathVariable Long id) {
        return userService.deleteOwner(id);
    }
}
