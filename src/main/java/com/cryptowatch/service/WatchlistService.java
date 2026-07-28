package com.cryptowatch.service;
import com.cryptowatch.exception.ResourceNotFoundException;
import com.cryptowatch.model.User;
import com.cryptowatch.repository.UserRepository;
import com.cryptowatch.dto.WatchlistResponse;
import com.cryptowatch.model.Watchlist;
import com.cryptowatch.repository.WatchlistRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class WatchlistService {

    @Autowired
    private WatchlistRepository watchlistRepository;

    @Autowired
    private UserRepository userRepository;

    public Watchlist addToWatchlist(Watchlist watchlist) {
        return watchlistRepository.save(watchlist);
    }

    public List<WatchlistResponse> getWatchlistByEmail(String email) {

        User user = userRepository.findByEmail(email);

        if (user == null) {
            throw new ResourceNotFoundException("User not found");
        }

        Long userId = user.getId();

        List<Watchlist> watchlists = watchlistRepository.findByUserId(userId);

        return watchlists.stream()
                .map(w -> new WatchlistResponse(
                        w.getId(),
                        w.getCryptoId(),
                        w.getCryptoName(),
                        w.getAlertThresholdPercent()
                ))
                .toList();
    }

    public void removeFromWatchlist(Long id) {
        watchlistRepository.deleteById(id);
    }
}