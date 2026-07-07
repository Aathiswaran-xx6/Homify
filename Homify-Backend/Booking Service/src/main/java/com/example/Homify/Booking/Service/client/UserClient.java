package com.example.Homify.Booking.Service.client;

import com.example.Homify.Booking.Service.dto.UserResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Component
public class UserClient {

    private final RestTemplate restTemplate;

    @Value("${user.service.url}")
    private String userServiceUrl;

    public UserClient(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    public UserResponse getUser(Long id){
        return restTemplate.getForObject(
                userServiceUrl + "/users/" + id,
                UserResponse.class
        );
    }
}
