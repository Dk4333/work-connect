package com.tripfactory.workconnect.service;

import com.tripfactory.workconnect.dto.LoginRequest;
import com.tripfactory.workconnect.dto.SignupRequest;
import com.tripfactory.workconnect.entity.Company;
import com.tripfactory.workconnect.entity.User;
import com.tripfactory.workconnect.repository.CompanyRepository;
import com.tripfactory.workconnect.repository.UserRepository;
import jakarta.transaction.Transactional;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final CompanyRepository companyRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(UserRepository userRepository, CompanyRepository companyRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.companyRepository = companyRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public User signup(SignupRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        // Extract domain from email
        String email = request.getEmail();
        String domain = email.substring(email.indexOf("@") + 1);

        // Derive fullName from email (e.g., "alice" from "alice@example.com")
        String fullName = email.substring(0, email.indexOf("@"));

        // Create Company
        Company company = new Company();
        company.setName(request.getCompanyName());
        company.setDomain(domain);
        company.setTotalCreditPool(new java.math.BigDecimal("450000")); // Signup Bonus

        company = companyRepository.save(company);

        // Create Admin User
        User user = new User();
        user.setCompany(company);
        user.setFullName(fullName);
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(User.Role.ADMIN);

        return userRepository.save(user);
    }

    public User login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        return user;
    }
}
