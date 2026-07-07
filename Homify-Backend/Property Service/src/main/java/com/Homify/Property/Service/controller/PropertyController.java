package com.Homify.Property.Service.controller;

import com.Homify.Property.Service.dto.PropertyRequestDTO;
import com.Homify.Property.Service.dto.PropertyResponseDTO;
import com.Homify.Property.Service.dto.PropertyUpdateDTO;
import com.Homify.Property.Service.service.PropertyService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/properties")
public class PropertyController {

    private final PropertyService propertyService;

    public PropertyController(PropertyService propertyService) {
        this.propertyService = propertyService;
    }

    @GetMapping("/{id}")
    public PropertyResponseDTO getProperty(@PathVariable Long id) {
        return propertyService.getPropertyById(id);
    }

    @PostMapping
    public PropertyResponseDTO createProperty(
            @RequestHeader("X-User-Id") Long userId,
            @RequestBody PropertyRequestDTO property) {

        return propertyService.createProperty(property, userId);
    }


    @PatchMapping("/{id}")
    public PropertyResponseDTO updateProperty(@PathVariable Long id,
                                              @Valid @RequestBody PropertyUpdateDTO property) {
        return propertyService.updateProperty(id, property);
    }

    @PutMapping("/{id}/book")
    public PropertyResponseDTO markAsBooked(@PathVariable Long id) {
        return propertyService.markAsBooked(id);
    }

    @GetMapping
    public List<PropertyResponseDTO> getAllProperties() {
        return propertyService.getAllProperties();
    }

    @GetMapping("/owner/{ownerId}")
    public List<PropertyResponseDTO> getPropertiesByOwner(@PathVariable Long ownerId) {
        return propertyService.getPropertiesByOwner(ownerId);
    }

    @DeleteMapping("/{id}")
    public void deleteProperty(@PathVariable Long id) {
        propertyService.deleteProperty(id);
    }
}
