package com.finance.tracker.util;

import java.math.BigDecimal;
import java.math.RoundingMode;

/**
 * Pure helpers for budget status — unit-tested core logic.
 * AI-assisted: initial formula draft refined manually for edge cases (zero limit).
 */
public final class BudgetCalculator {

    private BudgetCalculator() {
    }

    public static double percentUsed(BigDecimal spent, BigDecimal limit) {
        if (limit == null || limit.compareTo(BigDecimal.ZERO) <= 0) {
            return spent != null && spent.compareTo(BigDecimal.ZERO) > 0 ? 100.0 : 0.0;
        }
        BigDecimal safeSpent = spent == null ? BigDecimal.ZERO : spent;
        return safeSpent
                .multiply(BigDecimal.valueOf(100))
                .divide(limit, 2, RoundingMode.HALF_UP)
                .doubleValue();
    }

    public static String status(double percentUsed) {
        if (percentUsed >= 100.0) {
            return "OVER";
        }
        if (percentUsed >= 80.0) {
            return "WARN";
        }
        return "OK";
    }

    public static BigDecimal remaining(BigDecimal limit, BigDecimal spent) {
        BigDecimal safeLimit = limit == null ? BigDecimal.ZERO : limit;
        BigDecimal safeSpent = spent == null ? BigDecimal.ZERO : spent;
        return safeLimit.subtract(safeSpent);
    }
}
