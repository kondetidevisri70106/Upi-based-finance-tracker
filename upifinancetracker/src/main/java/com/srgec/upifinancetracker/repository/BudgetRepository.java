package com.srgec.upifinancetracker.repository;

import com.srgec.upifinancetracker.model.Budget;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BudgetRepository
        extends JpaRepository<Budget, Long> {
}