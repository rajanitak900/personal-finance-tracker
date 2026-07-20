package com.finance.tracker.dto;

import com.finance.tracker.domain.Category;
import com.finance.tracker.domain.TransactionType;
import java.math.BigDecimal;
import java.time.LocalDate;

public record TransactionResponse(
        Long id,
        TransactionType type,
        Category category,
        BigDecimal amount,
        String description,
        LocalDate date) {
}
