const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");
const statusText = document.getElementById("statusText");
const themeToggle = document.getElementById("themeToggle");
const fontToggle = document.getElementById("fontToggle");
const searchBtn = document.getElementById("searchBtn");
const cityChips = document.querySelectorAll(".city-chip");
const mapStatus = document.getElementById("mapStatus");
const apiKey = "0a7fbd6cacbe9d943b8c5c17f408061a";

const text = {
    en: {
        eyebrow: "Live weather studio",
        heroKicker: "Forecasts with atmosphere",
        heroTitle: "Tanish Ka Mausam Vibhag.",
        heroCopy: "Search any city, town, or location to reveal a polished live snapshot with stronger type, layered visuals, and responsive motion.",
        inputLabel: "Town or location",
        inputPlaceholder: "Try Bandra, Shimla, Brooklyn, or Tokyo",
        search: "Search forecast",
        fetching: "Fetching...",
        fontOn: "Hindi",
        fontOff: "English",
        dark: "Dark mode",
        light: "Light mode",
        mapLabel: "Pick on map",
        mapHelp: "Click anywhere on the map to select a town, neighborhood, or exact point.",
        mapLoading: "Interactive map loading...",
        mapReady: "Map ready. Click any location to get weather.",
        mapFailed: "Map could not load. Check your internet connection.",
        current: "Current conditions",
        ready: "Ready when you are.",
        emptyTitle: "No city selected yet",
        emptyCopy: "Search above to reveal the live weather card.",
        enterTitle: "Enter a location",
        enterCopy: "Type any town, city, district, or region above and we will fetch the weather.",
        enterStatus: "Add a town or location to begin.",
        findTitle: "Finding location",
        findCopy: "Matching \"{city}\" to the closest town or place in the weather database.",
        findStatus: "Looking up {city}...",
        missingTitle: "Location not found",
        missingCopy: "Try adding a state or country, like Pune, IN or Cambridge, GB.",
        missingStatus: "Location not found.",
        loadTitle: "Loading weather",
        loadCopy: "Pulling live conditions for {location}.",
        loadStatus: "Fetching weather for {location}...",
        badTitle: "Weather unavailable",
        badCopy: "We found the place, but the live weather could not be loaded right now.",
        badPointCopy: "That point was selected successfully, but live weather could not be loaded.",
        badStatus: "Weather unavailable for that location.",
        errTitle: "Something went wrong",
        errCopy: "Check your internet connection or try again in a moment.",
        errStatus: "Unable to fetch weather right now.",
        updated: "Updated for {location}.",
        feels: "Feels like {temp}\u00b0C",
        liveCopy: "Humidity, wind, and pressure updated from the current live conditions.",
        humidity: "Humidity",
        wind: "Wind",
        pressure: "Pressure",
        picked: "Selected {lat}, {lng}. Resolving location...",
        pickedLabel: "Selected {location}",
        pickedMarker: "Selected location",
        lookupFail: "Map location selected, but address lookup failed.",
        showing: "Showing {location} on the map."
    },
    hi: {
        eyebrow: "\u0932\u093e\u0907\u0935 \u092e\u094c\u0938\u092e \u0938\u094d\u091f\u0942\u0921\u093f\u092f\u094b",
        heroKicker: "\u0905\u0902\u0926\u093e\u091c \u0915\u0947 \u0938\u093e\u0925 \u092e\u094c\u0938\u092e \u092a\u0942\u0930\u094d\u0935\u093e\u0928\u0941\u092e\u093e\u0928",
        heroTitle: "\u0924\u0928\u093f\u0937 \u0915\u093e \u092e\u094c\u0938\u092e \u0935\u093f\u092d\u093e\u0917\u0964",
        heroCopy: "\u0915\u093f\u0938\u0940 \u092d\u0940 \u0936\u0939\u0930, \u0915\u0938\u094d\u092c\u0947 \u092f\u093e \u0932\u094b\u0915\u0947\u0936\u0928 \u0915\u094b \u0916\u094b\u091c\u0947\u0902 \u0914\u0930 \u0932\u093e\u0907\u0935 \u092e\u094c\u0938\u092e \u0926\u0947\u0916\u0947\u0902\u0964",
        inputLabel: "\u0936\u0939\u0930 \u092f\u093e \u0932\u094b\u0915\u0947\u0936\u0928",
        inputPlaceholder: "\u091c\u0948\u0938\u0947 \u092c\u093e\u0902\u0926\u094d\u0930\u093e, \u0936\u093f\u092e\u0932\u093e, \u092c\u094d\u0930\u0941\u0915\u0932\u093f\u0928 \u092f\u093e \u091f\u094b\u0915\u094d\u092f\u094b",
        search: "\u092e\u094c\u0938\u092e \u0916\u094b\u091c\u0947\u0902",
        fetching: "\u091c\u093e\u0928\u0915\u093e\u0930\u0940 \u0932\u093e\u0908 \u091c\u093e \u0930\u0939\u0940 \u0939\u0948...",
        fontOn: "\u0939\u093f\u0902\u0926\u0940",
        fontOff: "English",
        dark: "\u0921\u093e\u0930\u094d\u0915 \u092e\u094b\u0921",
        light: "\u0932\u093e\u0907\u091f \u092e\u094b\u0921",
        mapLabel: "\u092e\u0948\u092a \u092a\u0930 \u091a\u0941\u0928\u0947\u0902",
        mapHelp: "\u092e\u0948\u092a \u092a\u0930 \u0915\u0939\u0940\u0902 \u092d\u0940 \u0915\u094d\u0932\u093f\u0915 \u0915\u0930\u0915\u0947 \u0936\u0939\u0930, \u0907\u0932\u093e\u0915\u093e \u092f\u093e \u0938\u0939\u0940 \u0938\u094d\u0925\u093e\u0928 \u091a\u0941\u0928\u0947\u0902\u0964",
        mapLoading: "\u0907\u0902\u091f\u0930\u090f\u0915\u094d\u091f\u093f\u0935 \u092e\u0948\u092a \u0932\u094b\u0921 \u0939\u094b \u0930\u0939\u093e \u0939\u0948...",
        mapReady: "\u092e\u0948\u092a \u0924\u0948\u092f\u093e\u0930 \u0939\u0948\u0964 \u0915\u093f\u0938\u0940 \u092d\u0940 \u091c\u0917\u0939 \u092a\u0930 \u0915\u094d\u0932\u093f\u0915 \u0915\u0930\u0947\u0902\u0964",
        mapFailed: "\u092e\u0948\u092a \u0932\u094b\u0921 \u0928\u0939\u0940\u0902 \u0939\u094b \u092a\u093e\u092f\u093e\u0964",
        current: "\u092e\u094c\u091c\u0942\u0926\u093e \u092e\u094c\u0938\u092e",
        ready: "\u091c\u092c \u0906\u092a \u0924\u0948\u092f\u093e\u0930 \u0939\u094b\u0902\u0964",
        emptyTitle: "\u0905\u092d\u0940 \u0915\u094b\u0908 \u0936\u0939\u0930 \u091a\u0941\u0928\u093e \u0928\u0939\u0940\u0902 \u0917\u092f\u093e",
        emptyCopy: "\u0932\u093e\u0907\u0935 \u092e\u094c\u0938\u092e \u0915\u093e\u0930\u094d\u0921 \u0926\u0947\u0916\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u090a\u092a\u0930 \u0916\u094b\u091c\u0947\u0902\u0964",
        enterTitle: "\u0932\u094b\u0915\u0947\u0936\u0928 \u0926\u0930\u094d\u091c \u0915\u0930\u0947\u0902",
        enterCopy: "\u090a\u092a\u0930 \u0915\u094b\u0908 \u092d\u0940 \u0936\u0939\u0930, \u0915\u0938\u094d\u092c\u093e, \u091c\u093f\u0932\u093e \u092f\u093e \u0915\u094d\u0937\u0947\u0924\u094d\u0930 \u0932\u093f\u0916\u0947\u0902, \u0939\u092e \u092e\u094c\u0938\u092e \u0926\u093f\u0916\u093e \u0926\u0947\u0902\u0917\u0947\u0964",
        enterStatus: "\u0936\u0941\u0930\u0942 \u0915\u0930\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u0915\u094b\u0908 \u0936\u0939\u0930 \u092f\u093e \u0932\u094b\u0915\u0947\u0936\u0928 \u0932\u093f\u0916\u0947\u0902\u0964",
        findTitle: "\u0932\u094b\u0915\u0947\u0936\u0928 \u0922\u0942\u0902\u0922\u0940 \u091c\u093e \u0930\u0939\u0940 \u0939\u0948",
        findCopy: "\"{city}\" \u0938\u0947 \u092e\u093f\u0932\u0924\u0940-\u091c\u0941\u0932\u0924\u0940 \u0938\u092c\u0938\u0947 \u0915\u0930\u0940\u092c \u0915\u0940 \u091c\u0917\u0939 \u0916\u094b\u091c\u0940 \u091c\u093e \u0930\u0939\u0940 \u0939\u0948\u0964",
        findStatus: "{city} \u0916\u094b\u091c\u093e \u091c\u093e \u0930\u0939\u093e \u0939\u0948...",
        missingTitle: "\u0932\u094b\u0915\u0947\u0936\u0928 \u0928\u0939\u0940\u0902 \u092e\u093f\u0932\u0940",
        missingCopy: "\u0930\u093e\u091c\u094d\u092f \u092f\u093e \u0926\u0947\u0936 \u091c\u094b\u0921\u093c\u0915\u0930 \u0926\u0947\u0916\u0947\u0902, \u091c\u0948\u0938\u0947 Pune, IN \u092f\u093e Cambridge, GB\u0964",
        missingStatus: "\u0932\u094b\u0915\u0947\u0936\u0928 \u0928\u0939\u0940\u0902 \u092e\u093f\u0932\u0940\u0964",
        loadTitle: "\u092e\u094c\u0938\u092e \u0932\u094b\u0921 \u0939\u094b \u0930\u0939\u093e \u0939\u0948",
        loadCopy: "{location} \u0915\u0947 \u0932\u093e\u0907\u0935 \u092e\u094c\u0938\u092e \u0915\u0940 \u091c\u093e\u0928\u0915\u093e\u0930\u0940 \u0932\u093e\u0908 \u091c\u093e \u0930\u0939\u0940 \u0939\u0948\u0964",
        loadStatus: "{location} \u0915\u093e \u092e\u094c\u0938\u092e \u0932\u093e\u092f\u093e \u091c\u093e \u0930\u0939\u093e \u0939\u0948...",
        badTitle: "\u092e\u094c\u0938\u092e \u0909\u092a\u0932\u092c\u094d\u0927 \u0928\u0939\u0940\u0902 \u0939\u0948",
        badCopy: "\u091c\u0917\u0939 \u092e\u093f\u0932 \u0917\u0908, \u0932\u0947\u0915\u093f\u0928 \u0905\u092d\u0940 \u0932\u093e\u0907\u0935 \u092e\u094c\u0938\u092e \u0932\u094b\u0921 \u0928\u0939\u0940\u0902 \u0939\u094b \u0938\u0915\u093e\u0964",
        badPointCopy: "\u0938\u094d\u0925\u093e\u0928 \u091a\u0941\u0928\u093e \u0917\u092f\u093e, \u0932\u0947\u0915\u093f\u0928 \u0932\u093e\u0907\u0935 \u092e\u094c\u0938\u092e \u0932\u094b\u0921 \u0928\u0939\u0940\u0902 \u0939\u094b \u0938\u0915\u093e\u0964",
        badStatus: "\u0907\u0938 \u0932\u094b\u0915\u0947\u0936\u0928 \u0915\u0947 \u0932\u093f\u090f \u092e\u094c\u0938\u092e \u0909\u092a\u0932\u092c\u094d\u0927 \u0928\u0939\u0940\u0902 \u0939\u0948\u0964",
        errTitle: "\u0915\u0941\u091b \u0917\u0932\u0924 \u0939\u094b \u0917\u092f\u093e",
        errCopy: "\u0905\u092a\u0928\u093e \u0907\u0902\u091f\u0930\u0928\u0947\u091f \u0915\u0928\u0947\u0915\u094d\u0936\u0928 \u091c\u093e\u0902\u091a\u0947\u0902 \u092f\u093e \u0925\u094b\u0921\u093c\u0940 \u0926\u0947\u0930 \u092c\u093e\u0926 \u092b\u093f\u0930 \u0915\u094b\u0936\u093f\u0936 \u0915\u0930\u0947\u0902\u0964",
        errStatus: "\u0905\u092d\u0940 \u092e\u094c\u0938\u092e \u0928\u0939\u0940\u0902 \u0932\u093e\u092f\u093e \u091c\u093e \u0938\u0915\u093e\u0964",
        updated: "{location} \u0915\u0947 \u0932\u093f\u090f \u092e\u094c\u0938\u092e \u0905\u092a\u0921\u0947\u091f \u0939\u094b \u0917\u092f\u093e\u0964",
        feels: "\u092e\u0939\u0938\u0942\u0938 \u0924\u093e\u092a\u092e\u093e\u0928 {temp}\u00b0C",
        liveCopy: "\u0928\u092e\u0940, \u0939\u0935\u093e \u0914\u0930 \u0926\u092c\u093e\u0935 \u0915\u0940 \u091c\u093e\u0928\u0915\u093e\u0930\u0940 \u0932\u093e\u0907\u0935 \u092e\u094c\u0938\u092e \u0938\u0947 \u0905\u092a\u0921\u0947\u091f \u0915\u0940 \u0917\u0908 \u0939\u0948\u0964",
        humidity: "\u0928\u092e\u0940",
        wind: "\u0939\u0935\u093e",
        pressure: "\u0926\u092c\u093e\u0935",
        picked: "{lat}, {lng} \u091a\u0941\u0928\u093e \u0917\u092f\u093e\u0964 \u0932\u094b\u0915\u0947\u0936\u0928 \u092a\u0924\u093e \u0915\u0940 \u091c\u093e \u0930\u0939\u0940 \u0939\u0948...",
        pickedLabel: "{location} \u091a\u0941\u0928\u093e \u0917\u092f\u093e",
        pickedMarker: "\u091a\u0941\u0928\u0940 \u0917\u0908 \u0932\u094b\u0915\u0947\u0936\u0928",
        lookupFail: "\u092e\u0948\u092a \u0932\u094b\u0915\u0947\u0936\u0928 \u091a\u0941\u0928\u0940 \u0917\u0908, \u0932\u0947\u0915\u093f\u0928 \u092a\u0924\u093e \u0928\u0939\u0940\u0902 \u092e\u093f\u0932 \u0938\u0915\u093e\u0964",
        showing: "\u092e\u0948\u092a \u092a\u0930 {location} \u0926\u093f\u0916\u093e\u092f\u093e \u091c\u093e \u0930\u0939\u093e \u0939\u0948\u0964"
    }
};

