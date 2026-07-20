package com.finance.tracker.dto;

import com.finance.tracker.domain.Category;
import java.math.BigDecimal;

public record BudgetResponse(
        Long id,
        Category category,
        BigDecimal limitAmount,
        String yearMonth,
        BigDecimal spent,
        BigDecimal remaining,
        double percentUsed,
        String status) {
}
