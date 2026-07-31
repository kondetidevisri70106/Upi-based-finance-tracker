package com.srgec.upifinancetracker.service;

import com.srgec.upifinancetracker.model.Budget;
import com.srgec.upifinancetracker.repository.BudgetRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.List;

@Service
public class BudgetService {
    private final BudgetRepository repository;

    public BudgetService(BudgetRepository repository) {
        this.repository = repository;
    }

    public Budget save(@RequestBody Budget budget) {
        return repository.save(budget);
    }

    public List<Budget> getAllBudgets() {
        return repository.findAll();
    }
    
    public String deleteBudget(@PathVariable Long id) {
        repository.deleteById(id);
        return "Deleted Successfully";
    }
}