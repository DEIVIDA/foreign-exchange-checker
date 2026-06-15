(() => {
  "use strict";

  const API_V2 = "https://api.frankfurter.dev/v2";
  const API_V1 = "https://api.frankfurter.app";
  const STORAGE_KEYS = {
    favorites: "fx-checker:favorites",
    log: "fx-checker:log",
    tab: "fx-checker:active-tab",
    pair: "fx-checker:pair",
    range: "fx-checker:range",
    ratesCache: "fx-checker:rates-cache",
  };

  const POPULAR_CODES = [
    "USD",
    "EUR",
    "GBP",
    "JPY",
    "AUD",
    "CAD",
    "CHF",
    "CNY",
  ];
  const COMPARISON_CODES = [
    "EUR",
    "GBP",
    "JPY",
    "CAD",
    "AUD",
    "CHF",
    "CNY",
    "SEK",
    "NOK",
    "PLN",
  ];
  const TICKER_PAIRS = [
    ["USD", "EUR"],
    ["USD", "JPY"],
    ["GBP", "USD"],
    ["USD", "CHF"],
    ["EUR", "GBP"],
    ["AUD", "USD"],
    ["USD", "CAD"],
    ["EUR", "JPY"],
    ["USD", "SEK"],
    ["USD", "NOK"],
  ];

  const FLAG_MAP = {
    AED: "ae",
    ARS: "ar",
    AUD: "au",
    BDT: "bd",
    BGN: "bg",
    BHD: "bh",
    BRL: "br",
    CAD: "ca",
    CHF: "ch",
    CLP: "cl",
    CNY: "cn",
    COP: "co",
    CZK: "cz",
    DKK: "dk",
    EGP: "eg",
    EUR: "eu",
    GBP: "gb",
    HKD: "hk",
    HNL: "hn",
    HRK: "hr",
    HTG: "ht",
    HUF: "hu",
    IDR: "id",
    INR: "in",
    ISK: "is",
    JOD: "jo",
    JPY: "jp",
    KES: "ke",
    KRW: "kr",
    KWD: "kw",
    LBP: "lb",
    LKR: "lk",
    MAD: "ma",
    MXN: "mx",
    MYR: "my",
    NGN: "ng",
    NOK: "no",
    NPR: "np",
    NZD: "nz",
    OMR: "om",
    PEN: "pe",
    PHP: "ph",
    PKR: "pk",
    PLN: "pl",
    QAR: "qa",
    RON: "ro",
    RUB: "ru",
    SAR: "sa",
    SEK: "se",
    SGD: "sg",
    THB: "th",
    TRY: "tr",
    TWD: "tw",
    UAH: "ua",
    USD: "us",
    VND: "vn",
    ZAR: "za",
  };

  const FALLBACK_CURRENCIES = {
    USD: "United States Dollar",
    EUR: "Euro",
    GBP: "British Pound",
    JPY: "Japanese Yen",
    AUD: "Australian Dollar",
    CAD: "Canadian Dollar",
    CHF: "Swiss Franc",
    CNY: "Chinese Yuan",
    SEK: "Swedish Krona",
    NOK: "Norwegian Krone",
    DKK: "Danish Krone",
    PLN: "Polish Zloty",
    CZK: "Czech Koruna",
    HUF: "Hungarian Forint",
    RON: "Romanian Leu",
    BGN: "Bulgarian Lev",
    TRY: "Turkish Lira",
    BRL: "Brazilian Real",
    MXN: "Mexican Peso",
    INR: "Indian Rupee",
    KRW: "South Korean Won",
    SGD: "Singapore Dollar",
    HKD: "Hong Kong Dollar",
    NZD: "New Zealand Dollar",
    THB: "Thai Baht",
    ZAR: "South African Rand",
    IDR: "Indonesian Rupiah",
    MYR: "Malaysian Ringgit",
    PHP: "Philippine Peso",
    ISK: "Icelandic Krona",
    AED: "United Arab Emirates Dirham",
    SAR: "Saudi Riyal",
    QAR: "Qatari Riyal",
    KWD: "Kuwaiti Dinar",
    BHD: "Bahraini Dinar",
    JOD: "Jordanian Dinar",
    EGP: "Egyptian Pound",
    MAD: "Moroccan Dirham",
    NGN: "Nigerian Naira",
    KES: "Kenyan Shilling",
    LKR: "Sri Lankan Rupee",
    PKR: "Pakistani Rupee",
    BDT: "Bangladeshi Taka",
    NPR: "Nepalese Rupee",
    TWD: "New Taiwan Dollar",
    VND: "Vietnamese Dong",
    UAH: "Ukrainian Hryvnia",
    ARS: "Argentine Peso",
    CLP: "Chilean Peso",
    COP: "Colombian Peso",
    PEN: "Peruvian Sol",
    HNL: "Honduran Lempira",
    HTG: "Haitian Gourde",
    LBP: "Lebanese Pound",
    OMR: "Omani Rial",
    RUB: "Russian Ruble",
  };

  const FALLBACK_USD_RATES = {
    USD: 1,
    EUR: 0.853,
    GBP: 0.7366,
    JPY: 157.91,
    AUD: 1.387,
    CAD: 1.3815,
    CHF: 0.9098,
    CNY: 7.18,
    SEK: 9.52,
    NOK: 9.86,
    DKK: 6.36,
    PLN: 3.65,
    CZK: 21.11,
    HUF: 333.3,
    RON: 4.24,
    BGN: 1.67,
    TRY: 32.4,
    BRL: 5.42,
    MXN: 18.2,
    INR: 83.4,
    KRW: 1370,
    SGD: 1.35,
    HKD: 7.81,
    NZD: 1.62,
    THB: 36.5,
    ZAR: 18.1,
    IDR: 16200,
    MYR: 4.71,
    PHP: 58.4,
    ISK: 138.2,
    AED: 3.67,
    SAR: 3.75,
    QAR: 3.64,
    KWD: 0.307,
    BHD: 0.376,
    JOD: 0.709,
    EGP: 48.0,
    MAD: 9.92,
    NGN: 1490,
    KES: 129,
    LKR: 302,
    PKR: 278,
    BDT: 117,
    NPR: 133.5,
    TWD: 32.4,
    VND: 25400,
    UAH: 40.1,
    ARS: 900,
    CLP: 940,
    COP: 4100,
    PEN: 3.74,
    HNL: 24.7,
    HTG: 132,
    LBP: 89500,
    OMR: 0.385,
    RUB: 89.5,
  };

  const state = {
    currencies: [],
    from: "USD",
    to: "EUR",
    amount: 1000,
    latestRates: new Map(),
    activeTab: "history",
    activeRange: "1m",
    favorites: [],
    log: [],
    pickerMode: "from",
    lastRate: null,
    usingFallback: false,
    historyRequestId: 0,
    conversionRequestId: 0,
  };

  const els = {
    currencyCount: document.querySelector("#currencyCount"),
    connectionStatus: document.querySelector("#connectionStatus"),
    tickerTrack: document.querySelector("#tickerTrack"),
    amountInput: document.querySelector("#amountInput"),
    convertedOutput: document.querySelector("#convertedOutput"),
    fromCurrencyBtn: document.querySelector("#fromCurrencyBtn"),
    toCurrencyBtn: document.querySelector("#toCurrencyBtn"),
    swapBtn: document.querySelector("#swapBtn"),
    rateLine: document.querySelector("#rateLine"),
    favoritePairBtn: document.querySelector("#favoritePairBtn"),
    logConversionBtn: document.querySelector("#logConversionBtn"),
    tabs: [...document.querySelectorAll(".tab")],
    mobileTabSelect: document.querySelector("#mobileTabSelect"),
    panels: [...document.querySelectorAll(".panel")],
    favoritesBadge: document.querySelector("#favoritesBadge"),
    logBadge: document.querySelector("#logBadge"),
    historyOpen: document.querySelector("#historyOpen"),
    historyLast: document.querySelector("#historyLast"),
    historyChange: document.querySelector("#historyChange"),
    historyPercent: document.querySelector("#historyPercent"),
    chartPair: document.querySelector("#chartPair"),
    chartTimestamp: document.querySelector("#chartTimestamp"),
    chartHost: document.querySelector("#chartHost"),
    chartEmpty: document.querySelector("#chartEmpty"),
    chartEmptyPair: document.querySelector("#chartEmptyPair"),
    rangeButtons: [...document.querySelectorAll(".range-button")],
    compareSubtitle: document.querySelector("#compareSubtitle"),
    compareCount: document.querySelector("#compareCount"),
    compareList: document.querySelector("#compareList"),
    compareEmpty: document.querySelector("#compareEmpty"),
    favoritesCount: document.querySelector("#favoritesCount"),
    favoritesList: document.querySelector("#favoritesList"),
    favoritesEmpty: document.querySelector("#favoritesEmpty"),
    logCount: document.querySelector("#logCount"),
    logList: document.querySelector("#logList"),
    logEmpty: document.querySelector("#logEmpty"),
    clearLogBtn: document.querySelector("#clearLogBtn"),
    picker: document.querySelector("#currencyPicker"),
    pickerMode: document.querySelector("#pickerMode"),
    closePickerBtn: document.querySelector("#closePickerBtn"),
    currencySearch: document.querySelector("#currencySearch"),
    currencyResults: document.querySelector("#currencyResults"),
    srAnnouncements: document.querySelector("#srAnnouncements"),
    appShell: document.querySelector(".app-shell"),
  };

  document.addEventListener("DOMContentLoaded", init);

  async function init() {
    hydrateLocalState();
    bindEvents();
    setTab(state.activeTab, false);
    setRange(state.activeRange, false);
    setStatus("Loading exchange rates…");

    await loadCurrencies();
    renderCurrencyButtons();
    renderTickerSkeleton();
    renderBadges();
    await Promise.allSettled([
      updateConversion(),
      renderTicker(),
      renderComparison(),
      renderFavorites(),
    ]);
    renderLog();
    updateHistory();
  }

  function hydrateLocalState() {
    const savedPair = readJson(STORAGE_KEYS.pair, null);
    if (savedPair?.from && savedPair?.to) {
      state.from = savedPair.from;
      state.to = savedPair.to;
    }

    const savedTab = localStorage.getItem(STORAGE_KEYS.tab);
    if (["history", "compare", "favorites", "log"].includes(savedTab)) {
      state.activeTab = savedTab;
    }

    const savedRange = localStorage.getItem(STORAGE_KEYS.range);
    if (["1d", "1w", "1m", "3m", "1y", "5y"].includes(savedRange)) {
      state.activeRange = savedRange;
    }

    state.favorites = readJson(STORAGE_KEYS.favorites, []);
    state.log = readJson(STORAGE_KEYS.log, []);
  }

  function bindEvents() {
    els.amountInput.addEventListener("input", () => {
      const normalized = normalizeAmount(els.amountInput.value);
      state.amount = normalized;
      updateConversion();
      renderComparison();
    });

    els.fromCurrencyBtn.addEventListener("click", () => openPicker("from"));
    els.toCurrencyBtn.addEventListener("click", () => openPicker("to"));
    els.closePickerBtn.addEventListener("click", closePicker);
    els.picker.addEventListener("click", (event) => {
      if (event.target === els.picker) closePicker();
    });
    els.currencySearch.addEventListener("input", renderCurrencyResults);
    document.addEventListener("keydown", handleGlobalKeydown);

    els.swapBtn.addEventListener("click", () => {
      [state.from, state.to] = [state.to, state.from];
      persistPair();
      renderCurrencyButtons();
      announce(`Swapped currencies. ${state.from} to ${state.to}.`);
      updateConversion();
      renderComparison();
      renderFavorites();
      updateHistory();
    });

    els.favoritePairBtn.addEventListener("click", () =>
      toggleFavorite(pairKey(state.from, state.to), true),
    );
    els.logConversionBtn.addEventListener("click", logConversion);
    els.clearLogBtn.addEventListener("click", clearLog);

    els.tabs.forEach((tab) => {
      tab.addEventListener("click", () => setTab(tab.dataset.tab));
      tab.addEventListener("keydown", handleTabKeydown);
    });
    els.mobileTabSelect.addEventListener("change", () =>
      setTab(els.mobileTabSelect.value),
    );

    els.rangeButtons.forEach((button) => {
      button.addEventListener("click", () => {
        setRange(button.dataset.range);
        updateHistory();
      });
    });
  }

  async function loadCurrencies() {
    try {
      const data = await fetchFirstJson(
        [`${API_V2}/currencies`, `${API_V1}/currencies`],
        8000,
      );
      const loaded = normalizeCurrencyList(data);

      if (loaded.length < 2) throw new Error("Currency list is empty.");
      state.currencies = loaded;
      state.usingFallback = false;
      setStatus("Live rates connected", "live");
    } catch (error) {
      state.currencies = fallbackCurrencyList();
      state.usingFallback = true;
      setStatus(
        "Offline demo data shown. Live rates will load when the API is reachable.",
        "fallback",
      );
    }

    if (!hasCurrency(state.from)) state.from = "USD";
    if (!hasCurrency(state.to) || state.to === state.from)
      state.to = state.from === "EUR" ? "USD" : "EUR";
    sanitizeStoredCollections();
    persistPair();
    els.currencyCount.textContent = String(state.currencies.length);
  }

  function normalizeCurrencyList(data) {
    const rows = Array.isArray(data)
      ? data
      : Array.isArray(data?.currencies)
        ? data.currencies
        : Object.entries(data || {}).map(([code, value]) => ({ code, value }));

    const map = new Map();

    rows.forEach((row) => {
      const rawCode =
        row?.iso_code || row?.code || row?.currency || row?.id || row?.[0];
      const rawName =
        row?.name ||
        row?.description ||
        row?.title ||
        row?.currencyName ||
        row?.value ||
        row?.[1];
      const code = normalizeCurrencyCode(rawCode);
      const name = normalizeCurrencyName(rawName, code);

      if (code && name) map.set(code, name);
    });

    if (!map.has("USD")) map.set("USD", FALLBACK_CURRENCIES.USD);
    if (!map.has("EUR")) map.set("EUR", FALLBACK_CURRENCIES.EUR);

    return [...map.entries()]
      .map(([code, name]) => ({ code, name }))
      .sort((a, b) => a.code.localeCompare(b.code));
  }

  function fallbackCurrencyList() {
    return Object.entries(FALLBACK_CURRENCIES)
      .map(([code, name]) => ({ code, name }))
      .sort((a, b) => a.code.localeCompare(b.code));
  }

  function normalizeCurrencyCode(value) {
    const code = String(value || "")
      .trim()
      .toUpperCase();
    return /^[A-Z]{3}$/.test(code) ? code : "";
  }

  function normalizeCurrencyName(value, code) {
    if (typeof value === "string") return value.trim();
    if (value && typeof value === "object") {
      return String(
        value.name ||
          value.description ||
          value.title ||
          FALLBACK_CURRENCIES[code] ||
          "",
      ).trim();
    }
    return String(FALLBACK_CURRENCIES[code] || "").trim();
  }

  function sanitizeStoredCollections() {
    const validPair = (key) => {
      if (typeof key !== "string") return false;
      const [base, quote, extra] = key.split("-");
      return (
        !extra && hasCurrency(base) && hasCurrency(quote) && base !== quote
      );
    };

    state.favorites = [
      ...new Set(
        (Array.isArray(state.favorites) ? state.favorites : []).filter(
          validPair,
        ),
      ),
    ].slice(0, 30);
    state.log = (Array.isArray(state.log) ? state.log : [])
      .filter(
        (entry) =>
          entry &&
          hasCurrency(entry.from) &&
          hasCurrency(entry.to) &&
          Number.isFinite(Number(entry.amount)) &&
          Number.isFinite(Number(entry.converted)),
      )
      .slice(0, 50);

    writeJson(STORAGE_KEYS.favorites, state.favorites);
    writeJson(STORAGE_KEYS.log, state.log);
  }

  async function updateConversion() {
    const requestId = ++state.conversionRequestId;
    const amount = validAmount(state.amount) ? state.amount : 0;

    if (!validAmount(amount)) {
      state.lastRate = null;
      els.convertedOutput.textContent = "--";
      els.rateLine.textContent = `1 ${state.from} = -- ${state.to}`;
      updateFavoriteButton();
      return;
    }

    try {
      const rate = await getRate(state.from, state.to);
      if (requestId !== state.conversionRequestId) return;
      state.lastRate = rate;
      const converted = amount * rate;
      els.convertedOutput.textContent = formatMoney(converted, state.to);
      els.rateLine.textContent = `1 ${state.from} = ${formatRate(rate)} ${state.to}`;
      updateFavoriteButton();
      announce(
        `${formatMoney(amount, state.from)} converts to ${formatMoney(converted, state.to)}.`,
      );
    } catch (error) {
      if (requestId !== state.conversionRequestId) return;
      state.lastRate = null;
      els.convertedOutput.textContent = "--";
      els.rateLine.textContent = `1 ${state.from} = -- ${state.to}`;
      setStatus(
        "Could not refresh this pair. Showing available cached data where possible.",
        "fallback",
      );
    }
  }

  async function getRate(base, symbol) {
    if (base === symbol) return 1;
    const map = await getLatestRates(base);
    const rate = map.get(symbol);
    if (Number.isFinite(rate)) return rate;

    const fallbackRate = buildFallbackRates(base).get(symbol);
    if (Number.isFinite(fallbackRate)) {
      setStatus(
        "Demo rate is shown because this pair is not available from the live provider right now.",
        "fallback",
      );
      return fallbackRate;
    }

    throw new Error(`Missing rate ${base}/${symbol}`);
  }

  async function getLatestRates(base) {
    if (state.latestRates.has(base)) return state.latestRates.get(base);

    let map;
    if (!state.usingFallback) {
      try {
        const encodedBase = encodeURIComponent(base);
        const data = await fetchFirstJson(
          [
            `${API_V2}/rates?base=${encodedBase}`,
            `${API_V1}/latest?base=${encodedBase}`,
            `${API_V1}/latest?from=${encodedBase}`,
          ],
          9000,
        );
        map = ratesPayloadToMap(data, base);
        if (map.size < 2)
          throw new Error(`No usable latest rates for ${base}.`);
        state.latestRates.set(base, map);
        writeJson(STORAGE_KEYS.ratesCache, {
          base,
          date: latestPayloadDate(data),
          rates: Object.fromEntries(map),
        });
        return map;
      } catch (error) {
        const cached = readJson(STORAGE_KEYS.ratesCache, null);
        if (cached?.base === base && cached?.rates) {
          map = ratesObjectToMap(cached.rates);
          map.set(base, 1);
          if (map.size >= 2) {
            state.latestRates.set(base, map);
            setStatus("Using the last successful rate cache.", "fallback");
            return map;
          }
        }
        state.usingFallback = true;
        setStatus(
          "Offline demo data shown. Live rates will load when the API is reachable.",
          "fallback",
        );
      }
    }

    map = buildFallbackRates(base);
    state.latestRates.set(base, map);
    return map;
  }

  function buildFallbackRates(base) {
    const codes = new Set([
      ...Object.keys(FALLBACK_CURRENCIES),
      ...state.currencies.map((currency) => currency.code),
      base,
    ]);
    const baseUsd = fallbackUsdValue(base);
    const entries = [...codes].map((code) => [
      code,
      fallbackUsdValue(code) / baseUsd,
    ]);
    const map = new Map(entries);
    map.set(base, 1);
    return map;
  }

  function fallbackUsdValue(code) {
    if (Number.isFinite(FALLBACK_USD_RATES[code]))
      return FALLBACK_USD_RATES[code];
    const chars = String(code || "USD").padEnd(3, "X");
    const seed =
      chars.charCodeAt(0) * 13 +
      chars.charCodeAt(1) * 7 +
      chars.charCodeAt(2) * 3;
    return Number((0.35 + (seed % 5000) / 137).toFixed(6));
  }

  function ratesPayloadToMap(data, base) {
    const map = new Map();

    if (Array.isArray(data)) {
      data.forEach((row) => {
        const code = normalizeCurrencyCode(
          row?.quote || row?.currency || row?.code,
        );
        const rate = Number(row?.rate ?? row?.value);
        if (code && Number.isFinite(rate) && rate > 0) map.set(code, rate);
      });
    } else if (Array.isArray(data?.data)) {
      data.data.forEach((row) => {
        const code = normalizeCurrencyCode(
          row?.quote || row?.currency || row?.code,
        );
        const rate = Number(row?.rate ?? row?.value);
        if (code && Number.isFinite(rate) && rate > 0) map.set(code, rate);
      });
    } else if (data?.rates && typeof data.rates === "object") {
      ratesObjectToMap(data.rates).forEach((rate, code) => map.set(code, rate));
    } else if (data?.quote && Number.isFinite(Number(data.rate))) {
      map.set(normalizeCurrencyCode(data.quote), Number(data.rate));
    }

    map.set(base, 1);
    return map;
  }

  function ratesObjectToMap(rates) {
    return new Map(
      Object.entries(rates || {})
        .map(([code, value]) => [normalizeCurrencyCode(code), Number(value)])
        .filter(([code, value]) => code && Number.isFinite(value) && value > 0),
    );
  }

  function latestPayloadDate(data) {
    if (Array.isArray(data))
      return (
        data.find((row) => row?.date)?.date ||
        new Date().toISOString().slice(0, 10)
      );
    if (Array.isArray(data?.data))
      return (
        data.data.find((row) => row?.date)?.date ||
        new Date().toISOString().slice(0, 10)
      );
    return data?.date || new Date().toISOString().slice(0, 10);
  }

  async function renderTicker() {
    const items = await Promise.all(
      TICKER_PAIRS.map(async ([base, quote], index) => {
        try {
          const current = await getRate(base, quote);
          const change = await getPairChange(base, quote, index);
          return tickerItem(base, quote, current, change);
        } catch (error) {
          return tickerItem(base, quote, NaN, 0);
        }
      }),
    );
    els.tickerTrack.innerHTML = [...items, ...items].join("");
  }

  function renderTickerSkeleton() {
    const items = TICKER_PAIRS.map(([base, quote]) =>
      tickerItem(base, quote, NaN, 0),
    );
    els.tickerTrack.innerHTML = [...items, ...items].join("");
  }

  function tickerItem(base, quote, rate, change) {
    const isPositive = change >= 0;
    const changeClass = isPositive ? "is-positive" : "is-negative";
    const arrow = isPositive ? "▲" : "▼";
    return `<div class="ticker-item"><b>${base}/${quote}</b><span>${Number.isFinite(rate) ? formatRate(rate) : "--"}</span><span class="${changeClass}">${arrow} ${formatSignedPercent(change)}</span></div>`;
  }

  async function updateHistory() {
    const requestId = ++state.historyRequestId;
    els.chartPair.textContent = `${state.from}/${state.to}`;
    els.chartEmptyPair.textContent = `${state.from}/${state.to}`;
    els.chartTimestamp.textContent = "Loading chart data…";
    els.chartEmpty.hidden = true;
    els.chartHost.hidden = false;

    try {
      let points = await getHistoryPoints(
        state.from,
        state.to,
        state.activeRange,
      );
      if (requestId !== state.historyRequestId) return;

      if (!Array.isArray(points) || points.length < 2) {
        points = fallbackHistory(
          state.from,
          state.to,
          rangeDays(state.activeRange),
        );
        setStatus(
          "Demo history is shown because live history is not available right now.",
          "fallback",
        );
      }

      renderHistoryMetrics(points);
      renderChart(points);
      const last = points[points.length - 1];
      els.chartTimestamp.textContent = `${formatRate(last.value)} · ${formatDateLabel(last.date)}`;
    } catch (error) {
      if (requestId !== state.historyRequestId) return;

      const fallbackPoints = fallbackHistory(
        state.from,
        state.to,
        rangeDays(state.activeRange),
      );
      if (fallbackPoints.length >= 2) {
        renderHistoryMetrics(fallbackPoints);
        renderChart(fallbackPoints);
        const last = fallbackPoints[fallbackPoints.length - 1];
        els.chartHost.hidden = false;
        els.chartEmpty.hidden = true;
        els.chartTimestamp.textContent = `${formatRate(last.value)} · demo history`;
        setStatus(
          "Demo history is shown because live history is not available right now.",
          "fallback",
        );
        return;
      }

      els.chartHost.hidden = true;
      els.chartEmpty.hidden = false;
      [
        els.historyOpen,
        els.historyLast,
        els.historyChange,
        els.historyPercent,
      ].forEach((el) => {
        el.textContent = "--";
        el.classList.remove("is-positive", "is-negative");
      });
      els.chartTimestamp.textContent = "Chart unavailable";
    }
  }

  async function getPairChange(base, symbol, seed = 0) {
    if (base === symbol) return 0;
    if (!state.usingFallback) {
      try {
        const end = new Date();
        const start = new Date();
        start.setDate(end.getDate() - 10);
        const data = await fetchHistoryPayload(base, symbol, start, end, "");
        const points = historyPayloadToPoints(data, symbol);
        if (points.length >= 2) {
          const previous = points[points.length - 2].value;
          const current = points[points.length - 1].value;
          return previous === 0 ? 0 : ((current - previous) / previous) * 100;
        }
      } catch (error) {
        return syntheticChange(seed);
      }
    }
    return syntheticChange(seed);
  }

  async function getHistoryPoints(base, symbol, range) {
    if (base === symbol) {
      const days = rangeDays(range);
      return fallbackHistory(base, symbol, days).map((point) => ({
        ...point,
        value: 1,
      }));
    }

    if (!state.usingFallback) {
      try {
        const end = new Date();
        const start = new Date();
        start.setDate(end.getDate() - rangeDays(range));
        const group = ["1y", "5y"].includes(range) ? "month" : "";
        const data = await fetchHistoryPayload(base, symbol, start, end, group);
        const points = historyPayloadToPoints(data, symbol);
        if (points.length >= 2) return points;
      } catch (error) {
        setStatus(
          "Could not load live history. Demo history is shown for continuity.",
          "fallback",
        );
      }
    }

    return fallbackHistory(base, symbol, rangeDays(range));
  }

  async function fetchHistoryPayload(
    base,
    symbol,
    startDate,
    endDate,
    group = "",
  ) {
    const baseParam = encodeURIComponent(base);
    const quoteParam = encodeURIComponent(symbol);
    const start = toIsoDate(startDate);
    const end = toIsoDate(endDate);
    const groupParam = group ? `&group=${encodeURIComponent(group)}` : "";

    return fetchFirstJson(
      [
        `${API_V2}/rates?from=${start}&to=${end}&base=${baseParam}&quotes=${quoteParam}${groupParam}`,
        `${API_V1}/${start}..${end}?base=${baseParam}&symbols=${quoteParam}`,
        `${API_V1}/${start}..${end}?from=${baseParam}&to=${quoteParam}`,
      ],
      10000,
    );
  }

  function historyPayloadToPoints(data, symbol) {
    const points = [];

    if (Array.isArray(data)) {
      data.forEach((row) => {
        const quote = normalizeCurrencyCode(
          row?.quote || row?.currency || row?.code || symbol,
        );
        const value = Number(row?.rate ?? row?.value);
        if (
          row?.date &&
          quote === symbol &&
          Number.isFinite(value) &&
          value > 0
        ) {
          points.push({ date: row.date, value });
        }
      });
    } else if (Array.isArray(data?.data)) {
      data.data.forEach((row) => {
        const quote = normalizeCurrencyCode(
          row?.quote || row?.currency || row?.code || symbol,
        );
        const value = Number(row?.rate ?? row?.value);
        if (
          row?.date &&
          quote === symbol &&
          Number.isFinite(value) &&
          value > 0
        ) {
          points.push({ date: row.date, value });
        }
      });
    } else if (data?.rates && typeof data.rates === "object") {
      Object.entries(data.rates).forEach(([date, rates]) => {
        const value = Number(rates?.[symbol]);
        if (date && Number.isFinite(value) && value > 0)
          points.push({ date, value });
      });
    } else if (data?.date && Number.isFinite(Number(data.rate))) {
      points.push({ date: data.date, value: Number(data.rate) });
    }

    return points.sort((a, b) => a.date.localeCompare(b.date));
  }

  function fallbackHistory(base, symbol, days) {
    const baseRate = fallbackUsdValue(symbol) / fallbackUsdValue(base);
    const spanDays = Math.max(Number(days) || 35, 1);
    const samples = Math.min(120, Math.max(8, Math.ceil(spanDays / 4)));
    const now = new Date();
    const baseSeed = (base || "USD").charCodeAt(0) || 85;
    const symbolSeed = (symbol || "EUR").charCodeAt(0) || 69;
    const points = [];

    for (let index = 0; index < samples; index += 1) {
      const progress = samples === 1 ? 1 : index / (samples - 1);
      const daysAgo = Math.round(spanDays * (1 - progress));
      const date = new Date(now);
      date.setDate(now.getDate() - daysAgo);
      const wave =
        Math.sin(progress * Math.PI * 4) * 0.015 +
        Math.cos(progress * Math.PI * 9) * 0.007;
      const drift = (progress - 0.5) * 0.025;
      const jitter = Math.sin((index + baseSeed + symbolSeed) * 1.7) * 0.006;
      points.push({
        date: toIsoDate(date),
        value: Math.max(baseRate * (1 + wave + drift + jitter), 0.00001),
      });
    }

    return points;
  }

  function renderHistoryMetrics(points) {
    const open = points[0].value;
    const last = points[points.length - 1].value;
    const change = last - open;
    const percent = open === 0 ? 0 : (change / open) * 100;
    els.historyOpen.textContent = formatRate(open);
    els.historyLast.textContent = formatRate(last);
    els.historyChange.textContent = formatSignedNumber(change);
    els.historyPercent.textContent = `${percent >= 0 ? "▲" : "▼"} ${formatSignedPercent(percent)}`;
    setTrendClass(els.historyChange, change);
    setTrendClass(els.historyPercent, percent);
  }

  function renderChart(points) {
    const width = 960;
    const height = 360;
    const padding = { top: 44, right: 30, bottom: 42, left: 64 };
    const innerWidth = width - padding.left - padding.right;
    const innerHeight = height - padding.top - padding.bottom;
    const values = points.map((point) => point.value);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = max - min || max || 1;
    const low = Math.max(min - range * 0.12, 0);
    const high = max + range * 0.12;

    const x = (index) =>
      padding.left +
      (points.length === 1
        ? innerWidth / 2
        : (index / (points.length - 1)) * innerWidth);
    const y = (value) =>
      padding.top + (1 - (value - low) / (high - low || 1)) * innerHeight;
    const coords = points.map((point, index) => [x(index), y(point.value)]);
    const linePath = coords
      .map(
        ([px, py], index) =>
          `${index ? "L" : "M"}${px.toFixed(2)} ${py.toFixed(2)}`,
      )
      .join(" ");
    const areaPath = `${linePath} L ${x(points.length - 1).toFixed(2)} ${(padding.top + innerHeight).toFixed(2)} L ${padding.left} ${(padding.top + innerHeight).toFixed(2)} Z`;
    const yLabels = [high, (high + low) / 2, low];
    const xLabels = chartDateLabels(points);

    els.chartHost.innerHTML = `
      <svg class="chart-svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="areaGradient" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stop-color="#cef739" stop-opacity="0.72" />
            <stop offset="100%" stop-color="#cef739" stop-opacity="0" />
          </linearGradient>
        </defs>
        ${yLabels.map((label) => `<line class="chart-grid" x1="${padding.left}" x2="${width - padding.right}" y1="${y(label)}" y2="${y(label)}" />`).join("")}
        <path class="chart-area" d="${areaPath}" />
        <path class="chart-line" d="${linePath}" />
        ${yLabels.map((label) => `<text class="chart-label" x="18" y="${y(label) + 4}">${formatRate(label)}</text>`).join("")}
        ${xLabels.map(({ label, index }) => `<text class="chart-label" x="${x(index) - 18}" y="${height - 14}">${label}</text>`).join("")}
      </svg>`;
  }

  function chartDateLabels(points) {
    const count = Math.min(5, points.length);
    const labels = [];
    for (let i = 0; i < count; i += 1) {
      const index = Math.round(
        (i / Math.max(count - 1, 1)) * (points.length - 1),
      );
      labels.push({ index, label: formatShortDate(points[index].date) });
    }
    return labels.filter(
      (item, index, list) =>
        index === 0 || item.index !== list[index - 1].index,
    );
  }

  async function renderComparison() {
    const amount = validAmount(state.amount) ? state.amount : 0;
    els.compareSubtitle.textContent = `${formatPlainAmount(amount)} from ${state.from}`;

    if (!validAmount(amount) || amount <= 0) {
      els.compareList.innerHTML = "";
      els.compareCount.textContent = "0 pairs";
      els.compareEmpty.hidden = false;
      return;
    }

    els.compareEmpty.hidden = true;
    const map = await getLatestRates(state.from);
    const preferred = COMPARISON_CODES.filter(
      (code) => code !== state.from && hasCurrency(code),
    );
    const extras = state.currencies
      .map((item) => item.code)
      .filter((code) => code !== state.from && !preferred.includes(code));
    const codes = [...preferred, ...extras].slice(0, 8);

    const rows = codes
      .map((code) => {
        const rate = map.get(code);
        if (!Number.isFinite(rate)) return "";
        const currency = getCurrency(code);
        const key = pairKey(state.from, code);
        const pinned = state.favorites.includes(key);
        return `
        <div class="list-row">
          ${flagMarkup(code)}
          <div>
            <p class="row-title">${escapeHtml(code)} · ${escapeHtml(currency?.name || code)}</p>
            <p class="row-subtitle">@ ${formatRate(rate)}</p>
          </div>
          <p class="row-value">${formatMoney(amount * rate, code)}</p>
          <button class="row-icon-button ${pinned ? "is-pinned" : ""}" type="button" data-pin-pair="${key}" aria-pressed="${pinned}" aria-label="${pinned ? "Unpin" : "Pin"} ${state.from} to ${code}">★</button>
        </div>`;
      })
      .filter(Boolean);

    els.compareList.innerHTML = rows.join("");
    els.compareCount.textContent = `${rows.length} pairs`;
    els.compareEmpty.hidden = rows.length > 0;
    els.compareList.querySelectorAll("[data-pin-pair]").forEach((button) => {
      button.addEventListener("click", () =>
        toggleFavorite(button.dataset.pinPair, true),
      );
    });
  }

  async function renderFavorites() {
    renderBadges();
    els.favoritesCount.textContent = `${state.favorites.length} ${state.favorites.length === 1 ? "favorite" : "favorites"}`;
    if (state.favorites.length === 0) {
      els.favoritesList.innerHTML = "";
      els.favoritesEmpty.hidden = false;
      return;
    }

    els.favoritesEmpty.hidden = true;
    const rows = await Promise.all(
      state.favorites.map(async (key, index) => {
        const [base, quote] = key.split("-");
        let rate = NaN;
        try {
          rate = await getRate(base, quote);
        } catch (error) {
          /* no-op */
        }
        const change = await getPairChange(base, quote, index + 3);
        return `
        <div class="list-row">
          ${flagMarkup(base)}
          <button class="row-button" type="button" data-load-pair="${key}" aria-label="Load ${base} to ${quote} in converter">
            <span class="row-title">${base} → ${quote}</span>
            <span class="row-subtitle">Live rate ${Number.isFinite(rate) ? formatRate(rate) : "--"}</span>
          </button>
          <p class="row-value ${change >= 0 ? "is-positive" : "is-negative"}">${change >= 0 ? "▲" : "▼"} ${formatSignedPercent(change)}</p>
          <button class="row-icon-button is-pinned" type="button" data-unpin-pair="${key}" aria-label="Unpin ${base} to ${quote}">★</button>
        </div>`;
      }),
    );

    els.favoritesList.innerHTML = rows.join("");
    els.favoritesList.querySelectorAll("[data-load-pair]").forEach((button) => {
      button.addEventListener("click", () => loadPair(button.dataset.loadPair));
    });
    els.favoritesList
      .querySelectorAll("[data-unpin-pair]")
      .forEach((button) => {
        button.addEventListener("click", () =>
          toggleFavorite(button.dataset.unpinPair, true),
        );
      });
  }

  function renderLog() {
    renderBadges();
    els.logCount.textContent = `${state.log.length} logged`;
    els.clearLogBtn.disabled = state.log.length === 0;

    if (state.log.length === 0) {
      els.logList.innerHTML = "";
      els.logEmpty.hidden = false;
      return;
    }

    els.logEmpty.hidden = true;
    els.logList.innerHTML = state.log
      .map(
        (entry) => `
      <div class="list-row">
        <p class="row-meta">${relativeTime(entry.createdAt)}</p>
        <div>
          <p class="row-title">${entry.from} → ${entry.to}</p>
          <p class="row-subtitle">${formatMoney(entry.amount, entry.from)} sent</p>
        </div>
        <p class="row-value">${formatMoney(entry.converted, entry.to)}</p>
        <button class="row-icon-button" type="button" data-delete-log="${entry.id}" aria-label="Delete conversion ${entry.from} to ${entry.to}">×</button>
      </div>`,
      )
      .join("");

    els.logList.querySelectorAll("[data-delete-log]").forEach((button) => {
      button.addEventListener("click", () =>
        deleteLogEntry(button.dataset.deleteLog),
      );
    });
  }

  function logConversion() {
    const amount = validAmount(state.amount) ? state.amount : 0;
    if (
      !validAmount(amount) ||
      amount <= 0 ||
      !Number.isFinite(state.lastRate)
    ) {
      announce(
        "Enter an amount and wait for a rate before logging a conversion.",
      );
      return;
    }

    const entry = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      createdAt: new Date().toISOString(),
      from: state.from,
      to: state.to,
      amount,
      converted: amount * state.lastRate,
      rate: state.lastRate,
    };
    state.log = [entry, ...state.log].slice(0, 50);
    writeJson(STORAGE_KEYS.log, state.log);
    renderLog();
    announce(
      `Conversion logged: ${formatMoney(entry.amount, entry.from)} to ${formatMoney(entry.converted, entry.to)}.`,
    );
  }

  function clearLog() {
    if (state.log.length === 0) return;
    state.log = [];
    writeJson(STORAGE_KEYS.log, state.log);
    renderLog();
    announce("Conversion log cleared.");
  }

  function deleteLogEntry(id) {
    state.log = state.log.filter((entry) => entry.id !== id);
    writeJson(STORAGE_KEYS.log, state.log);
    renderLog();
    announce("Conversion deleted.");
  }

  function toggleFavorite(key, rerender) {
    const exists = state.favorites.includes(key);
    state.favorites = exists
      ? state.favorites.filter((item) => item !== key)
      : [key, ...state.favorites].slice(0, 30);
    writeJson(STORAGE_KEYS.favorites, state.favorites);
    updateFavoriteButton();
    renderBadges();
    if (rerender) {
      renderComparison();
      renderFavorites();
    }
    const [base, quote] = key.split("-");
    announce(`${base} to ${quote} ${exists ? "unpinned" : "pinned"}.`);
  }

  function updateFavoriteButton() {
    const key = pairKey(state.from, state.to);
    const pinned = state.favorites.includes(key);
    els.favoritePairBtn.setAttribute("aria-pressed", String(pinned));
    els.favoritePairBtn.querySelector("span:last-child").textContent = pinned
      ? "Favorited"
      : "Favorite";
  }

  function renderBadges() {
    els.favoritesBadge.textContent = String(state.favorites.length);
    els.logBadge.textContent = String(state.log.length);
  }

  function openPicker(mode) {
    state.pickerMode = mode;
    els.pickerMode.textContent =
      mode === "from" ? "Send currency" : "Receive currency";
    els.currencySearch.value = "";
    renderCurrencyResults();
    els.picker.hidden = false;
    if ("inert" in els.appShell) els.appShell.inert = true;
    document.body.style.overflow = "hidden";
    (mode === "from" ? els.fromCurrencyBtn : els.toCurrencyBtn).setAttribute(
      "aria-expanded",
      "true",
    );
    requestAnimationFrame(() => els.currencySearch.focus());
  }

  function closePicker() {
    if (els.picker.hidden) return;
    els.picker.hidden = true;
    if ("inert" in els.appShell) els.appShell.inert = false;
    document.body.style.overflow = "";
    els.fromCurrencyBtn.setAttribute("aria-expanded", "false");
    els.toCurrencyBtn.setAttribute("aria-expanded", "false");
    (state.pickerMode === "from"
      ? els.fromCurrencyBtn
      : els.toCurrencyBtn
    ).focus();
  }

  function renderCurrencyResults() {
    const selected = state.pickerMode === "from" ? state.from : state.to;
    const query = els.currencySearch.value.trim().toLowerCase();
    const filtered = state.currencies.filter((currency) => {
      if (!query) return true;
      return (
        String(currency.code || "")
          .toLowerCase()
          .includes(query) ||
        String(currency.name || "")
          .toLowerCase()
          .includes(query)
      );
    });
    const popular = filtered.filter((currency) =>
      POPULAR_CODES.includes(currency.code),
    );
    const other = filtered.filter(
      (currency) => !POPULAR_CODES.includes(currency.code),
    );

    const groupMarkup = (title, list) => {
      if (list.length === 0) return "";
      return `
        <div class="picker-group-title"><span>${title}</span><span>${list.length}</span></div>
        ${list.map((currency) => currencyRow(currency, selected)).join("")}`;
    };

    els.currencyResults.innerHTML = filtered.length
      ? `${groupMarkup("Popular", popular)}${groupMarkup(query ? "Matches" : "Other currencies", other)}`
      : `<div class="empty-state"><h3>No currencies found</h3><p>Try a currency code or name.</p></div>`;

    els.currencyResults
      .querySelectorAll("[data-currency]")
      .forEach((button) => {
        button.addEventListener("click", () =>
          selectCurrency(button.dataset.currency),
        );
      });
  }

  function currencyRow(currency, selected) {
    const isSelected = currency.code === selected;
    return `
      <button class="currency-row" type="button" data-currency="${currency.code}" aria-selected="${isSelected}">
        ${flagMarkup(currency.code)}
        <span>
          <span class="currency-row__code">${currency.code}</span>
          <span class="currency-row__name">${escapeHtml(currency.name)}</span>
        </span>
        <span class="currency-row__check" aria-hidden="true">${isSelected ? "✓" : ""}</span>
      </button>`;
  }

  function selectCurrency(code) {
    if (state.pickerMode === "from") {
      state.from = code;
      if (state.to === state.from) state.to = code === "USD" ? "EUR" : "USD";
    } else {
      state.to = code;
      if (state.from === state.to) state.from = code === "USD" ? "EUR" : "USD";
    }
    state.latestRates.clear();
    persistPair();
    renderCurrencyButtons();
    closePicker();
    announce(
      `${state.pickerMode === "from" ? "Send" : "Receive"} currency set to ${code}.`,
    );
    updateConversion();
    renderTicker();
    renderComparison();
    renderFavorites();
    updateHistory();
  }

  function renderCurrencyButtons() {
    setCurrencyButton(els.fromCurrencyBtn, state.from);
    setCurrencyButton(els.toCurrencyBtn, state.to);
  }

  function setCurrencyButton(button, code) {
    const flag = button.querySelector(".currency-button__flag");
    const text = button.querySelector(".currency-button__code");
    flag.innerHTML = flagImageMarkup(code);
    text.textContent = code;
  }

  function flagMarkup(code) {
    return `<span class="flag" aria-hidden="true">${flagImageMarkup(code)}</span>`;
  }

  function flagImageMarkup(code) {
    const key = FLAG_MAP[code];
    if (!key) return escapeHtml(code.slice(0, 2));
    return `<img src="./assets/images/flags/${key}.webp" alt="" loading="lazy" onerror="this.replaceWith(document.createTextNode('${escapeHtml(code.slice(0, 2))}'))">`;
  }

  function setTab(tabName, persist = true) {
    state.activeTab = tabName;
    els.tabs.forEach((tab) => {
      const active = tab.dataset.tab === tabName;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    els.panels.forEach((panel) => {
      const active = panel.id === `panel-${tabName}`;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    });
    els.mobileTabSelect.value = tabName;
    if (persist) localStorage.setItem(STORAGE_KEYS.tab, tabName);
  }

  function handleTabKeydown(event) {
    const currentIndex = els.tabs.findIndex(
      (tab) => tab === event.currentTarget,
    );
    let nextIndex = currentIndex;
    if (event.key === "ArrowRight")
      nextIndex = (currentIndex + 1) % els.tabs.length;
    if (event.key === "ArrowLeft")
      nextIndex = (currentIndex - 1 + els.tabs.length) % els.tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = els.tabs.length - 1;
    if (nextIndex !== currentIndex) {
      event.preventDefault();
      els.tabs[nextIndex].focus();
      setTab(els.tabs[nextIndex].dataset.tab);
    }
  }

  function setRange(range, persist = true) {
    state.activeRange = range;
    els.rangeButtons.forEach((button) => {
      button.classList.toggle("is-active", button.dataset.range === range);
    });
    if (persist) localStorage.setItem(STORAGE_KEYS.range, range);
  }

  function handleGlobalKeydown(event) {
    if (!els.picker.hidden) {
      if (event.key === "Escape") {
        closePicker();
        return;
      }
      if (event.key === "Tab") {
        trapPickerFocus(event);
        return;
      }
    }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openPicker("from");
    }
  }

  function trapPickerFocus(event) {
    const focusable = [
      ...els.picker.querySelectorAll(
        'button, input, [href], select, textarea, [tabindex]:not([tabindex="-1"])',
      ),
    ].filter((node) => !node.disabled && node.offsetParent !== null);
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function loadPair(key) {
    const [base, quote] = key.split("-");
    if (!hasCurrency(base) || !hasCurrency(quote)) return;
    state.from = base;
    state.to = quote;
    persistPair();
    renderCurrencyButtons();
    setTab("history");
    updateConversion();
    renderComparison();
    updateHistory();
    announce(`${base} to ${quote} loaded in converter.`);
  }

  async function fetchFirstJson(urls, timeoutMs) {
    let lastError;
    for (const url of urls) {
      try {
        return await fetchJson(url, timeoutMs);
      } catch (error) {
        lastError = error;
      }
    }
    throw lastError || new Error("API request failed.");
  }

  async function fetchJson(url, timeoutMs) {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(url, {
        signal: controller.signal,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } finally {
      window.clearTimeout(timeout);
    }
  }

  function normalizeAmount(value) {
    let cleaned = String(value)
      .trim()
      .replace(/[^0-9.,-]/g, "");
    if (!cleaned) return 0;

    const commaIndex = cleaned.lastIndexOf(",");
    const dotIndex = cleaned.lastIndexOf(".");

    if (commaIndex !== -1 && dotIndex !== -1) {
      const decimalSeparator = commaIndex > dotIndex ? "," : ".";
      const thousandsSeparator = decimalSeparator === "," ? "." : ",";
      cleaned = cleaned
        .replace(new RegExp(`\\${thousandsSeparator}`, "g"), "")
        .replace(decimalSeparator, ".");
    } else if (commaIndex !== -1) {
      const groups = cleaned.split(",");
      const looksLikeThousands =
        groups.length > 2 ||
        (groups.length === 2 &&
          groups[1].length === 3 &&
          groups[0].length <= 3);
      cleaned = looksLikeThousands
        ? cleaned.replace(/,/g, "")
        : cleaned.replace(",", ".");
    } else {
      const groups = cleaned.split(".");
      if (groups.length > 2) cleaned = cleaned.replace(/\./g, "");
    }

    const parsed = Number.parseFloat(cleaned);
    if (!Number.isFinite(parsed)) return 0;
    return Math.max(parsed, 0);
  }

  function validAmount(value) {
    return Number.isFinite(value) && value >= 0;
  }

  function formatMoney(value, currency) {
    if (!Number.isFinite(value)) return "--";
    const abs = Math.abs(value);
    const digits = abs >= 100 ? 2 : abs >= 1 ? 4 : 6;
    return new Intl.NumberFormat("en-US", {
      maximumFractionDigits: digits,
      minimumFractionDigits: abs < 1 ? Math.min(4, digits) : 0,
    }).format(value);
  }

  function formatPlainAmount(value) {
    if (!Number.isFinite(value)) return "0";
    return new Intl.NumberFormat("en-US", { maximumFractionDigits: 6 }).format(
      value,
    );
  }

  function formatRate(value) {
    if (!Number.isFinite(value)) return "--";
    const abs = Math.abs(value);
    const digits = abs >= 100 ? 2 : abs >= 1 ? 4 : 6;
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: Math.min(4, digits),
      maximumFractionDigits: digits,
    }).format(value);
  }

  function formatSignedNumber(value) {
    if (!Number.isFinite(value)) return "--";
    const sign = value >= 0 ? "+" : "";
    return `${sign}${formatRate(value)}`;
  }

  function formatSignedPercent(value) {
    if (!Number.isFinite(value)) return "--";
    const sign = value >= 0 ? "+" : "";
    return `${sign}${value.toFixed(2)}%`;
  }

  function setTrendClass(el, value) {
    el.classList.toggle("is-positive", value >= 0);
    el.classList.toggle("is-negative", value < 0);
  }

  function relativeTime(isoString) {
    const then = new Date(isoString).getTime();
    const diff = Math.max(0, Date.now() - then);
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return "now";
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h`;
    return new Intl.DateTimeFormat("en-US", {
      day: "2-digit",
      month: "short",
    }).format(new Date(isoString));
  }

  function formatDateLabel(dateString) {
    const date = parseApiDate(dateString, "T16:00:00");
    if (!date) return String(dateString || "today");
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  }

  function formatShortDate(dateString) {
    const date = parseApiDate(dateString, "T00:00:00");
    if (!date) return "--";
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "2-digit",
    }).format(date);
  }

  function parseApiDate(value, timeSuffix) {
    let dateText = String(value || "").trim();
    if (/^\d{4}-\d{2}$/.test(dateText)) dateText = `${dateText}-01`;
    if (/^\d{4}$/.test(dateText)) dateText = `${dateText}-01-01`;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateText)) return null;
    const date = new Date(`${dateText}${timeSuffix}`);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  function rangeDays(range) {
    return (
      { "1d": 4, "1w": 10, "1m": 35, "3m": 95, "1y": 370, "5y": 1830 }[range] ||
      35
    );
  }

  function toIsoDate(date) {
    return date.toISOString().slice(0, 10);
  }

  function syntheticChange(seed) {
    return Number((Math.sin(seed * 1.774) * 0.31).toFixed(2));
  }

  function hasCurrency(code) {
    return state.currencies.some((currency) => currency.code === code);
  }

  function getCurrency(code) {
    return state.currencies.find((currency) => currency.code === code);
  }

  function pairKey(base, quote) {
    return `${base}-${quote}`;
  }

  function persistPair() {
    writeJson(STORAGE_KEYS.pair, { from: state.from, to: state.to });
  }

  function setStatus(message, mode = "") {
    els.connectionStatus.textContent = message;
    els.connectionStatus.classList.toggle("is-live", mode === "live");
    els.connectionStatus.classList.toggle("is-fallback", mode === "fallback");
  }

  function announce(message) {
    els.srAnnouncements.textContent = message;
  }

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      // Storage can be unavailable in private browsing or strict environments.
    }
  }

  function escapeHtml(value) {
    return String(value).replace(
      /[&<>'"]/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          "'": "&#39;",
          '"': "&quot;",
        })[char],
    );
  }
})();
