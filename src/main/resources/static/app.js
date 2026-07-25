const BASE_URL = 'http://localhost:8080';

// Fetch and display live prices
async function fetchPrices() {
    document.getElementById('priceCards').innerHTML = '<p>Loading...</p>';
    await fetch(`${BASE_URL}/api/crypto/fetch`);

    const cryptos = ['bitcoin', 'ethereum', 'dogecoin'];
    let html = '';

    for (let crypto of cryptos) {
        const res = await fetch(`${BASE_URL}/api/crypto/history/${crypto}`);
        const data = await res.json();
        if (data.length > 0) {
            html += `
                <div class="price-card">
                    <h3>${crypto.toUpperCase()}</h3>
                    <p>$${data[0].price.toLocaleString()}</p>
                    <small>${new Date(data[0].fetchedAt).toLocaleTimeString()}</small>
                </div>
            `;
        }
    }
    document.getElementById('priceCards').innerHTML = html || '<p>No prices found</p>';
}

// Register user
async function registerUser() {
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;

    if (!name || !email) {
        document.getElementById('regMessage').innerText = 'Please fill all fields';
        return;
    }

    const res = await fetch(`${BASE_URL}/api/users/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email })
    });
    const data = await res.json();
    document.getElementById('regMessage').innerText =
        `Registered! Your User ID is: ${data.id} — Save this ID!`;
}

// Add to watchlist
async function addToWatchlist() {
    const userId = document.getElementById('watchUserId').value;
    const cryptoId = document.getElementById('cryptoId').value;
    const cryptoName = document.getElementById('cryptoName').value;
    const threshold = document.getElementById('threshold').value;

    const res = await fetch(`${BASE_URL}/api/watchlist/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            user: { id: userId },
            cryptoId,
            cryptoName,
            alertThresholdPercent: threshold
        })
    });
    const data = await res.json();
    alert(`Added ${data.cryptoName} to watchlist successfully!`);
}

// View watchlist
async function viewWatchlist() {
    const userId = document.getElementById('viewUserId').value;
    const res = await fetch(`${BASE_URL}/api/watchlist/${userId}`);
    const data = await res.json();

    if (data.length === 0) {
        document.getElementById('watchlistData').innerHTML = '<p>No watchlist found</p>';
        return;
    }

    let html = `<table>
        <tr>
            <th>ID</th>
            <th>Crypto</th>
            <th>Alert Threshold</th>
            <th>Action</th>
        </tr>`;

    data.forEach(item => {
        html += `<tr>
            <td>${item.id}</td>
            <td>${item.cryptoName}</td>
            <td>${item.alertThresholdPercent}%</td>
            <td><button onclick="removeFromWatchlist(${item.id})">Remove</button></td>
        </tr>`;
    });
    html += '</table>';
    document.getElementById('watchlistData').innerHTML = html;
}

// Remove from watchlist
async function removeFromWatchlist(id) {
    await fetch(`${BASE_URL}/api/watchlist/${id}`, { method: 'DELETE' });
    alert('Removed from watchlist');
    document.getElementById('viewUserId').value
        ? viewWatchlist() : null;
}

// View price history
async function viewHistory() {
    const cryptoId = document.getElementById('historyCryptoId').value;
    const res = await fetch(`${BASE_URL}/api/crypto/history/${cryptoId}`);
    const data = await res.json();

    if (data.length === 0) {
        document.getElementById('historyData').innerHTML = '<p>No history found</p>';
        return;
    }

    let html = `<table>
        <tr>
            <th>Price (USD)</th>
            <th>Fetched At</th>
        </tr>`;

    data.slice(0, 20).forEach(item => {
        html += `<tr>
            <td>$${item.price.toLocaleString()}</td>
            <td>${new Date(item.fetchedAt).toLocaleString()}</td>
        </tr>`;
    });
    html += '</table>';
    document.getElementById('historyData').innerHTML = html;
}

// View alerts
async function viewAlerts() {
    const userId = document.getElementById('alertUserId').value;
    const res = await fetch(`${BASE_URL}/api/alerts/${userId}`);
    const data = await res.json();

    if (data.length === 0) {
        document.getElementById('alertData').innerHTML = '<p>No alerts found</p>';
        return;
    }

    let html = `<table>
        <tr>
            <th>Crypto</th>
            <th>Message</th>
            <th>Sent At</th>
        </tr>`;

    data.forEach(item => {
        html += `<tr>
            <td>${item.cryptoId.toUpperCase()}</td>
            <td>${item.message}</td>
            <td>${new Date(item.sentAt).toLocaleString()}</td>
        </tr>`;
    });
    html += '</table>';
    document.getElementById('alertData').innerHTML = html;
}

// Load prices on page load
window.onload = fetchPrices;