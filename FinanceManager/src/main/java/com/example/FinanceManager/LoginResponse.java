package com.example.FinanceManager;

public class LoginResponse {
    private Long userid;
    private String username;

    public LoginResponse(Long userid, String username) {
        this.userid = userid;
        this.username = username;
    }
    public Long getUserid() {
        return userid;
    }
    public String getUsername() {
        return username;
    }
}
