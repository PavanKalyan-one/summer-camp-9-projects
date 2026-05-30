// LOADER

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader").style.display = "none";

    }, 2000);

});

// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

// SMOOTH NAVBAR SCROLL

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const section = document.querySelector(
            this.getAttribute("href")
        );

        section.scrollIntoView({
            behavior: "smooth"
        });

    });

});

// START TRADING BUTTON

function startTrading() {

    alert("🚀 Welcome to AI TRADE X 2026");

    document.getElementById("markets").scrollIntoView({

        behavior: "smooth"

    });

}

// TRADINGVIEW CHART

new TradingView.widget({

    "autosize": true,

    "symbol": "BINANCE:BTCUSDT",

    "interval": "15",

    "timezone": "Asia/Kolkata",

    "theme": "dark",

    "style": "1",

    "locale": "en",

    "toolbar_bg": "#0d1228",

    "enable_publishing": false,

    "allow_symbol_change": true,

    "details": true,

    "hotlist": true,

    "calendar": true,

    "studies": [

        "MACD@tv-basicstudies",

        "RSI@tv-basicstudies"

    ],

    "container_id": "tradingview_chart"

});

// AI PREDICTOR

function predictMarket() {

    let text = document
        .getElementById("userInput")
        .value
        .toLowerCase();

    let result = document.getElementById(
        "predictionResult"
    );

    // BTC

    if (
        text.includes("btc") ||
        text.includes("bitcoin")
    ) {

        result.innerHTML = `

      🔥 BTC Analysis:<br><br>

      Market Trend: Bullish 🚀<br>

      Resistance: $106K<br>

      Support: $101K<br>

      AI Confidence: 91%<br>

      Suggested Action: BUY

    `;

    }

    // ETH

    else if (
        text.includes("eth") ||
        text.includes("ethereum")
    ) {

        result.innerHTML = `

      ⚡ ETH Analysis:<br><br>

      Ethereum breakout detected.<br>

      Target: $5800<br>

      Risk Level: Medium<br>

      Suggested Action: HOLD 📈

    `;

    }

    // SOL

    else if (
        text.includes("sol") ||
        text.includes("solana")
    ) {

        result.innerHTML = `

      ☀ SOL Analysis:<br><br>

      Solana network volume increasing.<br>

      Strong momentum detected.<br>

      Suggested Action: BUY 🚀

    `;

    }

    // CRASH

    else if (
        text.includes("crash")
    ) {

        result.innerHTML = `

      ⚠ Market Alert:<br><br>

      High volatility detected.<br>

      Possible correction incoming.<br>

      Trade carefully.

    `;

    }

    // DEFAULT

    else {

        result.innerHTML = `

      🤖 AI Market Report:<br><br>

      Crypto market remains bullish.<br>

      BTC dominance increasing.<br>

      Best sectors: AI Coins, Gaming Tokens, Layer 2.

    `;

    }

}

// RANDOM AI SIGNAL

setInterval(() => {

    const signal = document.getElementById(
        "signalBox"
    );

    let random = Math.random();

    if (random > 0.5) {

        signal.className = "signal-box buy";

        signal.innerHTML = "BUY SIGNAL 🚀";

    }

    else {

        signal.className = "signal-box sell";

        signal.innerHTML = "SELL SIGNAL ⚠";

    }

}, 4000);

// CHART.JS PORTFOLIO GRAPH

const ctx = document.getElementById(
    "profitChart"
);

new Chart(ctx, {

    type: "line",

    data: {

        labels: [

            "Mon",
            "Tue",
            "Wed",
            "Thu",
            "Fri",
            "Sat",
            "Sun"

        ],

        datasets: [{

            label: "Portfolio Growth",

            data: [

                12000,
                14000,
                16000,
                15000,
                18000,
                21000,
                24500

            ],

            borderColor: "#00f7ff",

            backgroundColor: "rgba(0,247,255,0.2)",

            tension: 0.4,

            fill: true

        }]

    },

    options: {

        responsive: true,

        plugins: {

            legend: {

                labels: {

                    color: "white"

                }

            }

        },

        scales: {

            y: {

                ticks: {

                    color: "white"

                }

            },

            x: {

                ticks: {

                    color: "white"

                }

            }

        }

    }

});

// LIVE CRYPTO PRICES API

async function getCryptoPrices() {

    try {

        const response = await fetch(

            "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd"

        );

        const data = await response.json();

        document.getElementById(
            "btcPrice"
        ).innerHTML =
            "$" +
            data.bitcoin.usd.toLocaleString();

        document.getElementById(
            "ethPrice"
        ).innerHTML =
            "$" +
            data.ethereum.usd.toLocaleString();

    }

    catch (error) {

        console.log(error);

    }

}

// RUN API

getCryptoPrices();

setInterval(getCryptoPrices, 10000);

// SEARCH COIN

const coinSearch = document.getElementById(
    "coinSearch"
);

coinSearch.addEventListener("keyup", () => {

    let value = coinSearch.value.toLowerCase();

    if (value === "btc") {

        alert("Bitcoin Selected 🚀");

    }

    else if (value === "eth") {

        alert("Ethereum Selected ⚡");

    }

    else if (value === "sol") {

        alert("Solana Selected ☀");

    }

    else if (value === "xrp") {

        alert("XRP Selected 💎");

    }

});

// NOTIFICATION

function showNotification(message) {

    if (Notification.permission === "granted") {

        new Notification(message);

    }

}

// REQUEST PERMISSION

if (Notification.permission !== "granted") {

    Notification.requestPermission();

}

// AUTO NOTIFICATION

setInterval(() => {

    let random = Math.random();

    if (random > 0.7) {

        showNotification("🚀 BUY SIGNAL DETECTED");

    }

    else {

        showNotification("⚠ SELL SIGNAL DETECTED");

    }

}, 15000);

// CLOCK

function updateClock() {

    const now = new Date();

    const time = now.toLocaleTimeString();

    console.log("Current Time:", time);

}

setInterval(updateClock, 1000);

// FAKE LIVE USERS

let users = 1200;

setInterval(() => {

    users += Math.floor(Math.random() * 5);

    console.log(
        "Live Users:",
        users
    );

}, 5000);

// CONSOLE MESSAGE

console.log(

    "🚀 AI TRADE X 2026 LOADED SUCCESSFULLY"

);