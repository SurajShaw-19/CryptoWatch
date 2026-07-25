package com.cryptowatch.scheduler;

import com.cryptowatch.service.CryptoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class PriceFetchScheduler {

    @Autowired
    private CryptoService cryptoService;

    @Scheduled(fixedRate = 300000)
    public void fetchPrices() {
        System.out.println("Fetching crypto prices...");
        cryptoService.fetchAndStorePrices();
    }
}