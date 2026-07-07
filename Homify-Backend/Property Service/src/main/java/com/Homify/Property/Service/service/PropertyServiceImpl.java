package com.Homify.Property.Service.service;

import com.Homify.Property.Service.client.UserClient;
import com.Homify.Property.Service.dto.PropertyRequestDTO;
import com.Homify.Property.Service.dto.PropertyResponseDTO;
import com.Homify.Property.Service.dto.PropertyUpdateDTO;
import com.Homify.Property.Service.dto.UserResponse;
import com.Homify.Property.Service.model.Property;
import com.Homify.Property.Service.repository.PropertyRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class PropertyServiceImpl implements PropertyService {

    private final PropertyRepository propertyRepository;
    private final UserClient userClient;

    public PropertyServiceImpl(PropertyRepository propertyRepository,UserClient userClient) {
        this.propertyRepository = propertyRepository;
        this.userClient = userClient;
    }

    @Override
    public PropertyResponseDTO createProperty(PropertyRequestDTO requestDTO, Long ownerId) {

        UserResponse user = userClient.getUser(ownerId);

        if (user == null) {
            throw new RuntimeException("User not found");
        }

        Property property = mapToEntity(requestDTO);
        property.setOwnerId(ownerId);

        Property saved = propertyRepository.save(property);

        return mapToResponseDTO(saved);
    }


    @Override
    public List<PropertyResponseDTO> getAllProperties() {

        List<Property> properties = propertyRepository.findAll();

        List<PropertyResponseDTO> responseList = new ArrayList<>();

        for (Property property : properties) {
            responseList.add(mapToResponseDTO(property));
        }

        return responseList;
    }

    @Override
    public PropertyResponseDTO getPropertyById(Long id) {

        Property property = propertyRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Property not found with id " + id));

        return mapToResponseDTO(property);
    }

    @Override
    public PropertyResponseDTO markAsBooked(Long id){

        Property property =
                propertyRepository.findById(id)
                        .orElseThrow(() -> new RuntimeException("Property not found"));

        property.setAvailable(false);

        Property saved = propertyRepository.save(property);

        PropertyResponseDTO response = new PropertyResponseDTO();
        response.setId(saved.getId());
        response.setTitle(saved.getTitle());
        response.setAvailable(saved.getAvailable());

        return response;
    }

    @Override
    public List<PropertyResponseDTO> getPropertiesByOwner(Long ownerId) {

        List<Property> properties = propertyRepository.findByOwnerId(ownerId);

        List<PropertyResponseDTO> responseList = new ArrayList<>();

        for (Property property : properties) {
            responseList.add(mapToResponseDTO(property));
        }

        return responseList;
    }

    @Override
    public PropertyResponseDTO updateProperty(Long id, PropertyUpdateDTO dto) {

        Property property = propertyRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Property not found"));

        if (dto.getTitle() != null)
            property.setTitle(dto.getTitle());

        if (dto.getDescription() != null)
            property.setDescription(dto.getDescription());

        if (dto.getLocation() != null)
            property.setLocation(dto.getLocation());

        if (dto.getpricePerDay() != null)
            property.setpricePerDay(dto.getpricePerDay());

        if (dto.getAvailable() != null)
            property.setAvailable(dto.getAvailable());

        Property saved = propertyRepository.save(property);

        return mapToResponseDTO(saved);
    }


    @Override
    public void deleteProperty(Long id) {
        propertyRepository.deleteById(id);
    }

    @Override
    public Property mapToEntity(PropertyRequestDTO dto) {
        Property property = new Property();
        property.setTitle(dto.getTitle());
        property.setDescription(dto.getDescription());
        property.setLocation(dto.getLocation());
        property.setpricePerDay(dto.getpricePerDay());
        property.setAvailable(dto.getAvailable());

        return property;
    }

    private PropertyResponseDTO mapToResponseDTO(Property property) {

        PropertyResponseDTO dto = new PropertyResponseDTO();
        dto.setId(property.getId());
        dto.setTitle(property.getTitle());
        dto.setDescription(property.getDescription());
        dto.setLocation(property.getLocation());
        dto.setpricePerDay(property.getpricePerDay());
        dto.setOwnerId(property.getOwnerId());
        dto.setAvailable(property.getAvailable());

        return dto;
    }

}
