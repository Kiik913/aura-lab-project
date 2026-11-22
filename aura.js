function saveTheme() {
  const theme = {
    bgStart: document.getElementById('bgStart').value,
    bgEnd: document.getElementById('bgEnd').value,
    accent1: document.getElementById('accent1').value,
    accent2: document.getElementById('accent2').value,
    cardBg: document.getElementById('cardBg').value,
  };
  localStorage.setItem('mcTheme', JSON.stringify(theme));
  applyMcTheme(theme);
  alert('Theme saved successfully! ✓');
}
function applyMcTheme(theme) {
  const root = document.documentElement;
  root.style.setProperty('--bg-start', theme.bgStart);
  root.style.setProperty('--bg-end', theme.bgEnd);
  root.style.setProperty('--accent-1', theme.accent1);
  root.style.setProperty('--accent-2', theme.accent2);
  root.style.setProperty('--card-bg', hexToRgba(theme.cardBg, 0.85));
}
function loadSavedTheme() {
  const saved = localStorage.getItem('mcTheme');
  if (!saved) return;
  try {
    const theme = JSON.parse(saved);
    document.getElementById('bgStart').value = theme.bgStart;
    document.getElementById('bgEnd').value = theme.bgEnd;
    document.getElementById('accent1').value = theme.accent1;
    document.getElementById('accent2').value = theme.accent2;
    document.getElementById('cardBg').value = theme.cardBg;
    applyMcTheme(theme);
  } catch (e) {}
}
document.getElementById('saveThemeBtn').addEventListener('click', saveTheme);
window.addEventListener('DOMContentLoaded', loadSavedTheme);

// Load theme when page loads
window.addEventListener('DOMContentLoaded', loadSavedTheme);
const RATING_LAST_SHOWN_KEY = "rating_last_shown";
const RATING_DELAY_MS = 25000; // 25s

function openRatingPopup() {
  const popup = document.getElementById("ratingPopup");
  if (!popup) return;
  popup.style.display = "flex";
}

function closeRatingPopup() {
  const popup = document.getElementById("ratingPopup");
  if (!popup) return;
  popup.style.display = "none";
  localStorage.setItem(RATING_LAST_SHOWN_KEY, new Date().toDateString());
}

const searchPopup = document.getElementById("searchPopup");
const searchPopupClose = document.getElementById("searchPopupClose");

function renderCards(filterText) {
  cardsContainer.innerHTML = "";
  const q = filterText.trim().toLowerCase();
  const filtered = !q
    ? sitesData
    : sitesData.filter(s => {
        const hay = `${s.title} ${s.desc}`.toLowerCase();
        return hay.includes(q);
      });

  if (!filtered.length && q) {
    if (searchPopup) searchPopup.style.display = "flex";   // show popup
    return;
  }
 
  if (searchPopup) searchPopup.style.display = "none";

  filtered.forEach(site => {
    const card = createCard(site);
    cardsContainer.appendChild(card);
  });
}

if (searchPopupClose) {
  searchPopupClose.addEventListener("click", () => {
    searchPopup.style.display = "none";
  });
}

searchInput.addEventListener("input", () => renderCards(searchInput.value));
clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  renderCards("");
});

function renderSites(filteredSites) {
  const grid = document.getElementById("cardsGrid");
  const popup = document.getElementById("searchPopup");

  grid.innerHTML = "";

  if (!filteredSites.length) {
    popup.style.display = "flex";   // show popup
    return;
  }

  popup.style.display = "none";

  filteredSites.forEach(site => {
    // your existing card creation code
  });
}

document.getElementById("searchPopupClose").addEventListener("click", () => {
  document.getElementById("searchPopup").style.display = "none";
});

const scrollBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
  if (window.scrollY > 260) {
    scrollBtn.style.display = 'flex';
  } else {
    scrollBtn.style.display = 'none';
  }
});

scrollBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
// how many milliseconds before showing rating popup (e.g. 2 minutes)
const RATING_DELAY = 2 * 60 * 1000; // 2 minutes

// your Instagram handle + link
const INSTAGRAM_ID = "@kavyanthub";
const INSTAGRAM_URL = "https://www.instagram.com/kavyanthub/";

let ratingShown = false;

function showRatingPopup() {
  if (ratingShown) return;
  ratingShown = true;
  const popup = document.getElementById("ratingPopup");
  if (popup) popup.classList.add("active");
}

function closeRatingPopup() {
  const popup = document.getElementById("ratingPopup");
  if (popup) popup.classList.remove("active");
}

