package com.tripfactory.workconnect.repository;

import com.tripfactory.workconnect.entity.Company;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.lang.NonNull;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface CompanyRepository extends JpaRepository<Company, UUID> {
    @NonNull
    Optional<Company> findById(@NonNull UUID id);
}
