package com.srgec.upifinancetracker.controller;

import com.srgec.upifinancetracker.model.Budget;
import com.srgec.upifinancetracker.service.BudgetService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/budgets")
@CrossOrigin(origins = "*")
public class BudgetController {

    private final BudgetService service;

    public BudgetController(BudgetService service) {
        this.service = service;
    }

    @PostMapping
    public Budget addBudget(@RequestBody Budget budget) {
        return service.save(budget);
    }

    @GetMapping
    public List<Budget> getAllBudgets() {
        return service.getAllBudgets();
    }
    
    @DeleteMapping("/{id}")
    public String deleteBudget(@PathVariable Long id) {
        return service.deleteBudget(id);
    }
}