const weatherHi = {
    "clear sky": "\u0938\u093e\u092b \u0906\u0938\u092e\u093e\u0928",
    "few clouds": "\u0939\u0932\u094d\u0915\u0947 \u092c\u093e\u0926\u0932",
    "scattered clouds": "\u092c\u093f\u0916\u0930\u0947 \u092c\u093e\u0926\u0932",
    "broken clouds": "\u091f\u0942\u091f\u0947 \u092c\u093e\u0926\u0932",
    "overcast clouds": "\u0918\u0928\u0947 \u092c\u093e\u0926\u0932",
    "mist": "\u0927\u0941\u0902\u0927",
    "haze": "\u0927\u0941\u0902\u0927\u0932\u093e\u092a\u0928",
    "dust": "\u0927\u0942\u0932",
    "fog": "\u0915\u094b\u0939\u0930\u093e",
    "light rain": "\u0939\u0932\u094d\u0915\u0940 \u092c\u093e\u0930\u093f\u0936",
    "moderate rain": "\u092e\u0927\u094d\u092f\u092e \u092c\u093e\u0930\u093f\u0936",
    "heavy intensity rain": "\u0924\u0947\u091c \u092c\u093e\u0930\u093f\u0936",
    "light snow": "\u0939\u0932\u094d\u0915\u0940 \u092c\u0930\u094d\u092b\u092c\u093e\u0930\u0940",
    "snow": "\u092c\u0930\u094d\u092b\u092c\u093e\u0930\u0940",
    "thunderstorm": "\u0917\u0930\u091c \u0915\u0947 \u0938\u093e\u0925 \u0924\u0942\u092b\u093e\u0928",
    "drizzle": "\u092b\u0941\u0939\u093e\u0930"
};

