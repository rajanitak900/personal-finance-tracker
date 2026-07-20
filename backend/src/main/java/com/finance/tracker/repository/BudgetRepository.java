package com.finance.tracker.repository;

import com.finance.tracker.domain.Budget;
import com.finance.tracker.domain.Category;
import com.finance.tracker.domain.UserAccount;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BudgetRepository extends JpaRepository<Budget, Long> {
    List<Budget> findByUserAndYearMonthOrderByCategoryAsc(UserAccount user, String yearMonth);

    Optional<Budget> findByIdAndUser(Long id, UserAccount user);

    Optional<Budget> findByUserAndCategoryAndYearMonth(UserAccount user, Category category, String yearMonth);
}
