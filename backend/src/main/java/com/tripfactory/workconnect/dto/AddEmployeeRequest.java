package com.tripfactory.workconnect.dto;

import com.tripfactory.workconnect.entity.User;
import java.util.UUID;

public class AddEmployeeRequest {
    private UUID companyId;
    private String fullName;
    private String email;
    private String password;
    private String department;
    private User.Role role; // OPTIONAL, default EMPLOYEE
    private Integer kpiScore; // OPTIONAL, default 0

    public AddEmployeeRequest() {
    }

    public AddEmployeeRequest(UUID companyId, String fullName, String email, String password, String department,
            User.Role role, Integer kpiScore) {
        this.companyId = companyId;
        this.fullName = fullName;
        this.email = email;
        this.password = password;
        this.department = department;
        this.role = role;
        this.kpiScore = kpiScore;
    }

    public UUID getCompanyId() {
        return companyId;
    }

    public void setCompanyId(UUID companyId) {
        this.companyId = companyId;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public User.Role getRole() {
        return role;
    }

    public void setRole(User.Role role) {
        this.role = role;
    }

    public Integer getKpiScore() {
        return kpiScore;
    }

    public void setKpiScore(Integer kpiScore) {
        this.kpiScore = kpiScore;
    }
}
