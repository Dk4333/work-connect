package com.tripfactory.workconnect.controller;

import com.tripfactory.workconnect.dto.AddCreditRequest;
import com.tripfactory.workconnect.dto.AddEmployeeRequest;
import com.tripfactory.workconnect.entity.User;
import com.tripfactory.workconnect.service.AdminService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*") // For development
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @PostMapping("/fix-credits")
    public ResponseEntity<String> fixCredits() {
        adminService.fixAllCompanyCredits();
        return ResponseEntity.ok("All companies updated to 450,000 credits");
    }

    @PostMapping("/add-credit")
    public ResponseEntity<User> addCredit(@RequestBody AddCreditRequest request) {
        return ResponseEntity.ok(adminService.addCreditToEmployee(request));
    }

    @PostMapping("/add-employee")
    public ResponseEntity<User> addEmployee(@RequestBody AddEmployeeRequest request) {
        return ResponseEntity.ok(adminService.addEmployee(request));
    }

    @GetMapping("/dashboard-stats")
    public ResponseEntity<com.tripfactory.workconnect.dto.DashboardStatsResponse> getDashboardStats(
            @RequestParam java.util.UUID companyId) {
        return ResponseEntity.ok(adminService.getDashboardStats(companyId));
    }

    @GetMapping("/employees")
    public ResponseEntity<java.util.List<com.tripfactory.workconnect.dto.EmployeeResponse>> getCompanyEmployees(
            @RequestParam java.util.UUID companyId) {
        return ResponseEntity.ok(adminService.getCompanyEmployees(companyId));
    }

    @GetMapping("/transactions")
    public ResponseEntity<java.util.List<com.tripfactory.workconnect.dto.TransactionResponse>> getCompanyTransactions(
            @RequestParam java.util.UUID companyId) {
        return ResponseEntity.ok(adminService.getCompanyTransactions(companyId));
    }
}
