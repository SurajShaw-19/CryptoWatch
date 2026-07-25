package com.cryptowatch.repository;

import com.cryptowatch.model.PriceHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface PriceHistoryRepository extends JpaRepository<PriceHistory, Long> {
    List<PriceHistory> findByCryptoIdOrderByFetchedAtDesc(String cryptoId);
    PriceHistory findTopByCryptoIdOrderByFetchedAtDesc(String cryptoId);
}