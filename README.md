# CryptoWatch 🚀

A real-time cryptocurrency price tracking and alert system built with Spring Boot.

## Features
- Live crypto price tracking via CoinGecko API
- Automatic price fetch every 5 minutes
- Email alerts when price moves beyond threshold
- Price history tracking
- RESTful API backend
- Clean HTML/CSS/JS frontend

## Tech Stack
- Java 21
- Spring Boot 3.5
- MySQL
- Spring Data JPA
- JavaMail (Gmail SMTP)
- Spring Scheduler
- HTML, CSS, JavaScript
- CoinGecko API

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/users/register | Register new user |
| GET | /api/users/{id} | Get user by ID |
| POST | /api/watchlist/add | Add crypto to watchlist |
| GET | /api/watchlist/{userId} | Get user watchlist |
| DELETE | /api/watchlist/{id} | Remove from watchlist |
| GET | /api/crypto/fetch | Fetch live prices |
| GET | /api/crypto/history/{cryptoId} | Get price history |
| GET | /api/alerts/{userId} | Get alert logs |

## Setup
1. Clone the repo
2. Create MySQL database named `cryptowatch`
3. Create `application.properties` in `src/main/resources/` with your config
4. Run `CryptowatchApplication.java`
5. Open `http://localhost:8080`

## Database Schema
- User — stores registered users
- Watchlist — tracks which cryptos each user monitors
- PriceHistory — stores price at each fetch interval
- AlertLog — logs all sent email alerts
