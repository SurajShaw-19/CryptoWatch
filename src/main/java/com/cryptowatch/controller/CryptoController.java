package com.cryptowatch.controller;

import com.cryptowatch.model.PriceHistory;
import com.cryptowatch.service.CryptoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/crypto")
public class CryptoController {

    @Autowired
    private CryptoService cryptoService;

    @GetMapping("/fetch")
    public String fetchNow() {
        cryptoService.fetchAndStorePrices();
        return "Prices fetched and stored successfully";
    }

    @GetMapping("/latest")
    public List<PriceHistory> getLatestPrices() {
        return cryptoService.getLatestPrices();
    }



    @GetMapping("/history/{cryptoId}")
    public List<PriceHistory> getHistory(@PathVariable String cryptoId) {
        return cryptoService.getPriceHistory(cryptoId);
    }
}