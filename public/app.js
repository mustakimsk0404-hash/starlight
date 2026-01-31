/* ===================================
   MISHRA TRADING - APPLICATION JAVASCRIPT
   Premium Crypto & Stock Dashboard
   =================================== */

// ============================================
// CONFIGURATION & INITIAL DATA
// ============================================

const CONFIG = {
    updateInterval: 5000, // 5 seconds
    tickerUpdateInterval: 3000, // 3 seconds
    storageKey: 'mishra_trading_airdrops'
};

// Simulated Cryptocurrency Data
const cryptoData = {
    BTC: { name: 'Bitcoin', symbol: 'BTC', price: 67234.56, change: 2.34, mcap: '1.32T', volume: '28.5B', icon: 'fab fa-bitcoin', color: '#f7931a' },
    ETH: { name: 'Ethereum', symbol: 'ETH', price: 3456.78, change: 1.87, mcap: '415B', volume: '12.3B', icon: 'fab fa-ethereum', color: '#627eea' },
    SOL: { name: 'Solana', symbol: 'SOL', price: 178.45, change: -0.92, mcap: '78.2B', volume: '3.1B', icon: 'fas fa-sun', color: '#dc1fff' },
    BNB: { name: 'BNB', symbol: 'BNB', price: 598.23, change: 1.45, mcap: '89.4B', volume: '1.8B', icon: 'fas fa-coins', color: '#f0b90b' },
    XRP: { name: 'XRP', symbol: 'XRP', price: 0.5234, change: -1.23, mcap: '28.9B', volume: '1.2B', icon: 'fas fa-dollar-sign', color: '#23292f' },
    ADA: { name: 'Cardano', symbol: 'ADA', price: 0.4567, change: 2.89, mcap: '16.2B', volume: '456M', icon: 'fas fa-cube', color: '#0033ad' },
    DOGE: { name: 'Dogecoin', symbol: 'DOGE', price: 0.1234, change: 5.67, mcap: '18.1B', volume: '890M', icon: 'fas fa-dog', color: '#c3a634' },
    DOT: { name: 'Polkadot', symbol: 'DOT', price: 7.89, change: -0.45, mcap: '10.3B', volume: '234M', icon: 'fas fa-circle-nodes', color: '#e6007a' },
    MATIC: { name: 'Polygon', symbol: 'MATIC', price: 0.8765, change: 3.21, mcap: '8.7B', volume: '345M', icon: 'fas fa-hexagon', color: '#8247e5' },
    AVAX: { name: 'Avalanche', symbol: 'AVAX', price: 35.67, change: 1.98, mcap: '13.4B', volume: '567M', icon: 'fas fa-mountain', color: '#e84142' },
    LINK: { name: 'Chainlink', symbol: 'LINK', price: 14.56, change: -2.34, mcap: '8.5B', volume: '312M', icon: 'fas fa-link', color: '#375bd2' },
    ATOM: { name: 'Cosmos', symbol: 'ATOM', price: 9.12, change: 1.56, mcap: '3.5B', volume: '123M', icon: 'fas fa-atom', color: '#2e3148' },
    UNI: { name: 'Uniswap', symbol: 'UNI', price: 7.45, change: 4.12, mcap: '5.6B', volume: '189M', icon: 'fas fa-u', color: '#ff007a' },
    LTC: { name: 'Litecoin', symbol: 'LTC', price: 83.45, change: -0.78, mcap: '6.2B', volume: '234M', icon: 'fas fa-litecoin-sign', color: '#bfbbbb' },
    NEAR: { name: 'NEAR', symbol: 'NEAR', price: 5.67, change: 6.78, mcap: '6.1B', volume: '345M', icon: 'fas fa-n', color: '#000000' },
    ARB: { name: 'Arbitrum', symbol: 'ARB', price: 1.23, change: 2.45, mcap: '4.5B', volume: '567M', icon: 'fas fa-a', color: '#28a0f0' },
    OP: { name: 'Optimism', symbol: 'OP', price: 2.34, change: -1.56, mcap: '2.8B', volume: '234M', icon: 'fas fa-o', color: '#ff0420' },
    APT: { name: 'Aptos', symbol: 'APT', price: 8.91, change: 3.45, mcap: '3.9B', volume: '189M', icon: 'fas fa-bolt', color: '#4cd7b0' },
    INJ: { name: 'Injective', symbol: 'INJ', price: 24.56, change: 7.89, mcap: '2.3B', volume: '123M', icon: 'fas fa-syringe', color: '#00f2ea' },
    SUI: { name: 'Sui', symbol: 'SUI', price: 1.45, change: 4.56, mcap: '1.8B', volume: '456M', icon: 'fas fa-water', color: '#6fbcf0' }
};

