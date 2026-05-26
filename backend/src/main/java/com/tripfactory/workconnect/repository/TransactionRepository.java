package com.tripfactory.workconnect.repository;

import com.tripfactory.workconnect.entity.Company;
import com.tripfactory.workconnect.entity.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, UUID> {
    java.util.List<Transaction> findByCompanyOrderByCreatedAtDesc(Company company);

    java.util.List<Transaction> findByUserOrderByCreatedAtDesc(com.tripfactory.workconnect.entity.User user);
}
