package com.tripfactory.workconnect.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "companies")
public class Company {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, unique = true, length = 100)
    private String domain;

    @Column(name = "total_credit_pool", precision = 10, scale = 2)
    private BigDecimal totalCreditPool = BigDecimal.ZERO;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    public Company() {
    }

    public Company(UUID id, String name, String domain, BigDecimal totalCreditPool, LocalDateTime createdAt) {
        this.id = id;
        this.name = name;
        this.domain = domain;
        this.totalCreditPool = totalCreditPool != null ? totalCreditPool : BigDecimal.ZERO;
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

    public String getDomain() {
        return domain;
    }

    public void setDomain(String domain) {
        this.domain = domain;
    }

    public BigDecimal getTotalCreditPool() {
        return totalCreditPool;
    }

    public void setTotalCreditPool(BigDecimal totalCreditPool) {
        this.totalCreditPool = totalCreditPool;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
