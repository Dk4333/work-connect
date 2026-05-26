package com.tripfactory.workconnect.repository;

import com.tripfactory.workconnect.entity.Property;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface PropertyRepository extends JpaRepository<Property, UUID> {
    boolean existsByName(String name);

    Property findByName(String name);
}
