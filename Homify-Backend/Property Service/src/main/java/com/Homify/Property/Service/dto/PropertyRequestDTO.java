package com.Homify.Property.Service.dto;

public class PropertyRequestDTO {

    private String title;
    private String description;
    private String location;
    private Double pricePerDay;
    private Boolean available;

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public Double getpricePerDay() { return pricePerDay; }
    public void setpricePerDay(Double pricePerDay) { this.pricePerDay = pricePerDay; }

    public Boolean getAvailable() { return available; }
    public void setAvailable(Boolean available) { this.available = available; }
}
