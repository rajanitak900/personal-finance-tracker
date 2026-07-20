package com.finance.tracker.util;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.math.BigDecimal;
import org.junit.jupiter.api.Test;

class BudgetCalculatorTest {

    @Test
    void percentUsed_computesRoundedPercentage() {
        double pct = BudgetCalculator.percentUsed(new BigDecimal("80.00"), new BigDecimal("100.00"));
        assertEquals(80.0, pct);
    }

    @Test
    void status_marksWarnAndOver() {
        assertEquals("OK", BudgetCalculator.status(50));
        assertEquals("WARN", BudgetCalculator.status(85));
        assertEquals("OVER", BudgetCalculator.status(100));
    }

    @Test
    void remaining_subtractsSpentFromLimit() {
        assertEquals(
                new BigDecimal("25.50"),
                BudgetCalculator.remaining(new BigDecimal("100.00"), new BigDecimal("74.50")));
    }

    @Test
    void percentUsed_handlesZeroLimit() {
        assertEquals(0.0, BudgetCalculator.percentUsed(BigDecimal.ZERO, BigDecimal.ZERO));
        assertEquals(100.0, BudgetCalculator.percentUsed(new BigDecimal("10"), BigDecimal.ZERO));
    }
}