// Indian Stock Market Data
const indianMarketData = {
    NIFTY: { name: 'NIFTY 50', exchange: 'NSE', price: 22456.80, change: 125.30, changePercent: 0.56, volume: '15.2Cr' },
    SENSEX: { name: 'SENSEX', exchange: 'BSE', price: 73876.54, change: 412.65, changePercent: 0.56, volume: '8.7Cr' },
    BANKNIFTY: { name: 'BANK NIFTY', exchange: 'NSE', price: 48234.15, change: -156.40, changePercent: -0.32, volume: '12.4Cr' }
};

// Precious Metals Data
const metalsData = {
    gold: { price10g: 72450, price1kg: 7245000, change: 320, changePercent: 0.44, trend: 'bullish' },
    silver: { price10g: 875, price1kg: 87500, change: -12, changePercent: -1.35, trend: 'bearish' }
};

// ============================================
// UTILITY FUNCTIONS
// ============================================

function formatCurrency(value, currency = 'USD') {
    if (currency === 'INR') {
        return '₹' + value.toLocaleString('en-IN');
    }
    return '$' + value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatLargeNumber(value) {
    if (typeof value === 'string') return value;
    if (value >= 1e12) return (value / 1e12).toFixed(2) + 'T';
    if (value >= 1e9) return (value / 1e9).toFixed(2) + 'B';
    if (value >= 1e6) return (value / 1e6).toFixed(2) + 'M';
    return value.toLocaleString();
}

function formatTime(date = new Date()) {
    return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
}

function getRandomFluctuation(baseValue, maxPercent = 0.5) {
    const change = (Math.random() - 0.5) * 2 * (baseValue * maxPercent / 100);
    return baseValue + change;
}

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// ============================================
// HEADER TIME DISPLAY
// ============================================

function updateHeaderTime() {
    const timeElement = document.getElementById('current-time');
    if (timeElement) {
        timeElement.textContent = formatTime();
    }
}

// ============================================
// CRYPTO TICKER
// ============================================

function initCryptoTicker() {
    const tickerTrack = document.getElementById('crypto-ticker');
    if (!tickerTrack) return;

    const tickerItems = Object.values(cryptoData).map(crypto => createTickerItem(crypto));

    // Duplicate for infinite scroll effect
    tickerTrack.innerHTML = tickerItems.join('') + tickerItems.join('');
}

function createTickerItem(crypto) {
    const changeClass = crypto.change >= 0 ? 'positive' : 'negative';
    const changeIcon = crypto.change >= 0 ? '+' : '';

    return `
        <div class="ticker-item">
            <div class="ticker-icon" style="background: ${crypto.color}20; color: ${crypto.color}">
                <i class="${crypto.icon}"></i>
            </div>
            <span class="ticker-symbol">${crypto.symbol}</span>
            <span class="ticker-price">${formatCurrency(crypto.price)}</span>
            <span class="ticker-change ${changeClass}">${changeIcon}${crypto.change.toFixed(2)}%</span>
        </div>
    `;
}

function updateTickerPrices() {
    // Update crypto data with fluctuations
    Object.keys(cryptoData).forEach(key => {
        cryptoData[key].price = getRandomFluctuation(cryptoData[key].price, 0.3);
        cryptoData[key].change = getRandomFluctuation(cryptoData[key].change, 20);
    });

    // Re-render ticker
    initCryptoTicker();
}

// ============================================
// INDIAN MARKET DASHBOARD
// ============================================

function updateIndianMarket() {
    // Update NIFTY
    updateIndexCard('nifty', indianMarketData.NIFTY);

    // Update SENSEX
    updateIndexCard('sensex', indianMarketData.SENSEX);

    // Update BANK NIFTY
    updateIndexCard('banknifty', indianMarketData.BANKNIFTY);

    // Update timestamp
    const updateTime = document.getElementById('indian-update-time');
    if (updateTime) {
        updateTime.textContent = formatTime();
    }

    // Update market status
    updateMarketStatus();
}

function updateIndexCard(id, data) {
    const priceEl = document.getElementById(`${id}-price`);
    const changeEl = document.getElementById(`${id}-change`);

    if (priceEl && changeEl) {
        // Apply fluctuation
        data.price = getRandomFluctuation(data.price, 0.1);
        data.change = getRandomFluctuation(data.change, 5);
        data.changePercent = (data.change / data.price) * 100;

        const oldPrice = parseFloat(priceEl.textContent.replace(/[^0-9.-]/g, ''));
        const isUp = data.price > oldPrice;

        priceEl.textContent = data.price.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

        const changeClass = data.change >= 0 ? 'positive' : 'negative';
        const changeIcon = data.change >= 0 ? 'fa-caret-up' : 'fa-caret-down';
        const changeSign = data.change >= 0 ? '+' : '';

        changeEl.className = `index-change ${changeClass}`;
        changeEl.innerHTML = `
            <i class="fas ${changeIcon}"></i>
            <span>${changeSign}${data.change.toFixed(2)} (${changeSign}${data.changePercent.toFixed(2)}%)</span>
        `;

        // Flash effect
        const card = document.getElementById(`${id}-card`);
        if (card) {
            card.classList.add(isUp ? 'flash-positive' : 'flash-negative');
            setTimeout(() => card.classList.remove('flash-positive', 'flash-negative'), 500);
        }
    }
}

function updateMarketStatus() {
    const statusEl = document.getElementById('indian-market-status');
    if (!statusEl) return;

    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const day = now.getDay();

    // Market hours: Mon-Fri 9:15 AM to 3:30 PM IST
    const isWeekday = day >= 1 && day <= 5;
    const isMarketHours = (hours > 9 || (hours === 9 && minutes >= 15)) && (hours < 15 || (hours === 15 && minutes <= 30));
    const isOpen = isWeekday && isMarketHours;

    statusEl.className = `market-status ${isOpen ? 'live' : ''}`;
    statusEl.querySelector('.status-text').textContent = isOpen ? 'Market Open' : 'Market Closed';
}

// ============================================
// CRYPTO MARKET DASHBOARD
// ============================================

function updateCryptoMarket() {
    updateCryptoCard('btc', cryptoData.BTC);
    updateCryptoCard('eth', cryptoData.ETH);
    updateCryptoCard('sol', cryptoData.SOL);

    const updateTime = document.getElementById('crypto-update-time');
    if (updateTime) {
        updateTime.textContent = formatTime();
    }
}

function updateCryptoCard(id, data) {
    const priceEl = document.getElementById(`${id}-price`);
    const changeEl = document.getElementById(`${id}-change`);

    if (priceEl && changeEl) {
        // Apply fluctuation
        data.price = getRandomFluctuation(data.price, 0.2);
        data.change = getRandomFluctuation(data.change, 10);

        const oldPrice = parseFloat(priceEl.textContent.replace(/[^0-9.-]/g, ''));
        const isUp = data.price > oldPrice;

        priceEl.textContent = formatCurrency(data.price);

        const changeClass = data.change >= 0 ? 'positive' : 'negative';
        const changeIcon = data.change >= 0 ? 'fa-caret-up' : 'fa-caret-down';
        const changeSign = data.change >= 0 ? '+' : '';

        changeEl.className = `crypto-change ${changeClass}`;
        changeEl.innerHTML = `
            <i class="fas ${changeIcon}"></i>
            <span>${changeSign}${data.change.toFixed(2)}%</span>
        `;

        // Flash effect
        const card = document.getElementById(`${id}-card`);
        if (card) {
            card.classList.add(isUp ? 'flash-positive' : 'flash-negative');
            setTimeout(() => card.classList.remove('flash-positive', 'flash-negative'), 500);
        }
    }
}

// ============================================
// PRECIOUS METALS
// ============================================

function updateMetals() {
    updateGold();
    updateSilver();
}

function updateGold() {
    const data = metalsData.gold;

    // Apply fluctuation
    data.price10g = getRandomFluctuation(data.price10g, 0.1);
    data.price1kg = data.price10g * 100;
    data.change = getRandomFluctuation(data.change, 10);
    data.changePercent = (data.change / data.price10g) * 100;

    updateMetalDisplay('gold', data);
}

function updateSilver() {
    const data = metalsData.silver;

    // Apply fluctuation
    data.price10g = getRandomFluctuation(data.price10g, 0.2);
    data.price1kg = data.price10g * 100;
    data.change = getRandomFluctuation(data.change, 15);
    data.changePercent = (data.change / data.price10g) * 100;

    updateMetalDisplay('silver', data);
}

function updateMetalDisplay(metal, data) {
    const price10gEl = document.getElementById(`${metal}-10g`);
    const price1kgEl = document.getElementById(`${metal}-1kg`);
    const change10gEl = document.getElementById(`${metal}-10g-change`);
    const change1kgEl = document.getElementById(`${metal}-1kg-change`);
    const updateTimeEl = document.getElementById(`${metal}-update-time`);

    if (price10gEl) price10gEl.textContent = formatCurrency(data.price10g, 'INR');
    if (price1kgEl) price1kgEl.textContent = formatCurrency(data.price1kg, 'INR');

    const changeClass = data.change >= 0 ? 'positive' : 'negative';
    const changeSign = data.change >= 0 ? '+' : '';

    if (change10gEl) {
        change10gEl.className = `change ${changeClass}`;
        change10gEl.textContent = `${changeSign}₹${Math.abs(data.change).toFixed(0)} (${changeSign}${data.changePercent.toFixed(2)}%)`;
    }

    if (change1kgEl) {
        change1kgEl.className = `change ${changeClass}`;
        change1kgEl.textContent = `${changeSign}₹${Math.abs(data.change * 100).toLocaleString()}`;
    }

    if (updateTimeEl) {
        updateTimeEl.textContent = formatTime();
    }
}

function initMetalRefreshButtons() {
    const goldRefresh = document.getElementById('refresh-gold');
    const silverRefresh = document.getElementById('refresh-silver');

    if (goldRefresh) {
        goldRefresh.addEventListener('click', () => {
            goldRefresh.classList.add('spinning');
            setTimeout(() => {
                updateGold();
                goldRefresh.classList.remove('spinning');
                showToast('Gold prices updated', 'success');
            }, 1000);
        });
    }

    if (silverRefresh) {
        silverRefresh.addEventListener('click', () => {
            silverRefresh.classList.add('spinning');
            setTimeout(() => {
                updateSilver();
                silverRefresh.classList.remove('spinning');
                showToast('Silver prices updated', 'success');
            }, 1000);
        });
    }
}

// ============================================
// TRADINGVIEW CHARTS
// ============================================

function initCharts() {
    // NIFTY Chart
    if (document.getElementById('tradingview_nifty') && typeof TradingView !== 'undefined') {
        new TradingView.widget({
            "autosize": true,
            "symbol": "NSE:NIFTY",
            "interval": "D",
            "timezone": "Asia/Kolkata",
            "theme": "dark",
            "style": "1",
            "locale": "en",
            "toolbar_bg": "#0a0e17",
            "enable_publishing": false,
            "hide_top_toolbar": false,
            "hide_legend": false,
            "save_image": false,
            "container_id": "tradingview_nifty",
            "backgroundColor": "#131722",
            "gridColor": "rgba(255, 255, 255, 0.06)"
        });
    }

    // Bitcoin Chart
    if (document.getElementById('tradingview_btc') && typeof TradingView !== 'undefined') {
        new TradingView.widget({
            "autosize": true,
            "symbol": "BINANCE:BTCUSDT",
            "interval": "D",
            "timezone": "Asia/Kolkata",
            "theme": "dark",
            "style": "1",
            "locale": "en",
            "toolbar_bg": "#0a0e17",
            "enable_publishing": false,
            "hide_top_toolbar": false,
            "hide_legend": false,
            "save_image": false,
            "container_id": "tradingview_btc",
            "backgroundColor": "#131722",
            "gridColor": "rgba(255, 255, 255, 0.06)"
        });
    }
}

function initTimeframeButtons() {
    const buttons = document.querySelectorAll('.tf-btn');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const timeframe = btn.dataset.tf;
            showToast(`Timeframe changed to ${timeframe}`, 'info');
            // In a real app, this would reload the charts with new timeframe
        });
    });
}

