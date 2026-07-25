package com.cryptowatch.controller;

import com.cryptowatch.model.Watchlist;
import com.cryptowatch.service.WatchlistService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/watchlist")
public class WatchlistController {

    @Autowired
    private WatchlistService watchlistService;

    @PostMapping("/add")
    public Watchlist addToWatchlist(@RequestBody Watchlist watchlist) {
        return watchlistService.addToWatchlist(watchlist);
    }

    @GetMapping("/{userId}")
    public List<Watchlist> getWatchlist(@PathVariable Long userId) {
        return watchlistService.getWatchlistByUser(userId);
    }

    @DeleteMapping("/{id}")
    public String removeFromWatchlist(@PathVariable Long id) {
        watchlistService.removeFromWatchlist(id);
        return "Removed successfully";
    }
}