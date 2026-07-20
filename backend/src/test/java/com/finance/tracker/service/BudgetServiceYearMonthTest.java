package com.finance.tracker.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import org.junit.jupiter.api.Test;
import org.springframework.web.server.ResponseStatusException;

class BudgetServiceYearMonthTest {

    @Test
    void resolveYearMonth_defaultsToCurrentWhenBlank() {
        String ym = BudgetService.resolveYearMonth("  ");
        assertEquals(java.time.YearMonth.now().toString(), ym);
    }

    @Test
    void resolveYearMonth_rejectsInvalidFormat() {
        assertThrows(ResponseStatusException.class, () -> BudgetService.resolveYearMonth("2026/07"));
    }
}
