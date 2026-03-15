package com.example.FinanceManager.repository;

import com.example.FinanceManager.models.Finance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface FinRepo extends JpaRepository<Finance, Integer> {
    List<Finance> findByUserIdOrderByDateDesc(Long userId);
    Optional<Finance> findByIdAndUserId(int id, Long userId);
    long countByUserId(Long userId);

    @Query("""
SELECT CONCAT(str(YEAR(e.date)), '-', LPAD(str(MONTH(e.date)), 2, '0')), SUM(e.amount)
FROM Finance e
WHERE e.user.id = :userId
AND e.type = :type
AND e.date BETWEEN :startDate AND :endDate
AND (:category IS NULL OR e.category = :category)
GROUP BY YEAR(e.date), MONTH(e.date)
ORDER BY YEAR(e.date), MONTH(e.date)
""")
    List<Object[]> getChartData(
            Long userId,
            String type,
            LocalDate startDate,
            LocalDate endDate,
            String category);
}
