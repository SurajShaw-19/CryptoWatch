package com.cryptowatch.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class WatchlistResponse {

    private Long id;
    private String cryptoId;
    private String cryptoName;
    private Double alertThresholdPercent;
}