// init timer and star logic once when page loads
window.addEventListener("DOMContentLoaded", () => {
  // show popup after delay
  setTimeout(showRatingPopup, RATING_DELAY);

  const stars = document.querySelectorAll("#ratingStars span");
  const msg = document.getElementById("ratingMessage");

  stars.forEach(star => {
    star.addEventListener("click", () => {
      const value = parseInt(star.dataset.value, 10);

      // highlight selected stars
      stars.forEach(s => {
        const v = parseInt(s.dataset.value, 10);
        s.classList.toggle("active", v <= value);
      });

      if (value < 5) {
        msg.innerHTML =
          `Thanks for the feedback! If something felt off, ` +
          `message me on Instagram <a href="${INSTAGRAM_URL}" target="_blank" rel="noopener noreferrer">${INSTAGRAM_ID}</a>.<br>` +
          `Your problem will get a solution in a few days.`;
      } else {
        msg.textContent = "Thank you for the 5⭐! You’re awesome.";
      }
    });
  });
});
const updates = [
	{
  version: "2.3.23",
  codeName: "API Galaxy",
  date: "6 September 2026",
  changes: [
    "🚀 Added 47 new resources across APIs, developer tools, games, AI, finance, media, education, and utilities.",
    "🧩 Added notpron — Level 2, a classic browser-based riddle and lateral-thinking puzzle experience.",
    "🤖 Added Lenz for multi-model AI fact-checking, claim research, source verification, and cited verdicts.",
    "📱 Added Color Changing Camera and Pika! Charging Show for Android and iOS personalization and AR experiences.",
    "📸 Added Unsplash API for accessing high-quality photos and image resources programmatically.",
    "▶️ Added YouTube Data API v3 for channels, videos, playlists, authentication, and developer integrations.",
    "🎬 Added Watchmode API for movie and TV streaming availability, sources, regions, and releases.",
    "☁️ Added GetPantry Cloud for simple cloud-based JSON data storage.",
    "💼 Added Clearbit for company and person data enrichment and business integrations.",
    "🎨 Added waifu.pics for categorized anime image API access.",
    "🎮 Added IGDB API Docs for game metadata, platforms, genres, covers, and related information.",
    "💬 Added Discord developer documentation covering bots, OAuth2, interactions, gateway, and application commands.",
    "📰 Added WorldNewsAPI and Random Data API for news aggregation and test-data generation.",
    "💱 Added ExchangeRate-API for currency conversion and exchange-rate data.",
    "🔗 Added Svix for managed webhooks, retries, signing, replay protection, and integrations.",
    "📊 Added Kroki for generating diagrams from PlantUML, Graphviz, and other diagram languages.",
    "📝 Added Google Docs API for programmatic document creation and editing.",
    "🐶 Added HTTP Status Dogs as a fun HTTP status-code reference.",
    "📍 Added Geokeo for geocoding, reverse geocoding, address validation, and location services.",
    "🧪 Added Machinet for AI-powered unit-test generation and automated testing workflows.",
    "🎟️ Added Ticketmaster Developer API for events, venues, attractions, and ticketing data.",
    "📄 Added iLovePDF Developer API and CloudConvert API for powerful document and file conversion workflows.",
    "🧠 Added Ollama for running and interacting with local open-source LLMs through a REST API.",
    "📖 Added Free Dictionary API for definitions, phonetics, pronunciations, examples, synonyms, and antonyms.",
    "🌦️ Added OpenWeatherMap API for weather conditions, forecasts, alerts, maps, and related data.",
    "📈 Added Alpha Vantage and Yahoo Finance for financial markets, stocks, forex, crypto, charts, and market information.",
    "🃏 Added Deck of Cards API for card-game simulations, shuffling, drawing, and deck management.",
    "🌐 Added WordPress REST API for programmatic access to WordPress content and media.",
    "🎵 Added Spotify for Developers for music metadata, playback, recommendations, and integrations.",
    "🎙️ Added Podcast Index for discovering podcasts and integrating podcast metadata.",
    "🗣️ Added Deepgram Developers for speech-to-text, audio intelligence, and real-time transcription.",
    "✨ Added Zen Quotes API for inspirational quote generation and search.",
    "🥗 Added Open Food Facts Data for food products, ingredients, nutrition information, labels, and photos.",
    "💳 Added Stripe Documentation for payments, billing, Connect, and financial API development.",
    "📧 Added Resend Documentation for transactional email APIs, domains, bounces, and webhooks.",
    "🎌 Added trace.moe for anime screenshot-based source and episode searching.",
    "✅ Added TickTick Developer API for tasks, reminders, lists, calendars, and productivity integrations.",
    "📊 Added Alpaca Markets API for market data, paper trading, and algorithmic trading integrations.",
    "🚀 Added NASA API Portal for astronomy, Earth science, Mars, NEO, APOD, and other space datasets.",
    "🎥 Added TMDB API documentation for movie, TV, person, image, rating, and watch-provider data.",
    "📅 Added DigiDates for date calculations, duration conversion, time zones, and historical-date tools.",
    "✈️ Added OpenSky Network API for real-time and historical aviation and aircraft-position data.",
    "🎞️ Added Hyperframes by HeyGen, an open-source library for programmatic animated video frames and transitions.",
    "🌌 Expanded the Aura Lab developer ecosystem with a major collection of APIs, data services, creative tools, and experimental resources.",
    "⚡ Expanded API-focused resources for building future Aura Lab features and integrations."
  ]
},
];
window.addEventListener("DOMContentLoaded", () => {
    
    const content = document.getElementById("updateContent");
    const overlay = document.getElementById("updateOverlay");
    const showBtn = document.getElementById("showUpdates");
    const closeBtn = document.getElementById("closePopup");
 
    if (!content || !overlay || !showBtn || !closeBtn) {
        console.error("Update Log HTML elements not found.");
        return;
    }

    content.innerHTML = "";

    updates.forEach(update => {

        const card = document.createElement("div");
        card.className = "version";

        card.innerHTML = `
            <h3>Version ${update.version}${update.codeName ? " • " + update.codeName : ""}</h3>
            <small>${update.date}</small>

            <ul>
                ${update.changes.map(c => `<li>${c}</li>`).join("")}
            </ul>
        `;

        content.appendChild(card);
    });

    showBtn.addEventListener("click", () => {
        overlay.classList.add("show");
    });

    closeBtn.addEventListener("click", () => {
        overlay.classList.remove("show");
    });

    overlay.addEventListener("click", (e) => {
        if (e.target === overlay) {
            overlay.classList.remove("show");
        }
    });

});
