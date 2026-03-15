package com.example.FinanceManager.models;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import lombok.Data;

@Entity
@Data
@Table(name = "users")
public class User {
    @GeneratedValue
    @Id
     Long id;
    String username;
    String password;
    @Email
    String email;
    @Column(columnDefinition = "TEXT")
    private String profilePic;
}
