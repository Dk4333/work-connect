package com.tripfactory.workconnect.service;

import java.math.BigDecimal;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.tripfactory.workconnect.dto.AddCreditRequest;
import com.tripfactory.workconnect.dto.AddEmployeeRequest;
import com.tripfactory.workconnect.entity.Company;
import com.tripfactory.workconnect.entity.Transaction;
import com.tripfactory.workconnect.entity.User;
import com.tripfactory.workconnect.repository.CompanyRepository;
import com.tripfactory.workconnect.repository.TransactionRepository;
import com.tripfactory.workconnect.repository.UserRepository;

import jakarta.transaction.Transactional;

@Service
public class AdminService {

    private final CompanyRepository companyRepository;
    private final UserRepository userRepository;
    private final TransactionRepository transactionRepository;
    private final PasswordEncoder passwordEncoder;

    private final com.tripfactory.workconnect.repository.BookingRepository bookingRepository;

    public AdminService(CompanyRepository companyRepository, UserRepository userRepository,
            TransactionRepository transactionRepository, PasswordEncoder passwordEncoder,
            com.tripfactory.workconnect.repository.BookingRepository bookingRepository) {
        this.companyRepository = companyRepository;
        this.userRepository = userRepository;
        this.transactionRepository = transactionRepository;
        this.passwordEncoder = passwordEncoder;
        this.bookingRepository = bookingRepository;
    }

    @Transactional
    public User addCreditToEmployee(AddCreditRequest request) {
        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Company company = user.getCompany();
        BigDecimal amount = request.getAmount();

        if (company.getTotalCreditPool().compareTo(amount) < 0) {
            throw new RuntimeException("Insufficient company credits");
        }

        // Deduct from Company
        company.setTotalCreditPool(company.getTotalCreditPool().subtract(amount));
        companyRepository.save(company);

        // Add to User
        user.setWalletBalance(user.getWalletBalance().add(amount));
        user = userRepository.save(user);

        // Record Transaction
        Transaction transaction = new Transaction();
        transaction.setCompany(company);
        transaction.setUser(user);
        transaction.setAmount(amount);
        transaction.setType(Transaction.Type.CREDIT_ALLOCATION);
        transaction.setDescription(request.getDescription());

        transactionRepository.save(transaction);

        return user;
    }

    @Transactional
    public User addEmployee(AddEmployeeRequest request) {
        Company company = companyRepository.findById(request.getCompanyId())
                .orElseThrow(() -> new RuntimeException("Company not found"));

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("User with email already exists");
        }

        User user = new User();
        user.setCompany(company);
        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setDepartment(request.getDepartment());
        user.setRole(request.getRole() != null ? request.getRole() : User.Role.EMPLOYEE);
        // Set initial KPI Score (default to 0 if null)
        user.setKpiScore(request.getKpiScore() != null ? request.getKpiScore() : 0);
        user.setWalletBalance(java.math.BigDecimal.ZERO);

        return userRepository.save(user);
    }

    public com.tripfactory.workconnect.dto.DashboardStatsResponse getDashboardStats(java.util.UUID companyId) {
        Company company = companyRepository.findById(companyId)
                .orElseThrow(() -> new RuntimeException("Company not found"));

        long totalEmployees = userRepository.countByCompany(company);
        long activeTravellers = bookingRepository.countActiveTravellers(company, java.time.LocalDate.now());

        // Setup initial distributed value
        BigDecimal creditsDistributed = BigDecimal.ZERO;
        java.util.List<Transaction> transactions = transactionRepository.findByCompanyOrderByCreatedAtDesc(company);

        for (Transaction t : transactions) {
            if (t.getType() == Transaction.Type.CREDIT_ALLOCATION) {
                creditsDistributed = creditsDistributed.add(t.getAmount());
            }
        }

        return new com.tripfactory.workconnect.dto.DashboardStatsResponse(
                totalEmployees,
                activeTravellers,
                creditsDistributed,
                company.getTotalCreditPool());
    }

    public java.util.List<com.tripfactory.workconnect.dto.EmployeeResponse> getCompanyEmployees(
            java.util.UUID companyId) {
        Company company = companyRepository.findById(companyId)
                .orElseThrow(() -> new RuntimeException("Company not found"));
        java.util.List<User> users = userRepository.findByCompany(company);
        return users.stream().map(u -> new com.tripfactory.workconnect.dto.EmployeeResponse(
                u.getId(),
                u.getFullName(),
                u.getEmail(),
                u.getDepartment(),
                u.getKpiScore(),
                u.getWalletBalance(),
                u.getRole().toString())).collect(java.util.stream.Collectors.toList());
    }

    public java.util.List<com.tripfactory.workconnect.dto.TransactionResponse> getCompanyTransactions(
            java.util.UUID companyId) {
        Company company = companyRepository.findById(companyId)
                .orElseThrow(() -> new RuntimeException("Company not found"));
        java.util.List<Transaction> transactions = transactionRepository.findByCompanyOrderByCreatedAtDesc(company);
        return transactions.stream().map(t -> new com.tripfactory.workconnect.dto.TransactionResponse(
                t.getId(),
                t.getUser().getFullName(),
                t.getDescription(),
                t.getAmount(),
                t.getCreatedAt(),
                "Completed", // Status placeholder
                t.getType().toString())).collect(java.util.stream.Collectors.toList());
    }

    public void fixAllCompanyCredits() {
        java.util.List<Company> companies = companyRepository.findAll();
        for (Company company : companies) {
            company.setTotalCreditPool(new java.math.BigDecimal("450000"));
            companyRepository.save(company);
        }
    }
}
