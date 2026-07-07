package com.Homify.User.Service.dto;

import com.Homify.User.Service.model.Role;

public class UserRequestDTO {

    private String name;
    private String email;
    private String password;
    private String phone;
    private Role role;

    public UserRequestDTO() {}

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
        this.role = role;
    }

    public void setPhone(String phone) { this.phone = phone; }

    public String getPhone() { return phone; }
}
