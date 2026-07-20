package com.finance.tracker.config;

import com.finance.tracker.domain.*;
import com.finance.tracker.repository.BudgetRepository;
import com.finance.tracker.repository.TransactionRepository;
import com.finance.tracker.repository.UserAccountRepository;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedDemoUser(
            UserAccountRepository users,
            TransactionRepository transactions,
            BudgetRepository budgets,
            PasswordEncoder encoder) {
        return args -> {
            if (users.existsByEmailIgnoreCase("demo@finance.app")) {
                return;
            }
            UserAccount demo = new UserAccount();
            demo.setEmail("demo@finance.app");
            demo.setDisplayName("Demo User");
            demo.setPasswordHash(encoder.encode("demo1234"));
            users.save(demo);

            String ym = YearMonth.now().toString();
            LocalDate today = LocalDate.now();

            seedTx(transactions, demo, TransactionType.INCOME, Category.SALARY, "3200.00", "Monthly salary", today.withDayOfMonth(1));
            seedTx(transactions, demo, TransactionType.EXPENSE, Category.FOOD, "45.50", "Grocery run", today.minusDays(2));
            seedTx(transactions, demo, TransactionType.EXPENSE, Category.TRANSPORT, "18.00", "Metro card", today.minusDays(1));
            seedTx(transactions, demo, TransactionType.EXPENSE, Category.ENTERTAINMENT, "32.00", "Movie night", today);

            seedBudget(budgets, demo, Category.FOOD, "400.00", ym);
            seedBudget(budgets, demo, Category.TRANSPORT, "150.00", ym);
            seedBudget(budgets, demo, Category.ENTERTAINMENT, "200.00", ym);
        };
    }

    private static void seedTx(
            TransactionRepository repo,
            UserAccount user,
            TransactionType type,
            Category category,
            String amount,
            String description,
            LocalDate date) {
        Transaction tx = new Transaction();
        tx.setUser(user);
        tx.setType(type);
        tx.setCategory(category);
        tx.setAmount(new BigDecimal(amount));
        tx.setDescription(description);
        tx.setDate(date);
        repo.save(tx);
    }

    private static void seedBudget(
            BudgetRepository repo, UserAccount user, Category category, String limit, String ym) {
        Budget budget = new Budget();
        budget.setUser(user);
        budget.setCategory(category);
        budget.setLimitAmount(new BigDecimal(limit));
        budget.setYearMonth(ym);
        repo.save(budget);
    }
}
