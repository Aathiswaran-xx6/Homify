package com.example.Homify.Booking.Service.client;

import com.example.Homify.Booking.Service.dto.PropertyResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.util.Arrays;
import java.util.List;

@Component
public class PropertyClient {

    private final RestTemplate restTemplate;

    @Value("${property.service.url}")
    private String propertyServiceUrl;

    public PropertyClient(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    public PropertyResponse getProperty(Long id){
        return restTemplate.getForObject(
                propertyServiceUrl + "/properties/" + id,
                PropertyResponse.class
        );
    }

    public List<PropertyResponse> getPropertiesByOwner(Long ownerId) {

        PropertyResponse[] response = restTemplate.getForObject(
                propertyServiceUrl + "/properties/owner/" + ownerId,
                PropertyResponse[].class
        );

        return response == null ? List.of() : Arrays.asList(response);
    }

    public void markPropertyAsBooked(Long id) {
        restTemplate.put(propertyServiceUrl + "/properties/" + id + "/book", null);
    }

}
