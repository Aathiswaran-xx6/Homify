package com.Homify.User.Service.service;

import com.Homify.User.Service.dto.*;

import java.util.List;

public interface UserService {

    // ---------- AUTH ----------

    UserResponseDTO createUser(UserRequestDTO request);

    String login(LoginRequest request);

    String forgotPassword(ForgotPasswordRequest request);

    String resetPassword(ResetPasswordRequest request);

    String changePassword(ChangePasswordRequest request);

    // ---------- GET USERS ----------

    UserResponseDTO getUserById(Long id);

    List<UserResponseDTO> getAllUsers();

    List<UserResponseDTO> getUsersByRole(String role);


    // ---------- UPDATE ----------

    UserResponseDTO updateProfile(Long id, UpdateUserRequest request);

    // ---------- DELETE ----------

    String deleteUser(Long id);

    String deleteOwner(Long id);
}
