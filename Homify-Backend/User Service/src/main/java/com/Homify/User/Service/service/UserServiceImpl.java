package com.Homify.User.Service.service;

import com.Homify.User.Service.dto.*;
import com.Homify.User.Service.exception.UserNotFoundException;
import com.Homify.User.Service.model.Role;
import com.Homify.User.Service.model.User;
import com.Homify.User.Service.repository.UserRepository;
import com.Homify.User.Service.util.JwtUtil;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;
    private final EmailService emailService;
    private final JwtUtil jwtUtil;
    public UserServiceImpl(UserRepository userRepository,
                           BCryptPasswordEncoder passwordEncoder,EmailService emailService,JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.emailService = emailService;
        this.jwtUtil = jwtUtil;
    }
    // ---------- COMMON MAPPER ----------

    private UserResponseDTO mapToDTO(User user) {
        UserResponseDTO dto = new UserResponseDTO();
        dto.setId(user.getId());
        dto.setName(user.getName());
        dto.setEmail(user.getEmail());
        dto.setRole(user.getRole());
        return dto;
    }

    // ---------- CREATE ----------

    @Override
    public UserResponseDTO createUser(UserRequestDTO request) {
        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(
                passwordEncoder.encode(request.getPassword())
        );
        user.setPhone(request.getPhone());
        user.setRole(request.getRole());

        return mapToDTO(userRepository.save(user));
    }

    // ---------- LOGIN ----------

    @Override
    public String login(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail());

        if (user == null || !passwordEncoder.matches(
                request.getPassword(),
                user.getPassword())) {
            throw new RuntimeException("Invalid login");
        }

        return jwtUtil.generateToken(
                user.getId(),
                user.getRole().name()
        );
    }

    // ---------- FORGOT PASSWORD (TEMP) ----------

    @Override
    public String forgotPassword(ForgotPasswordRequest request) {

        User user = userRepository.findByEmail(request.getEmail());

        if (user == null) {
            throw new RuntimeException("User not found");
        }

        // generate 6 digit OTP
        String otp = String.valueOf(
                (int)(Math.random() * 900000) + 100000
        );

        user.setResetOtp(otp);

        // expiry = current time + 5 minutes
        user.setOtpExpiry(System.currentTimeMillis() + 5 * 60 * 1000);

        userRepository.save(user);

        emailService.sendOtpEmail(user.getEmail(), otp);

        System.out.println("OTP: " + otp);

        return "OTP sent to email";
    }

    // ---------- CHANGE PASSWORD ----------

    @Override
    public String resetPassword(ResetPasswordRequest request) {

        User user = userRepository.findByEmail(request.getEmail());

        if (user == null) {
            throw new RuntimeException("User not found");
        }

        if (user.getResetOtp() == null ||
                !user.getResetOtp().equals(request.getOtp())) {

            throw new RuntimeException("Invalid OTP");
        }

        if (System.currentTimeMillis() > user.getOtpExpiry()) {
            throw new RuntimeException("OTP expired");
        }

        // update password (HASHED)
        user.setPassword(
                passwordEncoder.encode(request.getNewPassword())
        );

        // clear OTP
        user.setResetOtp(null);
        user.setOtpExpiry(null);

        userRepository.save(user);

        return "Password reset successful";
    }

    @Override
    public String changePassword(ChangePasswordRequest request) {

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        if (!passwordEncoder.matches(
                request.getOldPassword(),
                user.getPassword())) {

            throw new RuntimeException("Old password incorrect");
        }

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);

        return "Password changed successfully";
    }


    // ---------- GET ----------

    @Override
    public UserResponseDTO getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new UserNotFoundException("User not found " + id));

        return mapToDTO(user);
    }

    @Override
    public List<UserResponseDTO> getAllUsers() {
        return userRepository.findAll()
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<UserResponseDTO> getUsersByRole(String role) {

        Role userRole;

        try {
            userRole = Role.valueOf(role.toUpperCase());
        } catch (Exception e) {
            throw new RuntimeException("Invalid role");
        }

        return userRepository.findByRole(userRole)
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    // ---------- UPDATE ----------

    @Override
    public UserResponseDTO updateProfile(Long id, UpdateUserRequest request) {

        User user = userRepository.findById(id)
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        user.setName(request.getName());
        user.setPhone(request.getPhone());

        return mapToDTO(userRepository.save(user));
    }

    // ---------- DELETE ----------

    @Override
    public String deleteUser(Long id) {

        User user = userRepository.findById(id)
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        userRepository.delete(user);

        return "User deleted";
    }

    @Override
    public String deleteOwner(Long id) {

        User user = userRepository.findById(id)
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        if (user.getRole() != Role.OWNER) {
            throw new RuntimeException("User is not owner");
        }

        userRepository.delete(user);

        return "Owner deleted";
    }
}
