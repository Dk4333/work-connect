package com.tripfactory.workconnect.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "properties")
public class Property {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String location;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "image_url", columnDefinition = "TEXT")
    private String imageUrl;

    @Column(name = "price_per_night", nullable = false, precision = 10, scale = 2)
    private BigDecimal pricePerNight;

    @Column(name = "work_score", precision = 3, scale = 1)
    private BigDecimal workScore;

    @Column(name = "wifi_speed_mbps")
    private Integer wifiSpeedMbps;

    @Column(name = "has_power_backup")
    private Boolean hasPowerBackup = false;

    @org.hibernate.annotations.JdbcTypeCode(org.hibernate.type.SqlTypes.JSON)
    @Column(name = "tech_amenities", columnDefinition = "jsonb")
    private String techAmenities;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    public Property() {
    }

    public Property(UUID id, String name, String location, String description, String imageUrl,
            BigDecimal pricePerNight, BigDecimal workScore, Integer wifiSpeedMbps, Boolean hasPowerBackup,
            String techAmenities, LocalDateTime createdAt) {
        this.id = id;
        this.name = name;
        this.location = location;
        this.description = description;
        this.imageUrl = imageUrl;
        this.pricePerNight = pricePerNight;
        this.workScore = workScore;
        this.wifiSpeedMbps = wifiSpeedMbps;
        this.hasPowerBackup = hasPowerBackup != null ? hasPowerBackup : false;
        this.techAmenities = techAmenities;
        this.createdAt = createdAt;
    }

    public UUID getId() {
        return id;
    }

    public void setId(UUID id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public BigDecimal getPricePerNight() {
        return pricePerNight;
    }

    public void setPricePerNight(BigDecimal pricePerNight) {
        this.pricePerNight = pricePerNight;
    }

    public BigDecimal getWorkScore() {
        return workScore;
    }

    public void setWorkScore(BigDecimal workScore) {
        this.workScore = workScore;
    }

    public Integer getWifiSpeedMbps() {
        return wifiSpeedMbps;
    }

    public void setWifiSpeedMbps(Integer wifiSpeedMbps) {
        this.wifiSpeedMbps = wifiSpeedMbps;
    }

    public Boolean getHasPowerBackup() {
        return hasPowerBackup;
    }

    public void setHasPowerBackup(Boolean hasPowerBackup) {
        this.hasPowerBackup = hasPowerBackup;
    }

    public String getTechAmenities() {
        return techAmenities;
    }

    public void setTechAmenities(String techAmenities) {
        this.techAmenities = techAmenities;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
