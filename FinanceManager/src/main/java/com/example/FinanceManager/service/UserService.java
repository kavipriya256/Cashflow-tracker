package com.example.FinanceManager.service;

import com.example.FinanceManager.LoginResponse;
import com.example.FinanceManager.models.User;
import com.example.FinanceManager.repository.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Service
public class UserService {
    @Autowired
    UserRepo userRepo;

    public User registerUser(User user){
        return userRepo.save(user);
    }

    public LoginResponse loginUser(String username, String password){
        Optional<User> optionalUser = userRepo.findByUsername(username);
        if(optionalUser.isEmpty())
            throw new RuntimeException("User not found");
        User user = optionalUser.get();
        if(!user.getPassword().equals(password))
            throw new RuntimeException("Wrong password");
        return new LoginResponse(user.getId(), user.getUsername());
    }

    public ResponseEntity<?> uploadProfile(Long id,String imageData)
    {
        User user = userRepo.findById(id).orElseThrow();
        user.setProfilePic(imageData);
        userRepo.save(user);
        return ResponseEntity.ok("Uploaded");
    }

    public Map<String, String> returnProfile(Long userid)
    {
        User user = userRepo.findById(userid).orElseThrow();
        Map<String, String> data = new HashMap<>();
        data.put("profilePic", user.getProfilePic());
        data.put("email", user.getEmail());
        return data;
    }
}
