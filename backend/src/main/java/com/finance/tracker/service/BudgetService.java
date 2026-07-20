package com.finance.tracker.service;

import com.finance.tracker.domain.*;
import com.finance.tracker.dto.BudgetRequest;
import com.finance.tracker.dto.BudgetResponse;
import com.finance.tracker.dto.DashboardResponse;
import com.finance.tracker.repository.BudgetRepository;
import com.finance.tracker.repository.TransactionRepository;
import com.finance.tracker.util.BudgetCalculator;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.EnumMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class BudgetService {

    private final BudgetRepository budgets;
    private final TransactionRepository transactions;

    public BudgetService(BudgetRepository budgets, TransactionRepository transactions) {
        this.budgets = budgets;
        this.transactions = transactions;
    }

    @Transactional(readOnly = true)
    public List<BudgetResponse> list(UserAccount user, String yearMonth) {
        String ym = resolveYearMonth(yearMonth);
        Map<Category, BigDecimal> spent = spentByCategory(user, ym);
        return budgets.findByUserAndYearMonthOrderByCategoryAsc(user, ym).stream()
                .map(b -> toResponse(b, spent.getOrDefault(b.getCategory(), BigDecimal.ZERO)))
                .toList();
    }

    @Transactional
    public BudgetResponse upsert(UserAccount user, BudgetRequest request) {
        String ym = resolveYearMonth(request.yearMonth());
        Budget budget = budgets
                .findByUserAndCategoryAndYearMonth(user, request.category(), ym)
                .orElseGet(Budget::new);
        budget.setUser(user);
        budget.setCategory(request.category());
        budget.setLimitAmount(request.limitAmount());
        budget.setYearMonth(ym);
        Budget saved = budgets.save(budget);
        BigDecimal spent = spentByCategory(user, ym).getOrDefault(saved.getCategory(), BigDecimal.ZERO);
        return toResponse(saved, spent);
    }

    @Transactional
    public void delete(UserAccount user, Long id) {
        Budget budget = budgets.findByIdAndUser(id, user)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Budget not found"));
        budgets.delete(budget);
    }

    @Transactional(readOnly = true)
    public DashboardResponse dashboard(UserAccount user, String yearMonth) {
        String ym = resolveYearMonth(yearMonth);
        YearMonth parsed = YearMonth.parse(ym);
        LocalDate start = parsed.atDay(1);
        LocalDate end = parsed.atEndOfMonth();

        List<Transaction> monthTx = transactions.findByUserAndDateBetween(user, start, end);
        BigDecimal income = BigDecimal.ZERO;
        BigDecimal expenses = BigDecimal.ZERO;
        Map<String, BigDecimal> byCategory = new LinkedHashMap<>();

        for (Transaction tx : monthTx) {
            if (tx.getType() == TransactionType.INCOME) {
                income = income.add(tx.getAmount());
            } else {
                expenses = expenses.add(tx.getAmount());
                byCategory.merge(tx.getCategory().name(), tx.getAmount(), BigDecimal::add);
            }
        }

        Map<Category, BigDecimal> spentMap = spentByCategory(user, ym);
        List<BudgetResponse> budgetRows = budgets.findByUserAndYearMonthOrderByCategoryAsc(user, ym).stream()
                .map(b -> toResponse(b, spentMap.getOrDefault(b.getCategory(), BigDecimal.ZERO)))
                .toList();

        BigDecimal totalBudgeted = budgetRows.stream()
                .map(BudgetResponse::limitAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        BigDecimal totalSpentAgainstBudget = budgetRows.stream()
                .map(BudgetResponse::spent)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return new DashboardResponse(
                ym,
                income,
                expenses,
                income.subtract(expenses),
                totalBudgeted,
                totalSpentAgainstBudget,
                BudgetCalculator.remaining(totalBudgeted, totalSpentAgainstBudget),
                budgetRows,
                byCategory);
    }

    private Map<Category, BigDecimal> spentByCategory(UserAccount user, String yearMonth) {
        YearMonth parsed = YearMonth.parse(yearMonth);
        List<Transaction> monthTx =
                transactions.findByUserAndDateBetween(user, parsed.atDay(1), parsed.atEndOfMonth());
        Map<Category, BigDecimal> map = new EnumMap<>(Category.class);
        for (Transaction tx : monthTx) {
            if (tx.getType() == TransactionType.EXPENSE) {
                map.merge(tx.getCategory(), tx.getAmount(), BigDecimal::add);
            }
        }
        return map;
    }

    private BudgetResponse toResponse(Budget budget, BigDecimal spent) {
        double percent = BudgetCalculator.percentUsed(spent, budget.getLimitAmount());
        return new BudgetResponse(
                budget.getId(),
                budget.getCategory(),
                budget.getLimitAmount(),
                budget.getYearMonth(),
                spent,
                BudgetCalculator.remaining(budget.getLimitAmount(), spent),
                percent,
                BudgetCalculator.status(percent));
    }

    static String resolveYearMonth(String yearMonth) {
        if (yearMonth == null || yearMonth.isBlank()) {
            return YearMonth.now().toString();
        }
        try {
            return YearMonth.parse(yearMonth.trim()).toString();
        } catch (Exception ex) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "yearMonth must be YYYY-MM");
        }
    }
}
