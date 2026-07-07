package com.Homify.Property.Service.service;

import com.Homify.Property.Service.dto.PropertyRequestDTO;
import com.Homify.Property.Service.dto.PropertyResponseDTO;
import com.Homify.Property.Service.dto.PropertyUpdateDTO;
import com.Homify.Property.Service.model.Property;

import java.util.List;

public interface PropertyService {

    PropertyResponseDTO createProperty(PropertyRequestDTO requestDTO, Long ownerId);

    List<PropertyResponseDTO> getAllProperties();

    PropertyResponseDTO getPropertyById(Long id);

    List<PropertyResponseDTO> getPropertiesByOwner(Long ownerId);

    void deleteProperty(Long id);

    PropertyResponseDTO updateProperty(Long id, PropertyUpdateDTO property);

    Property mapToEntity(PropertyRequestDTO dto);

    PropertyResponseDTO markAsBooked(Long id);
}
