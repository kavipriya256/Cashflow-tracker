package com.example.FinanceManager.controller;
import com.example.FinanceManager.models.Finance;
import com.example.FinanceManager.service.FinService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/fin")
@CrossOrigin(
        origins = "http://localhost:5173",
        methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT,
                RequestMethod.DELETE, RequestMethod.OPTIONS}
)

public class FinController {
    @Autowired
    private FinService finService;

    @PostMapping("/add")
    ResponseEntity<Finance> addFinance(@Valid @RequestBody Finance finance,@RequestParam Long userid)
    {
        try {
            Finance newFinance=finService.createFinance(finance, userid);
            return new ResponseEntity<>(newFinance, HttpStatus.CREATED);
        }
        catch(RuntimeException e){
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    @GetMapping("/getall")
    ResponseEntity<List<Finance>> getallFinance(@RequestParam Long userid)
    {
        try {
            List<Finance> finList= finService.getallFin(userid);
            return new ResponseEntity<>(finList, HttpStatus.OK);
        }
        catch(RuntimeException e){
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/count")
    public long getTransactionCount(@RequestParam Long userid){
        return finService.getTransactionCount(userid);
    }

    @GetMapping("/get/{id}")
    ResponseEntity<Finance> getFinanceById(@PathVariable int id, @RequestParam Long userid)
    {
        try{
            Finance fin=finService.getFinById(id,userid);
            if (fin == null)
                return ResponseEntity.notFound().build();
            return ResponseEntity.ok(fin);
        }
        catch(RuntimeException e){
            return ResponseEntity.notFound().build();
        }
    }

    @PutMapping("/update/{id}")
    ResponseEntity<Finance> updateFinance(@PathVariable int id, @RequestBody Finance finance,@RequestParam Long userid)
    {
        try{
            Finance upFin=finService.updateFin(id,finance,userid);
            return new ResponseEntity<>(upFin, HttpStatus.OK);
        }
        catch(RuntimeException e){
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/del/{id}")
    ResponseEntity<String> deleteFinanceById(@PathVariable int id,@RequestParam Long userid)
    {
        try{
            String s= finService.delById(id,userid);
            return new ResponseEntity<>(s, HttpStatus.OK);
        }
        catch(RuntimeException e){
            return new ResponseEntity<>("Unable to delete",HttpStatus.NOT_FOUND);
        }
    }

    @GetMapping("/chart")
    public List<Map<String, Object>> getChart(
            @RequestParam String type,
            @RequestParam String startDate,
            @RequestParam String endDate,
            @RequestParam(required = false) String category,
            @RequestParam Long userid) {

        return finService.getChart(
                userid,
                type,
                LocalDate.parse(startDate),
                LocalDate.parse(endDate),
                category
        );
    }
}
