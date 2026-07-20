package com.finance.tracker.service;

import com.finance.tracker.domain.Category;
import com.finance.tracker.domain.Transaction;
import com.finance.tracker.domain.TransactionType;
import com.finance.tracker.domain.UserAccount;
import com.finance.tracker.dto.TransactionRequest;
import com.finance.tracker.dto.TransactionResponse;
import com.finance.tracker.repository.TransactionRepository;
import java.time.LocalDate;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class TransactionService {

    private final TransactionRepository transactions;

    public TransactionService(TransactionRepository transactions) {
        this.transactions = transactions;
    }

    @Transactional(readOnly = true)
    public List<TransactionResponse> list(
            UserAccount user,
            Category category,
            TransactionType type,
            LocalDate from,
            LocalDate to,
            String q) {
        String query = (q == null || q.isBlank()) ? null : q.trim();
        return transactions.search(user, category, type, from, to, query).stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public TransactionResponse create(UserAccount user, TransactionRequest request) {
        Transaction tx = new Transaction();
        tx.setUser(user);
        apply(tx, request);
        return toResponse(transactions.save(tx));
    }

    @Transactional
    public TransactionResponse update(UserAccount user, Long id, TransactionRequest request) {
        Transaction tx = transactions.findByIdAndUser(id, user)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Transaction not found"));
        apply(tx, request);
        return toResponse(transactions.save(tx));
    }

    @Transactional
    public void delete(UserAccount user, Long id) {
        Transaction tx = transactions.findByIdAndUser(id, user)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Transaction not found"));
        transactions.delete(tx);
    }

    private void apply(Transaction tx, TransactionRequest request) {
        tx.setType(request.type());
        tx.setCategory(request.category());
        tx.setAmount(request.amount());
        tx.setDescription(request.description().trim());
        tx.setDate(request.date());
    }

    private TransactionResponse toResponse(Transaction tx) {
        return new TransactionResponse(
                tx.getId(), tx.getType(), tx.getCategory(), tx.getAmount(), tx.getDescription(), tx.getDate());
    }
}
