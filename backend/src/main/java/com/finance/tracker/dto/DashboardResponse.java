package com.finance.tracker.dto;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

public record DashboardResponse(
        String yearMonth,
        BigDecimal totalIncome,
        BigDecimal totalExpenses,
        BigDecimal balance,
        BigDecimal totalBudgeted,
        BigDecimal totalSpentAgainstBudget,
        BigDecimal remainingBudget,
        List<BudgetResponse> budgets,
        Map<String, BigDecimal> expensesByCategory) {
}