// ============================================
// AIRDROP MANAGER
// ============================================

let airdrops = [];

function initAirdropManager() {
    loadAirdrops();
    renderAirdrops();
    initAirdropForm();
    initFormToggle();
}

function loadAirdrops() {
    const stored = localStorage.getItem(CONFIG.storageKey);
    if (stored) {
        try {
            airdrops = JSON.parse(stored);
        } catch (e) {
            airdrops = [];
        }
    }

    // Add sample airdrops if empty
    if (airdrops.length === 0) {
        airdrops = [
            {
                id: generateId(),
                name: 'LayerZero',
                estimatedValue: '$500 - $2000',
                referralLink: 'https://layerzero.network',
                daysRemaining: 45,
                status: 'HOT',
                description: 'Cross-chain messaging protocol with massive funding'
            },
            {
                id: generateId(),
                name: 'zkSync Era',
                estimatedValue: '$1000 - $5000',
                referralLink: 'https://zksync.io',
                daysRemaining: 30,
                status: 'HOT',
                description: 'Leading ZK rollup with high airdrop expectations'
            },
            {
                id: generateId(),
                name: 'Scroll',
                estimatedValue: '$200 - $800',
                referralLink: 'https://scroll.io',
                daysRemaining: 15,
                status: 'ENDING SOON',
                description: 'ZK rollup with growing ecosystem'
            }
        ];
        saveAirdrops();
    }
}