let lang = "en";
let map;
let marker;
let currentView = { type: "empty" };
let latestWeather = null;
let lastStatusKey = { key: "ready" };
let lastMapKey = { key: "mapLoading" };

function tr(key, vars = {}) {
    const value = (text[lang] && text[lang][key]) || text.en[key] || key;
    return value.replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? "");
}

function rememberStatus(key, vars) {
    lastStatusKey = { key, vars };
    statusText.textContent = tr(key, vars);
}

function rememberMap(key, vars) {
    lastMapKey = { key, vars };
    if (mapStatus) {
        mapStatus.textContent = tr(key, vars);
    }
}

function setLoadingState(isLoading) {
    document.body.classList.toggle("is-loading", isLoading);
    searchBtn.textContent = isLoading ? tr("fetching") : tr("search");
}

function applyTheme(mode) {
    const dark = mode === "dark";
    document.body.classList.toggle("dark-mode", dark);
    themeToggle.textContent = dark ? tr("light") : tr("dark");
}

function escapeHtml(textValue) {
    return String(textValue).replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "\"": "&quot;",
        "'": "&#39;"
    }[char]));
}

function titleCase(value) {
    return value.replace(/\b\w/g, (char) => char.toUpperCase());
}

function translateWeather(description) {
    return lang === "hi" ? (weatherHi[description.toLowerCase()] || description) : titleCase(description);
}

