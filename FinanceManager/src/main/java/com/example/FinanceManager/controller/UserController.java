package com.example.FinanceManager.controller;

import com.example.FinanceManager.LoginResponse;
import com.example.FinanceManager.models.User;
import com.example.FinanceManager.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/user")
@CrossOrigin(
        origins = "http://localhost:5173",
        methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT,
                RequestMethod.DELETE, RequestMethod.OPTIONS}
)
public class UserController {
    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public User register(@RequestBody User user){
        return userService.registerUser(user);
    }

    @PostMapping("/login")
    public LoginResponse login(@RequestBody User user){
        return userService.loginUser(user.getUsername(), user.getPassword());
    }

    @PutMapping("/uploadProfilePic")
    public ResponseEntity<?> uploadPic(@RequestParam Long userid,
                                       @RequestBody Map<String, String> body) {

        return userService.uploadProfile(userid, body.get("image"));
    }

    @GetMapping("/getProfilePic")
    public Map<String, String> getProfilePic(@RequestParam Long userid) {
        return userService.returnProfile(userid);
    }
}
