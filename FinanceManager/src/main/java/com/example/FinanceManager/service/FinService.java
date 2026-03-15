package com.example.FinanceManager.service;

import com.example.FinanceManager.models.Finance;
import com.example.FinanceManager.models.User;
import com.example.FinanceManager.repository.FinRepo;
import com.example.FinanceManager.repository.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.time.Month;


@Service
public class FinService {

    @Autowired
    FinRepo finRepo;
    @Autowired
    UserRepo userRepo;

    public Finance createFinance(Finance fin, Long userid) {
        User user = userRepo.findById(userid).orElse(null);
        fin.setUser(user);
        return finRepo.save(fin);
    }

    public List<Finance> getallFin (Long userid) {
        return finRepo.findByUserIdOrderByDateDesc(userid);
    }

    public Finance getFinById(int id, Long userid) {

        return finRepo.findByIdAndUserId(id,userid)
                .orElseThrow(null);
    }

    public Finance updateFin(int id, Finance fin, Long userid) {
        Finance existingFin = finRepo.findByIdAndUserId(id,userid)
                .orElseThrow(() -> new RuntimeException("Finance not found"));
        existingFin.setDate(fin.getDate());
        existingFin.setAmount(fin.getAmount());
        existingFin.setType(fin.getType());
        existingFin.setCategory(fin.getCategory());
        existingFin.setNote(fin.getNote());
        return finRepo.save(existingFin);
    }

    public long getTransactionCount(Long userId){
        return finRepo.countByUserId(userId);
    }

    public String delById(int id, Long userid) {
        Finance fin=finRepo.findByIdAndUserId(id,userid).orElseThrow(() -> new RuntimeException("Finance not found"));
        finRepo.delete(fin);
        return "Deleted id"+id;
    }

    public List<Map<String, Object>> getChart(
            Long userid,
            String type,
            LocalDate startDate,
            LocalDate endDate,
            String category) {

        if (category != null && category.trim().isEmpty()) {
            category = null;
        }

        List<Object[]> data =
                finRepo.getChartData(userid, type, startDate, endDate, category);

        List<Map<String, Object>> result = new ArrayList<>();

        for (Object[] row : data) {
            Map<String, Object> map = new HashMap<>();

            // Before: converting row[0] as month number
            // Now: row[0] is already "2026-01", row[1] is the sum
            map.put("month", row[0]);  // "2026-01"
            map.put("total", row[1]);

            result.add(map);
        }

        return result;
    }

}