function saveAirdrops() {
    localStorage.setItem(CONFIG.storageKey, JSON.stringify(airdrops));
}

function renderAirdrops() {
    const grid = document.getElementById('airdrop-grid');
    const emptyState = document.getElementById('empty-airdrops');

    if (!grid) return;

    if (airdrops.length === 0) {
        grid.innerHTML = '';
        if (emptyState) emptyState.classList.add('visible');
        return;
    }

    if (emptyState) emptyState.classList.remove('visible');

    grid.innerHTML = airdrops.map(airdrop => createAirdropCard(airdrop)).join('');

    // Attach event listeners
    attachAirdropListeners();
}

function createAirdropCard(airdrop) {
    const badgeClass = airdrop.status === 'HOT' ? 'hot' : airdrop.status === 'NEW' ? 'new' : 'ending';

    return `
        <div class="airdrop-card" data-id="${airdrop.id}">
            <div class="airdrop-header">
                <span class="airdrop-title">${escapeHtml(airdrop.name)}</span>
                <span class="airdrop-badge ${badgeClass}">${airdrop.status}</span>
            </div>
            <div class="airdrop-body">
                <div class="airdrop-info">
                    <div class="airdrop-row">
                        <span class="airdrop-label">Estimated Value</span>
                        <span class="airdrop-value">${escapeHtml(airdrop.estimatedValue || 'TBA')}</span>
                    </div>
                    <div class="airdrop-row">
                        <span class="airdrop-label">Time Remaining</span>
                        <span class="airdrop-countdown">
                            <i class="fas fa-clock"></i>
                            ${airdrop.daysRemaining ? airdrop.daysRemaining + ' days' : 'Unknown'}
                        </span>
                    </div>
                </div>
                ${airdrop.description ? `<p class="airdrop-description">${escapeHtml(airdrop.description)}</p>` : ''}
                <div class="airdrop-actions">
                    <button class="airdrop-btn copy-btn" data-link="${escapeHtml(airdrop.referralLink)}">
                        <i class="fas fa-copy"></i> Copy Link
                    </button>
                    <button class="airdrop-btn open-btn" data-link="${escapeHtml(airdrop.referralLink)}">
                        <i class="fas fa-external-link-alt"></i> Open
                    </button>
                    <button class="airdrop-btn delete-btn" data-id="${airdrop.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function attachAirdropListeners() {
    // Copy buttons
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            const link = e.currentTarget.dataset.link;
            try {
                await navigator.clipboard.writeText(link);
                showToast('Link copied to clipboard!', 'success');
            } catch (err) {
                showToast('Failed to copy link', 'error');
            }
        });
    });

    // Open buttons
    document.querySelectorAll('.open-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const link = e.currentTarget.dataset.link;
            window.open(link, '_blank');
        });
    });

    // Delete buttons
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.currentTarget.dataset.id;
            if (confirm('Are you sure you want to delete this airdrop?')) {
                deleteAirdrop(id);
            }
        });
    });
}

function deleteAirdrop(id) {
    airdrops = airdrops.filter(a => a.id !== id);
    saveAirdrops();
    renderAirdrops();
    showToast('Airdrop deleted', 'success');
}

function initAirdropForm() {
    const form = document.getElementById('airdrop-form');
    const previewBtn = document.getElementById('preview-airdrop');
    const modal = document.getElementById('preview-modal');
    const closeModal = document.getElementById('close-preview');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            addAirdrop();
        });
    }

    if (previewBtn) {
        previewBtn.addEventListener('click', showPreview);
    }

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            modal.classList.remove('visible');
        });
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('visible');
            }
        });
    }
}

function getFormData() {
    return {
        id: generateId(),
        name: document.getElementById('airdrop-name')?.value || '',
        estimatedValue: document.getElementById('estimated-value')?.value || '',
        referralLink: document.getElementById('referral-link')?.value || '',
        daysRemaining: parseInt(document.getElementById('days-remaining')?.value) || null,
        status: document.getElementById('airdrop-status')?.value || 'NEW',
        description: document.getElementById('airdrop-description')?.value || ''
    };
}

function showPreview() {
    const data = getFormData();
    const modal = document.getElementById('preview-modal');
    const content = document.getElementById('preview-content');

    if (!data.name || !data.referralLink) {
        showToast('Please fill in required fields', 'error');
        return;
    }

    if (content) {
        content.innerHTML = createAirdropCard(data);
    }

    if (modal) {
        modal.classList.add('visible');
    }
}

function addAirdrop() {
    const data = getFormData();

    if (!data.name || !data.referralLink) {
        showToast('Please fill in required fields', 'error');
        return;
    }

    airdrops.unshift(data);
    saveAirdrops();
    renderAirdrops();

    // Reset form
    document.getElementById('airdrop-form')?.reset();

    showToast('Airdrop added successfully!', 'success');
}

function initFormToggle() {
    const formHeader = document.querySelector('.form-header');
    const form = document.getElementById('airdrop-form');
    const toggleBtn = document.getElementById('toggle-form');

    if (formHeader && form && toggleBtn) {
        // Start with form visible
        form.classList.add('visible');
        toggleBtn.classList.add('rotated');

        formHeader.addEventListener('click', () => {
            form.classList.toggle('visible');
            toggleBtn.classList.toggle('rotated');
        });
    }
}

// ============================================
// PARALLAX & 3D EFFECTS
// ============================================

function initParallaxEffects() {
    const layers = document.querySelectorAll('.parallax-layer');
    const floatingCoins = document.querySelectorAll('.floating-coin');

    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrollY = window.scrollY;

                // Parallax layers
                layers.forEach((layer, index) => {
                    const speed = (index + 1) * 0.1;
                    layer.style.transform = `translateY(${scrollY * speed}px)`;
                });

                // Floating coins
                floatingCoins.forEach((coin, index) => {
                    const speed = (index + 1) * 0.05;
                    const rotation = scrollY * 0.02;
                    coin.style.transform = `translateY(${scrollY * speed}px) rotate(${rotation}deg)`;
                });

                ticking = false;
            });

            ticking = true;
        }
    });
}

function init3DTiltEffect() {
    const cards = document.querySelectorAll('.market-panel, .metal-card, .chart-container');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
    });
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icon = type === 'success' ? 'fa-check-circle' :
                 type === 'error' ? 'fa-exclamation-circle' :
                 'fa-info-circle';

    toast.innerHTML = `
        <i class="fas ${icon}"></i>
        <span class="toast-message">${message}</span>
        <button class="toast-close"><i class="fas fa-times"></i></button>
    `;

    container.appendChild(toast);

    // Close button
    toast.querySelector('.toast-close').addEventListener('click', () => {
        toast.remove();
    });

    // Auto remove
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100px)';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// ============================================
// SMOOTH SCROLL
// ============================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ============================================
// INITIALIZATION
// ============================================

function init() {
    // Initial updates
    updateHeaderTime();
    initCryptoTicker();
    updateIndianMarket();
    updateCryptoMarket();
    updateMetals();
    initMetalRefreshButtons();
    initAirdropManager();
    initParallaxEffects();
    init3DTiltEffect();
    initTimeframeButtons();
    initSmoothScroll();

    // Initialize TradingView charts after a delay to ensure DOM is ready
    setTimeout(initCharts, 1000);

    // Set up intervals
    setInterval(updateHeaderTime, 1000);
    setInterval(updateTickerPrices, CONFIG.tickerUpdateInterval);
    setInterval(() => {
        updateIndianMarket();
        updateCryptoMarket();
        updateMetals();
    }, CONFIG.updateInterval);

    console.log('Mishra Trading Dashboard initialized successfully!');
}

// Start the application
document.addEventListener('DOMContentLoaded', init);
