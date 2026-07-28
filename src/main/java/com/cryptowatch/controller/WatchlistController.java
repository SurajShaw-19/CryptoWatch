package com.cryptowatch.controller;

import com.cryptowatch.dto.WatchlistResponse;
import com.cryptowatch.model.Watchlist;
import com.cryptowatch.service.WatchlistService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.security.Principal;

@RestController
@RequestMapping("/api/watchlist")
public class WatchlistController {

    @Autowired
    private WatchlistService watchlistService;

    @PostMapping("/add")
    public Watchlist addToWatchlist(@RequestBody Watchlist watchlist) {
        return watchlistService.addToWatchlist(watchlist);
    }

    @GetMapping
    public List<WatchlistResponse> getWatchlist(Principal principal) {

        return watchlistService.getWatchlistByEmail(principal.getName());
    }

    @DeleteMapping("/{id}")
    public String removeFromWatchlist(@PathVariable Long id) {
        watchlistService.removeFromWatchlist(id);
        return "Removed successfully";
    }
}