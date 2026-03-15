package com.example.FinanceManager.models;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.validation.constraints.Positive;
import lombok.Data;
import java.time.LocalDate;

@Data
@Entity
public class Finance {
    @Id
    @GeneratedValue
    int id;
    @Positive(message = "Amount must be positive")
    double amount;
    String type;
    String category;
    String note;
    LocalDate date;
    @ManyToOne //many fin records to one user
    @JsonIgnore
    User user;
}