function buildLocationLabel(place) {
    if (!place) {
        return "";
    }
    return [place.name, place.state, place.country].filter(Boolean).join(", ");
}

function renderEmpty() {
    currentView = { type: "empty" };
    latestWeather = null;
    weatherResult.innerHTML = `
        <div class="empty-state">
            <div>
                <p class="empty-title">${tr("emptyTitle")}</p>
                <p class="empty-copy">${tr("emptyCopy")}</p>
            </div>
        </div>
    `;
}

function renderMessage(titleKey, copyKey, vars = {}) {
    currentView = { type: "message", titleKey, copyKey, vars };
    latestWeather = null;
    weatherResult.innerHTML = `
        <div class="empty-state">
            <div>
                <p class="empty-title">${tr(titleKey, vars)}</p>
                <p class="empty-copy">${tr(copyKey, vars)}</p>
            </div>
        </div>
    `;
    weatherResult.classList.add("show");
}

function renderWeather(data, resolvedPlace) {
    const locationLabel = buildLocationLabel(resolvedPlace);
    const description = translateWeather(data.weather[0].description);
    latestWeather = { data, resolvedPlace };
    currentView = { type: "weather" };
    document.body.dataset.weather = data.weather[0].main.toLowerCase();
    weatherResult.innerHTML = `
        <article class="weather-card">
            <div class="weather-top">
                <div class="weather-location">
                    <p>${escapeHtml(locationLabel || data.sys.country)}</p>
                    <h2>${escapeHtml(data.name)}</h2>
                </div>
                <p class="weather-badge">${escapeHtml(description)}</p>
            </div>
            <div class="weather-main">
                <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="${escapeHtml(description)}">
                <div>
                    <div class="temp-row">
                        <p class="temperature">${Math.round(data.main.temp)}&deg;C</p>
                        <p class="weather-meta">${tr("feels", { temp: Math.round(data.main.feels_like) })}</p>
                    </div>
                    <p class="weather-meta">${tr("liveCopy")}</p>
                </div>
            </div>
            <div class="metrics">
                <div class="metric">
                    <span class="metric-label">${tr("humidity")}</span>
                    <p class="metric-value">${data.main.humidity}%</p>
                </div>
                <div class="metric">
                    <span class="metric-label">${tr("wind")}</span>
                    <p class="metric-value">${data.wind.speed} m/s</p>
                </div>
                <div class="metric">
                    <span class="metric-label">${tr("pressure")}</span>
                    <p class="metric-value">${data.main.pressure} hPa</p>
                </div>
            </div>
        </article>
    `;
    weatherResult.classList.add("show");
    rememberStatus("updated", { location: locationLabel || data.name });
}

