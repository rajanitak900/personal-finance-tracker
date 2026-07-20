package com.finance.tracker.repository;

import com.finance.tracker.domain.Category;
import com.finance.tracker.domain.Transaction;
import com.finance.tracker.domain.TransactionType;
import com.finance.tracker.domain.UserAccount;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {

    List<Transaction> findByUserOrderByDateDescIdDesc(UserAccount user);

    Optional<Transaction> findByIdAndUser(Long id, UserAccount user);

    @Query("""
            SELECT t FROM Transaction t
            WHERE t.user = :user
              AND (:category IS NULL OR t.category = :category)
              AND (:type IS NULL OR t.type = :type)
              AND (:fromDate IS NULL OR t.date >= :fromDate)
              AND (:toDate IS NULL OR t.date <= :toDate)
              AND (:q IS NULL OR LOWER(t.description) LIKE LOWER(CONCAT('%', :q, '%')))
            ORDER BY t.date DESC, t.id DESC
            """)
    List<Transaction> search(
            @Param("user") UserAccount user,
            @Param("category") Category category,
            @Param("type") TransactionType type,
            @Param("fromDate") LocalDate fromDate,
            @Param("toDate") LocalDate toDate,
            @Param("q") String q);

    List<Transaction> findByUserAndDateBetween(UserAccount user, LocalDate start, LocalDate end);
}
