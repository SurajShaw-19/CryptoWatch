package com.cryptowatch.repository;

import com.cryptowatch.model.AlertLog;
import com.cryptowatch.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface AlertLogRepository extends JpaRepository<AlertLog, Long> {
    List<AlertLog> findByUserIdOrderBySentAtDesc(Long userId);
    AlertLog findTopByUserAndCryptoIdOrderBySentAtDesc(User user,
                                                       String cryptoId);
}