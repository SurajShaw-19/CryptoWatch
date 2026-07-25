package com.cryptowatch.controller;

import com.cryptowatch.model.AlertLog;
import com.cryptowatch.repository.AlertLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/alerts")
public class AlertController {

    @Autowired
    private AlertLogRepository alertLogRepository;

    @GetMapping("/{userId}")
    public List<AlertLog> getAlerts(@PathVariable Long userId) {
        return alertLogRepository.findByUserIdOrderBySentAtDesc(userId);
    }
}