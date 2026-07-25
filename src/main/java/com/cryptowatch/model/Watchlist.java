package com.cryptowatch.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "watchlist")
public class Watchlist {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    private String cryptoId;

    private String cryptoName;

    private Double alertThresholdPercent;
}