function applyLanguage(mode) {
    lang = mode === "hindi" ? "hi" : "en";
    document.body.classList.toggle("hindi-font", lang === "hi");
    document.documentElement.lang = lang;
    fontToggle.textContent = lang === "hi" ? tr("fontOff") : tr("fontOn");
    document.getElementById("eyebrowText").textContent = tr("eyebrow");
    document.getElementById("heroKickerText").textContent = tr("heroKicker");
    document.getElementById("heroTitle").textContent = tr("heroTitle");
    document.getElementById("heroCopyText").textContent = tr("heroCopy");
    document.getElementById("inputLabelText").textContent = tr("inputLabel");
    cityInput.placeholder = tr("inputPlaceholder");
    document.getElementById("mapLabelText").textContent = tr("mapLabel");
    document.getElementById("mapHelpText").textContent = tr("mapHelp");
    document.getElementById("currentConditionsText").textContent = tr("current");
    setLoadingState(document.body.classList.contains("is-loading"));
    applyTheme(document.body.classList.contains("dark-mode") ? "dark" : "light");
    if (latestWeather) {
        renderWeather(latestWeather.data, latestWeather.resolvedPlace);
    } else if (currentView.type === "message") {
        renderMessage(currentView.titleKey, currentView.copyKey, currentView.vars);
    } else {
        renderEmpty();
    }
    rememberStatus(lastStatusKey.key, lastStatusKey.vars);
    rememberMap(lastMapKey.key, lastMapKey.vars);
}

