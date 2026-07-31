package com.srgec.upifinancetracker.repository;

import com.srgec.upifinancetracker.model.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TransactionRepository
        extends JpaRepository<Transaction, Long> {

    List<Transaction> findByCategory(String category);

}