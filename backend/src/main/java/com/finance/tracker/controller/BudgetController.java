package com.finance.tracker.controller;

import com.finance.tracker.dto.BudgetRequest;
import com.finance.tracker.dto.BudgetResponse;
import com.finance.tracker.dto.DashboardResponse;
import com.finance.tracker.security.JwtAuthFilter;
import com.finance.tracker.service.BudgetService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class BudgetController {

    private final BudgetService budgetService;

    public BudgetController(BudgetService budgetService) {
        this.budgetService = budgetService;
    }

    @GetMapping("/budgets")
    public List<BudgetResponse> list(@RequestParam(required = false) String yearMonth) {
        return budgetService.list(JwtAuthFilter.currentUser(), yearMonth);
    }

    @PostMapping("/budgets")
    @ResponseStatus(HttpStatus.CREATED)
    public BudgetResponse upsert(@Valid @RequestBody BudgetRequest request) {
        return budgetService.upsert(JwtAuthFilter.currentUser(), request);
    }

    @DeleteMapping("/budgets/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        budgetService.delete(JwtAuthFilter.currentUser(), id);
    }

    @GetMapping("/dashboard")
    public DashboardResponse dashboard(@RequestParam(required = false) String yearMonth) {
        return budgetService.dashboard(JwtAuthFilter.currentUser(), yearMonth);
    }
}