async function resolvePlace(query) {
    const url = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(query)}&limit=5&appid=${apiKey}`;
    const response = await fetch(url);
    const places = await response.json();
    if (!response.ok || !Array.isArray(places) || places.length === 0) {
        return null;
    }
    return places[0];
}

async function fetchWeatherByCoordinates(lat, lon, locationLabel) {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();
    if (!response.ok || Number(data.cod) === 404) {
        return null;
    }
    return {
        data,
        resolvedPlace: locationLabel ? { name: locationLabel, country: data.sys?.country || "", state: "" } : null
    };
}

async function reverseGeocode(lat, lng) {
    const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lng)}`;
    const response = await fetch(url, { headers: { Accept: "application/json" } });
    if (!response.ok) {
        return null;
    }
    return response.json();
}

function reverseLocationLabel(result, lat, lng) {
    if (!result) {
        return `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
    }
    const address = result.address || {};
    const primary = address.city || address.town || address.village || address.hamlet || address.suburb || address.county || result.name;
    const secondary = address.state || address.region;
    const country = address.country;
    const parts = [primary, secondary, country].filter(Boolean);
    return parts.length ? parts.join(", ") : (result.display_name || `${lat.toFixed(4)}, ${lng.toFixed(4)}`);
}

function updateMarker(lat, lng, title) {
    if (!map || !window.L) {
        return;
    }
    if (!marker) {
        marker = L.marker([lat, lng]).addTo(map);
    } else {
        marker.setLatLng([lat, lng]);
    }
    if (title) {
        marker.bindPopup(escapeHtml(title));
    }
    map.panTo([lat, lng], { animate: true, duration: 0.8 });
}

async function fetchWeatherForMapSelection(lat, lng, locationLabel) {
    weatherResult.classList.remove("show");
    document.body.dataset.weather = "default";
    setLoadingState(true);
    rememberStatus("loadStatus", { location: locationLabel || tr("pickedMarker").toLowerCase() });
    renderMessage("loadTitle", "loadCopy", { location: locationLabel || tr("pickedMarker").toLowerCase() });

    try {
        const weatherPayload = await fetchWeatherByCoordinates(lat, lng, locationLabel);
        if (!weatherPayload) {
            document.body.dataset.weather = "default";
            rememberStatus("badStatus");
            renderMessage("badTitle", "badPointCopy");
            return;
        }
        renderWeather(weatherPayload.data, weatherPayload.resolvedPlace);
        updateMarker(lat, lng, locationLabel || weatherPayload.data.name);
    } catch (error) {
        document.body.dataset.weather = "default";
        rememberStatus("errStatus");
        renderMessage("errTitle", "errCopy");
    } finally {
        setLoadingState(false);
    }
}

async function handleMapSelection(lat, lng) {
    rememberMap("picked", { lat: lat.toFixed(4), lng: lng.toFixed(4) });
    try {
        const result = await reverseGeocode(lat, lng);
        const locationLabel = reverseLocationLabel(result, lat, lng);
        cityInput.value = locationLabel;
        rememberMap("pickedLabel", { location: locationLabel });
        await fetchWeatherForMapSelection(lat, lng, locationLabel);
    } catch (error) {
        rememberMap("lookupFail");
        await fetchWeatherForMapSelection(lat, lng, `${lat.toFixed(4)}, ${lng.toFixed(4)}`);
    }
}

function initMap() {
    if (!window.L) {
        rememberMap("mapFailed");
        return;
    }
    map = L.map("map").setView([20.5937, 78.9629], 4);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    map.on("click", (event) => {
        const { lat, lng } = event.latlng;
        updateMarker(lat, lng, tr("pickedMarker"));
        handleMapSelection(lat, lng);
    });
    rememberMap("mapReady");
}

async function getWeather(cityName) {
    const city = (cityName || cityInput.value).trim();
    if (!city) {
        rememberStatus("enterStatus");
        renderMessage("enterTitle", "enterCopy");
        return;
    }

    cityInput.value = city;
    weatherResult.classList.remove("show");
    document.body.dataset.weather = "default";
    setLoadingState(true);
    rememberStatus("findStatus", { city });
    renderMessage("findTitle", "findCopy", { city });

    try {
        const resolvedPlace = await resolvePlace(city);
        if (!resolvedPlace) {
            document.body.dataset.weather = "default";
            rememberStatus("missingStatus");
            renderMessage("missingTitle", "missingCopy");
            return;
        }

        const locationLabel = buildLocationLabel(resolvedPlace);
        rememberStatus("loadStatus", { location: locationLabel });
        renderMessage("loadTitle", "loadCopy", { location: locationLabel });

        const weatherPayload = await fetchWeatherByCoordinates(resolvedPlace.lat, resolvedPlace.lon, locationLabel);
        if (!weatherPayload) {
            document.body.dataset.weather = "default";
            rememberStatus("badStatus");
            renderMessage("badTitle", "badCopy");
            return;
        }

        renderWeather(weatherPayload.data, resolvedPlace);
        updateMarker(resolvedPlace.lat, resolvedPlace.lon, locationLabel);
        if (map) {
            map.setView([resolvedPlace.lat, resolvedPlace.lon], 9, { animate: true });
        }
        rememberMap("showing", { location: locationLabel });
    } catch (error) {
        document.body.dataset.weather = "default";
        rememberStatus("errStatus");
        renderMessage("errTitle", "errCopy");
    } finally {
        setLoadingState(false);
    }
}

searchBtn.addEventListener("click", () => {
    searchBtn.animate(
        [
            { transform: "scale(1)" },
            { transform: "scale(0.97)" },
            { transform: "scale(1)" }
        ],
        { duration: 180, easing: "ease-out" }
    );
    getWeather();
});

cityInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        getWeather();
    }
});

cityChips.forEach((chip) => {
    chip.addEventListener("click", () => {
        getWeather(chip.dataset.city);
    });
});

const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
    applyTheme(savedTheme);
} else {
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(prefersDark ? "dark" : "light");
}

const savedFontMode = localStorage.getItem("fontMode");
applyLanguage(savedFontMode === "hindi" ? "hindi" : "default");
rememberStatus("ready");
initMap();

themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
    localStorage.setItem("theme", nextTheme);
    applyTheme(nextTheme);
});

fontToggle.addEventListener("click", () => {
    const nextFontMode = document.body.classList.contains("hindi-font") ? "default" : "hindi";
    localStorage.setItem("fontMode", nextFontMode);
    applyLanguage(nextFontMode);
});
