const BASE_URL = 'http://localhost:8080';

// Fetch and display live prices
async function fetchPrices() {
    document.getElementById('priceCards').innerHTML = '<p>Loading...</p>';
    const token = localStorage.getItem('token');

    await fetch(`${BASE_URL}/api/crypto/fetch`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });

    const cryptos = ['bitcoin', 'ethereum', 'dogecoin'];
    let html = '';

    for (let crypto of cryptos) {
        const res = await fetch(`${BASE_URL}/api/crypto/history/${crypto}`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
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
let priceChartInstance = null;

async function viewHistory() {
    const cryptoId = document.getElementById('historyCryptoId').value;

    if (!cryptoId) {
        alert('Please enter a crypto ID');
        return;
    }

    const token = localStorage.getItem('token');
    const res = await fetch(`${BASE_URL}/api/crypto/history/${cryptoId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();

    if (!data || data.length === 0) {
        document.getElementById('historyData').innerHTML = '<p>No history found</p>';
        return;
    }

    // Show table — last 10 records
    let html = `<table>
        <tr>
            <th>Price (USD)</th>
            <th>Fetched At</th>
        </tr>`;
    data.slice(0, 10).forEach(item => {
        html += `<tr>
            <td>$${item.price.toLocaleString()}</td>
            <td>${new Date(item.fetchedAt).toLocaleString()}</td>
        </tr>`;
    });
    html += '</table>';
    document.getElementById('historyData').innerHTML = html;

    // Build chart data — reverse so oldest first
    const chartData = data.slice(0, 20).reverse();
    const labels = chartData.map(item =>
        new Date(item.fetchedAt).toLocaleTimeString()
    );
    const prices = chartData.map(item => item.price);

    // Destroy old chart if exists
    if (priceChartInstance) {
        priceChartInstance.destroy();
    }

    const ctx = document.getElementById('priceChart').getContext('2d');
    priceChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: cryptoId.toUpperCase() + ' Price (USD)',
                data: prices,
                borderColor: '#00d4ff',
                backgroundColor: 'rgba(0, 212, 255, 0.1)',
                borderWidth: 2,
                pointBackgroundColor: '#00d4ff',
                pointRadius: 4,
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    labels: { color: '#ffffff' }
                }
            },
            scales: {
                x: {
                    ticks: { color: '#888' },
                    grid: { color: '#333' }
                },
                y: {
                    ticks: { color: '#888' },
                    grid: { color: '#333' }
                }
            }
        }
    });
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