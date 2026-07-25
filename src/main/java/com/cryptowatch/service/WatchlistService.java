package com.cryptowatch.service;

import com.cryptowatch.model.Watchlist;
import com.cryptowatch.repository.WatchlistRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class WatchlistService {

    @Autowired
    private WatchlistRepository watchlistRepository;

    public Watchlist addToWatchlist(Watchlist watchlist) {
        return watchlistRepository.save(watchlist);
    }

    public List<Watchlist> getWatchlistByUser(Long userId) {
        return watchlistRepository.findByUserId(userId);
    }

    public void removeFromWatchlist(Long id) {
        watchlistRepository.deleteById(id);
    }
}