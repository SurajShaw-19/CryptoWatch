package com.cryptowatch.service;

import com.cryptowatch.model.PriceHistory;
import com.cryptowatch.model.Watchlist;
import com.cryptowatch.repository.AlertLogRepository;
import com.cryptowatch.repository.PriceHistoryRepository;
import com.cryptowatch.repository.WatchlistRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import com.cryptowatch.model.AlertLog;
import java.time.LocalDateTime;
@Service
public class CryptoService {

    @Autowired
    private PriceHistoryRepository priceHistoryRepository;

    @Autowired
    private WatchlistRepository watchlistRepository;

    @Autowired
    private AlertService alertService;

    @Autowired
    private AlertLogRepository alertLogRepository;


    private final RestTemplate restTemplate = new RestTemplate();





    public void fetchAndStorePrices() {
        List<Watchlist> allWatchlist = watchlistRepository.findAll();
        if(allWatchlist == null){
            return;
        }

        String ids = "bitcoin,ethereum,solana,binancecoin,ripple,dogecoin";

        String url = "https://api.coingecko.com/api/v3/simple/price?ids=" + ids + "&vs_currencies=usd";

        HttpHeaders headers = new HttpHeaders();
        headers.set("User-Agent", "Mozilla/5.0");
        HttpEntity<String> entity = new HttpEntity<>(headers);

        ResponseEntity<Map> responseEntity = restTemplate.exchange(
                url, HttpMethod.GET, entity, Map.class
        );

        Map<String, Map<String, Object>> response = responseEntity.getBody();
        if (response == null) return;

        for (Watchlist watchlist : allWatchlist) {
            String cryptoId = watchlist.getCryptoId();
            if (!response.containsKey(cryptoId)) continue;

            Object priceObj = response.get(cryptoId).get("usd");
            Double currentPrice = ((Number) priceObj).doubleValue();

            PriceHistory lastPrice =
                    priceHistoryRepository.findTopByCryptoIdOrderByFetchedAtDesc(cryptoId);



            if (lastPrice == null || !lastPrice.getPrice().equals(currentPrice)) {

                PriceHistory history = new PriceHistory();
                history.setCryptoId(cryptoId);
                history.setPrice(currentPrice);

                priceHistoryRepository.save(history);
            }


            if (lastPrice != null) {
                double change = ((currentPrice - lastPrice.getPrice())
                        / lastPrice.getPrice()) * 100;
                double absChange = Math.abs(change);



                if (absChange >= watchlist.getAlertThresholdPercent()) {

                    AlertLog lastAlert =
                            alertLogRepository.findTopByUserAndCryptoIdOrderBySentAtDesc(
                                    watchlist.getUser(),
                                    cryptoId
                            );

                    boolean shouldSend = true;

                    if (lastAlert != null) {
                        LocalDateTime oneMinuteAgo = LocalDateTime.now().minusMinutes(1);

                        if (lastAlert.getSentAt().isAfter(oneMinuteAgo)) {
                            shouldSend = false;
                        }
                    }

                    if (shouldSend) {

                        String direction = change > 0 ? "UP" : "DOWN";

                        alertService.sendAlert(
                                watchlist.getUser().getEmail(),
                                cryptoId,
                                currentPrice,
                                absChange,
                                direction
                        );
                    }
                }
            }
        }
    }

    public List<PriceHistory> getPriceHistory(String cryptoId) {
        return priceHistoryRepository.findByCryptoIdOrderByFetchedAtDesc(cryptoId);
    }
    public List<PriceHistory> getLatestPrices() {

        List<String> coins = List.of(
                "bitcoin",
                "ethereum",
                "solana",
                "binancecoin"
        );

        List<PriceHistory> latestPrices = new ArrayList<>();

        for (String coin : coins) {

            PriceHistory latest =
                    priceHistoryRepository.findTopByCryptoIdOrderByFetchedAtDesc(coin);

            if (latest != null) {
                latestPrices.add(latest);
            }
        }

        return latestPrices;
    }
}