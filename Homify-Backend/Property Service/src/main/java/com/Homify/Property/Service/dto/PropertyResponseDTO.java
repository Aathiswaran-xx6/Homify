package com.Homify.Property.Service.dto;

public class PropertyResponseDTO {

    private Long id;
    private String title;
    private String description;
    private String location;
    private Double pricePerDay;
    private Long ownerId;
    private Boolean available;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public Double getpricePerDay() { return pricePerDay; }
    public void setpricePerDay(Double pricePerDay) { this.pricePerDay = pricePerDay; }

    public Long getOwnerId() { return ownerId; }
    public void setOwnerId(Long ownerId) { this.ownerId = ownerId; }

    public Boolean getAvailable() { return available; }
    public void setAvailable(Boolean available) { this.available = available; }
}
