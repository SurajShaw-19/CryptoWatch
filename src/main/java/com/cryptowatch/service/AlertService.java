package com.cryptowatch.service;

import com.cryptowatch.model.AlertLog;
import com.cryptowatch.model.User;
import com.cryptowatch.repository.AlertLogRepository;
import com.cryptowatch.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class AlertService {
    private static final Logger logger =
            LoggerFactory.getLogger(AlertService.class);

    @Autowired
    private JavaMailSender mailSender;

    @Autowired
    private AlertLogRepository alertLogRepository;

    @Autowired
    private UserRepository userRepository;

    public void sendAlert(String toEmail, String cryptoId,
                          Double currentPrice, Double changePercent,
                          String direction) {

        String messageText =
                cryptoId.toUpperCase() + " price has moved " + direction +
                        " by " + String.format("%.2f", changePercent) + "%" +
                        " | Current Price: $" + currentPrice;

        // Send email first independently
        boolean emailSent = false;

        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(toEmail);
            message.setSubject("CryptoWatch Alert - " + cryptoId.toUpperCase());
            message.setText("Hello!\n\n" + messageText + "\n\nCryptoWatch Team");

            mailSender.send(message);

            emailSent = true;
            logger.info("Email sent successfully to {}", toEmail);

        } catch (Exception e) {
            logger.error("Email failed for {}", toEmail, e);
        }

        // Save to AlertLog independently
        if (emailSent) {

            try {

                User user = userRepository.findByEmail(toEmail);

                if (user != null) {

                    AlertLog log = new AlertLog();

                    log.setUser(user);
                    log.setCryptoId(cryptoId);
                    log.setMessage(messageText);

                    alertLogRepository.save(log);

                    logger.info("Alert log saved successfully");

                }

            } catch (Exception e) {

                logger.error("Alert log save failed", e);

            }

        }
    }
}