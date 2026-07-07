package com.Homify.User.Service.repository;

import com.Homify.User.Service.model.Role;
import com.Homify.User.Service.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface UserRepository extends JpaRepository<User, Long> {

    User findByEmail(String email);

    List<User> findByRole(Role role);
}
