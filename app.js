/* ==========================================================================
   Truckers Journal v31 — Offline-First Driver Trip, Pay & Analytics Engine
   ========================================================================== */
(() => {
  'use strict';

  // ====== INLINE OFFLINE SVG ICON SET (ZERO CDN DEPENDENCIES) ======
  const ICONS = {
    'calendar-clock': '<path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h5"/><circle cx="16" cy="16" r="6"/><path d="M16 14v2.2l1.6 1"/>',
    'calendar': '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
    'calendar-range': '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><path d="M8 14h8"/><path d="M8 18h5"/>',
    'layers': '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/>',
    'bar-chart': '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    'settings': '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    'plus': '<path d="M5 12h14"/><path d="M12 5v14"/>',
    'plus-circle': '<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/>',
    'search': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'arrow-left': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    'pencil': '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',
    'trash': '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    'copy': '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    'share': '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
    'upload': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
    'download': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    'code': '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    'rotate-ccw': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    'save': '<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/>',
    'check': '<path d="M20 6 9 17l-5-5"/>',
    'check-circle': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    'dollar': '<line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
    'truck': '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
    'target': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    'map': '<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
    'map-pin': '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    'flag': '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/>',
    'route': '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
    'external-link': '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    'calculator': '<rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M8 10h.01"/><path d="M12 10h.01"/><path d="M16 10h.01"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/>',
    'palette': '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
    'shield': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    'printer': '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
    'trophy': '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    'activity': '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
    'award': '<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>',
    'compass': '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    'gauge': '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
    'hash': '<line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/>',
    'eye': '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
    'send': '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
    'moon': '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    'globe': '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    'signpost': '<path d="M12 13v8"/><path d="M12 3v3"/><path d="M18 6a2 2 0 0 1 1.387.56l2.307 2.22a1 1 0 0 1 0 1.44l-2.307 2.22A2 2 0 0 1 18 13H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/>',
    'plane': '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>'
  };

  function ico(name, extraStyle = '') {
    const body = ICONS[name] || '';
    return `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"${extraStyle ? ` style="${extraStyle}"` : ''}>${body}</svg>`;
  }

  function hydrateIcons(root = document) {
    root.querySelectorAll('[data-ico]').forEach(el => {
      el.innerHTML = ico(el.getAttribute('data-ico'));
    });
  }

  // ====== STORAGE KEYS (100% BACKWARD COMPATIBLE WITH EXISTING APP) ======
  const STORAGE_LOADS_KEY = 'truckers_journal_public_loads_v1';
  const STORAGE_META_KEY = 'truckers_journal_public_meta_v1';
  const STORAGE_RATE_KEY = 'truckers_journal_public_rate_v1';
  const STORAGE_OFFSET_KEY = 'truckers_journal_public_offset_v1';
  const STORAGE_UNIT_KEY = 'truckers_journal_public_unit_v1';
  const STORAGE_COMPANY_KEY = 'truckers_journal_public_company_v1';
  const STORAGE_GOAL_KEY = 'truckers_journal_public_goal_v1';
  const STORAGE_THEME_KEY = 'truckers_journal_public_theme_v1';
  const STORAGE_STOP_PAY_KEY = 'truckers_journal_public_stop_pay_v1';
  const STORAGE_FONT_KEY = 'truckers_journal_public_font_v1';
  const STORAGE_SIZE_KEY = 'truckers_journal_public_text_size_v1';
  const STORAGE_KM_KEY = 'truckers_journal_public_show_km_v1';
  const STORAGE_WEEK_START_KEY = 'truckers_journal_public_week_start_v1';
  const STORAGE_ACCENT_KEY = 'truckers_journal_public_accent_v1';
  const STORAGE_COMPACT_KEY = 'truckers_journal_public_compact_v1';
  const STORAGE_LAST_BACKUP_KEY = 'truckers_journal_last_backup_v1';

  // Epoch purely for date <-> rawWeek conversion (keeps existing backup week 88 = Dec 21, 2026)
  const EPOCH_WEEK_NUM = 88;
  const EPOCH_WEEK_MON = '2026-12-21';
  const KM_PER_MILE = 1.60934;
  const AVG_MPH = 65;

  const US_48_PATHS = window.US_48_PATHS || {};
  const VALID_48_STATES = new Set(Object.keys(US_48_PATHS));

  // ====== APP STATE ======
  let loads = [];
  let weeksMeta = [];
  let driverRate = 0.75;
  let weekOffset = null; // dynamically initialized on first load
  let defaultUnit = '';
  let companyName = '';
  let weeklyGoalMiles = 3000;
  let appTheme = 'midnight';
  let extraStopPayRate = 45;
  let fontStyle = 'modern';
  let textSize = 'normal';
  let showKm = true;
  let weekStartDay = 1; // 0=Sun..6=Sat
  let accentColor = 'cyan';
  let compactCards = false;

  let currentTab = 'current';
  let lastMainTab = 'current';
  let activeViewWeek = null; // live current week or user-stepped week on Current tab
  let currentWeekExpanded = true;
  let expandedWeeks = new Set();
  let currentFilter = 'all';
  let searchTerm = '';
  let chartRange = '8';
  let selectedStatsYear = null; // e.g., '2026', '2027', or 'all'
  let selectedStatsMonth = 'all';
  let activeShareWeekNum = null;
  let activeMarkPaidWeek = null;
  let confirmCallback = null;

  // Trip form state
  let formPickups = [''];
  let formDeliveries = [''];
  let autoPrevDelivery = '';
  let autoDhFrom = '';
  let autoDhTo = '';
  let manualLoadedMiles = false;
  let manualDhMiles = false;
  let autoDistTimer = null;
  let autoDhTimer = null;
  let acTimers = {};
  const geocodeCache = new Map();

  // Chart state for resize/theme redraw
  let lastChartPayload = null;

  // ====== DATE & WEEK ENGINE (DYNAMIC — NEVER FROZEN!) ======
  function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function parseISODate(dateStr) {
    if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
    const [y, m, d] = dateStr.split('-').map(Number);
    return new Date(Date.UTC(y, m - 1, d));
  }

  const DAY_SHORT_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const DAY_LETTERS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  function getWeekStartOf(dateObj, startDay = weekStartDay) {
    const d = new Date(dateObj.getTime());
    const diff = (d.getUTCDay() - startDay + 7) % 7;
    d.setUTCDate(d.getUTCDate() - diff);
    return d;
  }

  function getRawWeekForDate(dateStr) {
    const d = parseISODate(dateStr);
    const anchorBase = parseISODate(EPOCH_WEEK_MON);
    if (!d || !anchorBase) return EPOCH_WEEK_NUM;
    const anchor = getWeekStartOf(anchorBase, weekStartDay);
    const targetStart = getWeekStartOf(d, weekStartDay);
    const diffDays = Math.round((targetStart.getTime() - anchor.getTime()) / 86400000);
    return EPOCH_WEEK_NUM + Math.floor(diffDays / 7);
  }

  function getCurrentRawWeek() {
    return getRawWeekForDate(getTodayISO());
  }

  function getWeekStartISOForRawWeek(rawWeekNum) {
    const anchor = getWeekStartOf(parseISODate(EPOCH_WEEK_MON), weekStartDay);
    const d = new Date(anchor.getTime());
    d.setUTCDate(anchor.getUTCDate() + (rawWeekNum - EPOCH_WEEK_NUM) * 7);
    return d.toISOString().slice(0, 10);
  }

  function formatShortDate(d) {
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
  }

  function getWeekRangeLabel(startDateStr) {
    const base = parseISODate(startDateStr);
    if (!base) return 'Dates TBD';
    const wkStart = getWeekStartOf(base, weekStartDay);
    const wkEnd = new Date(wkStart.getTime());
    wkEnd.setUTCDate(wkStart.getUTCDate() + 6);
    if (wkStart.getUTCFullYear() !== wkEnd.getUTCFullYear()) {
      return `${formatShortDate(wkStart)}, ${wkStart.getUTCFullYear()} – ${formatShortDate(wkEnd)}, ${wkEnd.getUTCFullYear()}`;
    }
    return `${formatShortDate(wkStart)} – ${formatShortDate(wkEnd)}, ${wkEnd.getUTCFullYear()}`;
  }

  function dispWeek(rawW) {
    return Number(rawW) + Number(weekOffset || 0);
  }
  function rawFromDisp(dW) {
    return Number(dW) - Number(weekOffset || 0);
  }

  // ====== FORMATTING HELPERS ======
  function fmtNum(n) {
    return Number(n || 0).toLocaleString('en-US');
  }
  function toKm(mi) {
    return Math.round((Number(mi) || 0) * KM_PER_MILE);
  }
  function fmtKm(mi) {
    return `${fmtNum(toKm(mi))} km`;
  }
  function fmtMoney(n, decimals = 2) {
    const val = Number(n || 0);
    const sign = val < 0 ? '-' : '';
    return sign + '$' + Math.abs(val).toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }
  // Preserves exact cents when non-integer ($45.50, $510.25); whole dollars when exact integer ($45, $2,405)
  function fmtMoneySmart(n) {
    const val = Math.round((Number(n) || 0) * 100) / 100;
    const hasCents = Math.abs(val - Math.round(val)) > 0.001;
    return fmtMoney(val, hasCents ? 2 : 0);
  }
  function calcDriveHours(miles) {
    return Math.round((Number(miles) || 0) / AVG_MPH);
  }
  function plural(n, word) {
    return `${fmtNum(n)} ${word}${Number(n) === 1 ? '' : 's'}`;
  }
  function esc(str) {
    return String(str ?? '').replace(/[&<>"']/g, s => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[s]));
  }
  function normCity(str) {
    return String(str || '').trim().toLowerCase().replace(/[.,;:\-–—]+/g, ' ').replace(/\s+/g, ' ').trim();
  }

  // ====== STORAGE ======
  function loadState() {
    const liveCurr = getCurrentRawWeek();
    try {
      const sl = localStorage.getItem(STORAGE_LOADS_KEY);
      const sm = localStorage.getItem(STORAGE_META_KEY);
      const sr = localStorage.getItem(STORAGE_RATE_KEY);
      const so = localStorage.getItem(STORAGE_OFFSET_KEY);
      const su = localStorage.getItem(STORAGE_UNIT_KEY);
      const sc = localStorage.getItem(STORAGE_COMPANY_KEY);
      const sg = localStorage.getItem(STORAGE_GOAL_KEY);
      const st = localStorage.getItem(STORAGE_THEME_KEY);
      const ssp = localStorage.getItem(STORAGE_STOP_PAY_KEY);
      const sf = localStorage.getItem(STORAGE_FONT_KEY);
      const ssz = localStorage.getItem(STORAGE_SIZE_KEY);
      const skm = localStorage.getItem(STORAGE_KM_KEY);
      const sws = localStorage.getItem(STORAGE_WEEK_START_KEY);
      const sac = localStorage.getItem(STORAGE_ACCENT_KEY);

      loads = sl ? JSON.parse(sl) : [];
      if (!Array.isArray(loads)) loads = [];
      weeksMeta = sm ? JSON.parse(sm) : [];
      if (!Array.isArray(weeksMeta)) weeksMeta = [];

      const pr = sr ? parseFloat(sr) : 0.75;
      driverRate = (!isNaN(pr) && pr > 0) ? pr : 0.75;

      const po = so !== null ? parseInt(so, 10) : (1 - liveCurr);
      weekOffset = isNaN(po) ? (1 - liveCurr) : po;

      defaultUnit = typeof su === 'string' ? su.trim().toUpperCase() : '';
      companyName = typeof sc === 'string' ? sc.trim() : '';

      const pg = sg ? parseInt(sg, 10) : 3000;
      weeklyGoalMiles = (!isNaN(pg) && pg >= 100) ? pg : 3000;

      appTheme = ['midnight', 'oled', 'daylight'].includes(st) ? st : 'midnight';
      const spv = ssp !== null ? parseFloat(ssp) : 45;
      extraStopPayRate = (!isNaN(spv) && spv >= 0) ? spv : 45;

      fontStyle = ['modern', 'tech', 'classic'].includes(sf) ? sf : 'modern';
      textSize = ['normal', 'large'].includes(ssz) ? ssz : 'normal';
      showKm = skm === null ? true : skm !== 'false';

      const pws = sws !== null ? parseInt(sws, 10) : 1;
      weekStartDay = (!isNaN(pws) && pws >= 0 && pws <= 6) ? pws : 1;

      accentColor = ['cyan', 'amber', 'mono'].includes(sac) ? sac : 'cyan';
      compactCards = localStorage.getItem(STORAGE_COMPACT_KEY) === 'true';
    } catch (e) {
      loads = [];
      weeksMeta = [];
      driverRate = 0.75;
      weekOffset = 1 - liveCurr;
      defaultUnit = '';
      companyName = '';
      weeklyGoalMiles = 3000;
      appTheme = 'midnight';
      extraStopPayRate = 45;
      fontStyle = 'modern';
      textSize = 'normal';
      showKm = true;
      weekStartDay = 1;
      accentColor = 'cyan';
      compactCards = false;
    }
    activeViewWeek = getCurrentRawWeek();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_LOADS_KEY, JSON.stringify(loads));
      localStorage.setItem(STORAGE_META_KEY, JSON.stringify(weeksMeta));
      localStorage.setItem(STORAGE_RATE_KEY, String(driverRate));
      localStorage.setItem(STORAGE_OFFSET_KEY, String(weekOffset));
      localStorage.setItem(STORAGE_UNIT_KEY, defaultUnit);
      localStorage.setItem(STORAGE_COMPANY_KEY, companyName);
      localStorage.setItem(STORAGE_GOAL_KEY, String(weeklyGoalMiles));
      localStorage.setItem(STORAGE_THEME_KEY, appTheme);
      localStorage.setItem(STORAGE_STOP_PAY_KEY, String(extraStopPayRate));
      localStorage.setItem(STORAGE_FONT_KEY, fontStyle);
      localStorage.setItem(STORAGE_SIZE_KEY, textSize);
      localStorage.setItem(STORAGE_KM_KEY, String(showKm));
      localStorage.setItem(STORAGE_WEEK_START_KEY, String(weekStartDay));
      localStorage.setItem(STORAGE_ACCENT_KEY, accentColor);
      localStorage.setItem(STORAGE_COMPACT_KEY, String(compactCards));
    } catch (e) {
      showToast('Storage full or blocked — export a JSON backup soon', 'error');
    }
  }

  // ====== TOAST & CONFIRM ======
  let toastTimer = null;
  function showToast(msg, type = 'success') {
    const el = document.getElementById('toast');
    const dot = document.getElementById('toastIcon');
    const txt = document.getElementById('toastText');
    if (!el || !txt) return;
    txt.textContent = msg;
    dot.className = `toast-dot ${type}`;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2800);
  }

  function askConfirm(title, message, onOk) {
    document.getElementById('confirmTitle').textContent = title;
    document.getElementById('confirmMessage').textContent = message;
    confirmCallback = onOk;
    document.getElementById('confirmModal').classList.remove('hidden');
  }
  function closeConfirm() {
    document.getElementById('confirmModal').classList.add('hidden');
    confirmCallback = null;
  }

  // ====== PAY & AGGREGATION ENGINE (AUTHORITATIVE l.week — ZERO SHIFTED PAYCHECKS!) ======
  function getTripRate(l, fallbackRate = driverRate) {
    if (l && l.rate !== undefined && l.rate !== null && l.rate !== '') {
      const lr = Number(l.rate);
      if (!isNaN(lr) && lr >= 0) return lr;
    }
    const fb = Number(fallbackRate);
    return (!isNaN(fb) && fb >= 0) ? fb : driverRate;
  }

  function getTripStopPayRate(l) {
    if (l && l.stopPayRate !== undefined && l.stopPayRate !== null && l.stopPayRate !== '') {
      const sr = Number(l.stopPayRate);
      if (!isNaN(sr) && sr >= 0) return sr;
    }
    return extraStopPayRate;
  }

  function getTripEstPay(l, fallbackRate = driverRate) {
    const tot = (Number(l && l.loadedMiles) || 0) + (Number(l && l.dhMiles) || 0);
    const stops = (Number(l && l.extraStops) || 0) * getTripStopPayRate(l);
    const det = Number(l && l.detention) || 0;
    const exp = Number(l && l.expenses) || 0;
    return Math.round((tot * getTripRate(l, fallbackRate) + stops + det + exp) * 100) / 100;
  }

  function sortTripsChronologically(trips) {
    return [...(trips || [])].sort((a, b) => {
      const da = a.pickupDate || '9999-12-31';
      const db = b.pickupDate || '9999-12-31';
      if (da !== db) return da.localeCompare(db);
      const la = Number(a.loadNo) || 999;
      const lb = Number(b.loadNo) || 999;
      if (la !== lb) return la - lb;
      return String(a.id || '').localeCompare(String(b.id || ''));
    });
  }

  function getWeekdayBadge(dateStr) {
    const d = parseISODate(dateStr);
    if (!d) return { label: '—', cls: 'dow-wk' };
    const names = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    const day = d.getUTCDay();
    return {
      label: names[day],
      cls: (day === 0 || day === 6) ? 'dow-we' : 'dow-wk'
    };
  }

  // FIXED: Chronological deadhead lookup NEVER grabs a future trip!
  function getPreviousTripLastDelivery(rawWeekNum, pickupDate, excludeId) {
    const candidates = loads
      .filter(l => l.id !== excludeId && (l.destination || (Array.isArray(l.deliveries) && l.deliveries.length)))
      .sort((a, b) => {
        const da = a.pickupDate || '9999-12-31';
        const db = b.pickupDate || '9999-12-31';
        if (da !== db) return da.localeCompare(db);
        const wa = Number(a.week) || 0;
        const wb = Number(b.week) || 0;
        if (wa !== wb) return wa - wb;
        const la = Number(a.loadNo) || 999;
        const lb = Number(b.loadNo) || 999;
        if (la !== lb) return la - lb;
        return String(a.id || '').localeCompare(String(b.id || ''));
      });
    if (!candidates.length) return '';

    const before = candidates.filter(l => {
      if (pickupDate && l.pickupDate) {
        if (l.pickupDate < pickupDate) return true;
        if (l.pickupDate > pickupDate) return false;
        return Number(l.week) <= rawWeekNum;
      }
      return Number(l.week) <= rawWeekNum;
    });

    if (!before.length) return ''; // Never fall back to a future trip!
    const prev = before[before.length - 1];
    if (Array.isArray(prev.deliveries) && prev.deliveries.length) {
      return prev.deliveries[prev.deliveries.length - 1];
    }
    return prev.destination || '';
  }

  // FIXED: Respect saved l.week so historical weeksMeta paychecks stay aligned 100%!
  function getWeekSummaries() {
    const metaMap = new Map(weeksMeta.map(m => [Number(m.week), m]));
    const loadsByWeek = new Map();
    for (const l of loads) {
      const hasValidWeek = l.week !== undefined && l.week !== null && l.week !== '' && Number.isFinite(Number(l.week));
      const rw = hasValidWeek ? Number(l.week) : getRawWeekForDate(l.pickupDate);
      if (!loadsByWeek.has(rw)) loadsByWeek.set(rw, []);
      loadsByWeek.get(rw).push(l);
    }

    const weekNums = new Set([
      ...weeksMeta.map(m => Number(m.week)).filter(Number.isFinite),
      ...loadsByWeek.keys()
    ]);

    const summaries = [];
    for (const w of Array.from(weekNums).sort((a, b) => a - b)) {
      const wLoads = sortTripsChronologically(loadsByWeek.get(w) || []);
      const derivedStart = getWeekStartISOForRawWeek(w);
      const meta = metaMap.get(w) || null;
      const startDate = (meta && meta.startDate) || (wLoads[0] && wLoads[0].pickupDate) || derivedStart;
      const rate = (meta && Number(meta.rate) > 0) ? Number(meta.rate) : driverRate;
      const loadedMiles = wLoads.reduce((s, l) => s + (Number(l.loadedMiles) || 0), 0);
      const dhMiles = wLoads.reduce((s, l) => s + (Number(l.dhMiles) || 0), 0);
      const totalMiles = loadedMiles + dhMiles;
      const paid = meta ? (Number(meta.paid) || 0) : 0;
      const estPay = Math.round(wLoads.reduce((s, l) => s + getTripEstPay(l, rate), 0) * 100) / 100;
      const stopsPay = wLoads.reduce((s, l) => s + (Number(l.extraStops) || 0) * getTripStopPayRate(l), 0);
      const detPay = wLoads.reduce((s, l) => s + (Number(l.detention) || 0), 0);
      const expPay = wLoads.reduce((s, l) => s + (Number(l.expenses) || 0), 0);
      summaries.push({
        week: w,
        dispWeek: dispWeek(w),
        startDate,
        rate,
        loads: wLoads,
        loadCount: wLoads.length,
        loadedMiles,
        dhMiles,
        totalMiles,
        estPay,
        paid,
        stopsPay,
        detPay,
        expPay
      });
    }
    return summaries;
  }

  // ====== STATE & CORRIDOR INTELLIGENCE ======
  function extractStateCodeFromCity(str) {
    const s = String(str || '').trim();
    if (!s) return '';
    const m = s.match(/[,\.\s]\s*([A-Z]{2})\b(?:\s+\d{5})?/i);
    if (m) {
      const code = m[1].toUpperCase();
      if (VALID_48_STATES.has(code)) return code;
    }
    return '';
  }

  function computeStateVisitCounts(tripList = loads) {
    const counts = {};
    for (const l of tripList) {
      const seen = new Set();
      const places = [
        l.origin, l.destination, l.dhFrom, l.dhTo,
        ...(Array.isArray(l.pickups) ? l.pickups : []),
        ...(Array.isArray(l.deliveries) ? l.deliveries : [])
      ];
      for (const p of places) {
        const st = extractStateCodeFromCity(p);
        if (st) seen.add(st);
      }
      seen.forEach(st => { counts[st] = (counts[st] || 0) + 1; });
    }
    return counts;
  }

  function computeTopCorridors(tripList = loads) {
    const map = new Map();
    for (const l of tripList) {
      const o = extractStateCodeFromCity(l.origin || (l.pickups && l.pickups[0]));
      const d = extractStateCodeFromCity(l.destination || (l.deliveries && l.deliveries[l.deliveries.length - 1]));
      if (!o || !d) continue;
      const key = `${o} → ${d}`;
      const cur = map.get(key) || { lane: key, count: 0, miles: 0 };
      cur.count += 1;
      cur.miles += (Number(l.loadedMiles) || 0) + (Number(l.dhMiles) || 0);
      map.set(key, cur);
    }
    return Array.from(map.values())
      .sort((a, b) => b.count - a.count || b.miles - a.miles)
      .slice(0, 5);
  }

  // ====== NAVIGATION ======
  function switchTab(tab) {
    if (tab !== 'log') lastMainTab = tab;
    currentTab = tab;
    ['current', 'weeks', 'stats', 'settings', 'log'].forEach(t => {
      const sec = document.getElementById(`view-${t}`);
      if (sec) sec.classList.toggle('hidden', t !== tab);
    });
    document.querySelectorAll('.tab-btn, .mobile-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === (tab === 'log' ? lastMainTab : tab));
    });
    if (tab === 'current') renderCurrent();
    if (tab === 'weeks') renderWeeks();
    if (tab === 'stats') renderStats();
    if (tab === 'settings') populateSettingsInputs();
    if (tab === 'log') updateLivePreview();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateHeaderLabels() {
    const hdrCo = document.getElementById('headerCompanyLabel');
    if (hdrCo) hdrCo.textContent = companyName || 'Driver Log';
    const hintRate = fmtMoneySmart(extraStopPayRate);
    const pHint = document.getElementById('pickupStopHint');
    const dHint = document.getElementById('deliveryStopHint');
    if (pHint) pHint.innerHTML = `1st pickup included. Each extra pickup = <strong class="c-pay">+${hintRate}</strong>.`;
    if (dHint) dHint.innerHTML = `1st delivery included. Each extra delivery = <strong class="c-pay">+${hintRate}</strong>.`;
  }

  // ====== SHARED TRIP CARD RENDERER ======
  function searchMatchesTrip(l) {
    if (currentTab !== 'weeks') return false;
    const q = searchTerm.trim().toLowerCase();
    if (!q) return false;
    const hay = [
      l.origin, l.destination, ...(l.pickups || []), ...(l.deliveries || []),
      l.unit, l.notes, l.pickupDate, l.dhFrom, l.dhTo
    ].join(' ').toLowerCase();
    return hay.includes(q);
  }

  function shortTripDate(iso) {
    const dt = parseISODate(iso);
    return dt
      ? dt.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' })
      : (iso || '');
  }

  function renderTripCardHtml(l, fallbackRate, tripIndex = 1) {
    const tot = (Number(l.loadedMiles) || 0) + (Number(l.dhMiles) || 0);
    const est = getTripEstPay(l, fallbackRate);
    const stopRate = getTripStopPayRate(l);
    const allStops = (Array.isArray(l.pickups) || Array.isArray(l.deliveries))
      ? [...(l.pickups || []), ...(l.deliveries || [])].filter(Boolean)
      : [l.origin, l.destination].filter(Boolean);

    const puDateShort = shortTripDate(l.pickupDate);
    const delDateShort = shortTripDate(l.deliveryDate);

    const routeHtml = allStops.length > 1
      ? `<div class="route-stops">` + allStops.map((st, i) => {
          const isFirst = i === 0;
          const isLast = i === allStops.length - 1;
          const dotCls = isFirst ? 'pu' : (isLast ? 'del' : 'mid');
          const dtLbl = isFirst ? puDateShort : (isLast ? delDateShort : '');
          return `
            <div class="route-stop-row">
              <div class="route-stop-left">
                <span class="route-dot ${dotCls}"></span>
                <span class="route-city truncate">${esc(st)}</span>
              </div>
              ${dtLbl ? `<span class="route-date tnum">${esc(dtLbl)}</span>` : ''}
            </div>
            ${!isLast ? '<div class="route-connector" aria-hidden="true"></div>' : ''}
          `;
        }).join('') + `</div>`
      : `<div class="route-stop-row">
          <div class="route-stop-left">
            <span class="route-dot pu"></span>
            <span class="route-city truncate">${esc(l.origin || 'Stop')}</span>
          </div>
          ${puDateShort ? `<span class="route-date tnum">${esc(puDateShort)}</span>` : ''}
        </div>`;

    const dhRow = (l.dhFrom && l.dhTo && normCity(l.dhFrom) !== normCity(l.dhTo))
      ? `<div class="dh-banner">
           <span class="truncate">Empty: ${esc(l.dhFrom)} → ${esc(l.dhTo)}</span>
           ${Number(l.dhMiles) > 0 ? `<span class="tnum">${fmtNum(l.dhMiles)} mi <span class="km-inline">(${fmtKm(l.dhMiles)})</span></span>` : ''}
         </div>`
      : '';

    const dhPct = tot > 0 ? Math.round(((Number(l.dhMiles) || 0) / tot) * 100) : 0;
    const extraStops = Number(l.extraStops) || 0;
    const det = Number(l.detention) || 0;
    const exp = Number(l.expenses) || 0;
    const wd = getWeekdayBadge(l.pickupDate);
    const hasTags = dhPct > 15 || extraStops > 0 || det > 0 || exp > 0;

    return `
      <article class="trip-card ${searchMatchesTrip(l) ? 'search-hit' : ''}">
        <div class="trip-main">
          <div class="trip-header-row">
            <div class="trip-idx-col">
              <span class="trip-idx tnum">#${tripIndex}</span>
              <span class="dow-tag ${wd.cls}">${wd.label}</span>
            </div>
            <div class="trip-route-col">
              ${dhRow}
              ${routeHtml}
            </div>
          </div>

          <div class="trip-metrics">
            <div class="trip-miles-row tnum">
              <span><strong class="c-accent">${fmtNum(tot)} mi</strong> <span class="km-inline">(${fmtKm(tot)})</span></span>
              <span class="c-muted">${fmtNum(l.loadedMiles)} loaded · ${fmtNum(l.dhMiles)} empty</span>
            </div>
            ${hasTags ? `
              <div class="trip-tags-row tnum">
                ${dhPct > 15 ? `<span class="pill pill-warn">${dhPct}% empty</span>` : ''}
                ${extraStops > 0 ? `<span class="pill pill-pay">+${extraStops} extra (+${fmtMoneySmart(extraStops * stopRate)})</span>` : ''}
                ${det > 0 ? `<span class="pill pill-warn">Det +${fmtMoneySmart(det)}</span>` : ''}
                ${exp > 0 ? `<span class="pill pill-accent">Reimb. +${fmtMoneySmart(exp)}</span>` : ''}
              </div>
            ` : ''}
            ${l.notes ? `<div><span class="trip-note">${esc(l.notes)}</span></div>` : ''}
          </div>
        </div>

        <div class="trip-right">
          <div class="trip-pay tnum">${fmtMoney(est, 2)} est</div>
          <div class="trip-actions">
            <button type="button" data-dup-id="${esc(l.id)}" class="btn btn-secondary btn-icon" title="Duplicate trip (repeat lane)" aria-label="Duplicate trip">${ico('copy')}</button>
            <button type="button" data-edit-id="${esc(l.id)}" class="btn btn-secondary btn-icon" title="Edit trip" aria-label="Edit trip">${ico('pencil')}</button>
            <button type="button" data-delete-id="${esc(l.id)}" class="btn btn-soft-danger btn-icon" title="Delete trip" aria-label="Delete trip">${ico('trash')}</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderChronologicalWeekBody(w, rateToUse, isPaidWeek = false) {
    const sorted = sortTripsChronologically(w.loads);
    if (!sorted.length) {
      if (loads.length === 0) {
        return `
          <div class="empty-box">
            <div class="empty-icon">${ico('compass')}</div>
            <div>
              <h4 style="margin:0; font-size:0.95rem; font-weight:800;">Welcome to Truckers Journal</h4>
              <p class="section-sub" style="max-width:24rem; margin:0.3rem auto 0;">Start logging your runs locally on this device, or restore your JSON backup in one tap.</p>
            </div>
            <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.55rem;">
              <button type="button" id="emptyAddFirstBtn" class="btn btn-primary">${ico('plus-circle')} Add First Trip</button>
              <button type="button" id="emptyImportBtn" class="btn btn-soft-pay">${ico('upload')} Import Backup (JSON)</button>
            </div>
          </div>`;
      }
      return `
        <div class="empty-box" style="padding:1.25rem; border-style:dashed; border-color:var(--border-card);">
          <span class="c-muted" style="font-size:0.78rem;">No trips logged for Week ${w.dispWeek}.</span>
        </div>`;
    }

    const cards = sorted.map((l, idx) => renderTripCardHtml(l, rateToUse, idx + 1)).join('');
    const variance = isPaidWeek ? Math.round((w.paid - w.estPay) * 100) / 100 : null;
    const varBadge = isPaidWeek && Math.abs(variance) >= 0.5
      ? `<span class="pill ${variance >= 0 ? 'pill-pay' : 'pill-danger'} tnum">${variance >= 0 ? '+' : ''}${fmtMoneySmart(variance)} vs est</span>`
      : '';

    return `
      <div class="trip-list">${cards}</div>
      <div class="trip-summary-bar tnum">
        <div class="trip-summary-line">
          <span class="c-muted" style="font-weight:700;">Week ${w.dispWeek} Summary · ${plural(sorted.length, 'trip')}</span>
          <div style="display:flex; flex-wrap:wrap; gap:0.45rem; font-size:0.7rem; font-weight:700;">
            ${w.stopsPay > 0 ? `<span class="c-pay">Stops +${fmtMoneySmart(w.stopsPay)}</span>` : ''}
            ${w.detPay > 0 ? `<span class="c-warn">Det +${fmtMoneySmart(w.detPay)}</span>` : ''}
            ${w.expPay > 0 ? `<span class="c-accent">Exp +${fmtMoneySmart(w.expPay)}</span>` : ''}
          </div>
        </div>
        <div class="trip-summary-line">
          <span><strong class="c-accent">${fmtNum(w.totalMiles)} mi</strong> <span class="km-inline">(${fmtKm(w.totalMiles)})</span></span>
          <div style="display:flex; align-items:center; gap:0.45rem;">
            ${varBadge}
            <strong class="c-pay">${isPaidWeek ? `${fmtMoneySmart(w.paid)} paid` : `${fmtMoney(w.estPay, 2)} est`}</strong>
          </div>
        </div>
      </div>
    `;
  }

  function wireTripCardActions(container) {
    container.querySelectorAll('[data-dup-id]').forEach(btn => {
      btn.addEventListener('click', (e) => { e.stopPropagation(); duplicateLoad(btn.dataset.dupId); });
    });
    container.querySelectorAll('[data-edit-id]').forEach(btn => {
      btn.addEventListener('click', (e) => { e.stopPropagation(); startEditLoad(btn.dataset.editId); });
    });
    container.querySelectorAll('[data-delete-id]').forEach(btn => {
      btn.addEventListener('click', (e) => { e.stopPropagation(); deleteLoad(btn.dataset.deleteId); });
    });
  }

  // ====== TAB 1: CURRENT WEEK (WITH QUICK ◀/▶ WEEK STEPPER & MARK PAID) ======
  function renderCurrent() {
    const liveRawWeek = getCurrentRawWeek();
    if (activeViewWeek === null || !Number.isFinite(activeViewWeek)) activeViewWeek = liveRawWeek;

    const summaries = getWeekSummaries();
    const map = new Map(summaries.map(w => [w.week, w]));
    const curr = map.get(activeViewWeek) || {
      week: activeViewWeek,
      dispWeek: dispWeek(activeViewWeek),
      startDate: getWeekStartISOForRawWeek(activeViewWeek),
      totalMiles: 0, loadedMiles: 0, dhMiles: 0,
      estPay: 0, paid: 0, stopsPay: 0, detPay: 0, expPay: 0,
      loadCount: 0, rate: driverRate, loads: []
    };

    const isPaid = curr.paid > 0;
    const isLiveWeek = activeViewWeek === liveRawWeek;
    const rangeStr = getWeekRangeLabel(curr.startDate);
    const goalPct = weeklyGoalMiles > 0 ? Math.round((curr.totalMiles / weeklyGoalMiles) * 100) : 0;
    const displayPay = isPaid ? curr.paid : curr.estPay;
    const driveHrs = calcDriveHours(curr.totalMiles);
    const estHr = curr.totalMiles > 0 ? (displayPay / (curr.totalMiles / AVG_MPH)) : 0;
    const effRate = curr.totalMiles > 0 ? (displayPay / curr.totalMiles) : curr.rate;
    const extraPlusDet = curr.stopsPay + curr.detPay;

    // Consistent Unit resolution (Settings Default Unit -> latest trip unit in week)
    const lastTripUnit = curr.loads.length ? (curr.loads[curr.loads.length - 1].unit || '') : '';
    const unitLabel = defaultUnit || String(lastTripUnit).trim().toUpperCase();

    const variance = isPaid && curr.estPay > 0 ? Math.round((curr.paid - curr.estPay) * 100) / 100 : null;

    const box = document.getElementById('currentWeekCard');
    box.innerHTML = `
      <div class="hero-card">
        <div class="hero-top">
          <div style="min-width:0; flex:1;">
            <div class="week-nav-strip">
              <div class="week-stepper">
                <button type="button" id="prevWeekStepBtn" class="week-step-btn" title="Previous week" aria-label="Previous week">${ico('chevron-left')}</button>
                <button type="button" id="currWeekNumBtn" class="week-num-trigger tnum" title="Personalize week number">
                  ${ico('calendar-clock')} Week ${curr.dispWeek} ${ico('pencil', 'width:0.78em;height:0.78em;opacity:0.75;')}
                </button>
                <button type="button" id="nextWeekStepBtn" class="week-step-btn" title="Next week" aria-label="Next week">${ico('chevron-right')}</button>
              </div>
              ${!isLiveWeek ? `<button type="button" id="jumpTodayWeekBtn" class="pill pill-accent" style="cursor:pointer;">Today</button>` : ''}
              <span class="pill pill-pay tnum">$${Number(curr.rate || driverRate).toFixed(2)}/mi</span>
              <span class="pill pill-neutral tnum">${ico('truck')} ${unitLabel ? `UNIT ${esc(unitLabel)}` : 'UNIT —'}</span>
              ${isPaid ? `<button type="button" id="currMarkPaidBadge" class="pill pill-pay" style="cursor:pointer;">${ico('check-circle')} Paid</button>` : ''}
            </div>
            <div class="hero-date">${esc(rangeStr)}</div>
            <div class="hero-sub tnum">
              <span>${plural(curr.loadCount, 'trip')} logged</span>
              ${curr.totalMiles > 0 ? `<span>· ${fmtNum(curr.loadedMiles)} loaded / ${fmtNum(curr.dhMiles)} empty</span>` : ''}
              ${variance !== null && Math.abs(variance) >= 0.5 ? `<span class="pill ${variance >= 0 ? 'pill-pay' : 'pill-danger'}">${variance >= 0 ? '+' : ''}${fmtMoneySmart(variance)} vs est</span>` : ''}
            </div>
          </div>

          <div class="hero-actions">
            ${curr.loadCount > 0 ? `
              <button type="button" id="currMarkPaidBtn" class="btn ${isPaid ? 'btn-soft-pay' : 'btn-soft-warn'}" title="Record paycheck settlement">
                ${ico(isPaid ? 'check-circle' : 'dollar')} <span>${isPaid ? 'Edit Paid' : 'Settle'}</span>
              </button>` : ''}
            <button type="button" id="currShareCardBtn" class="btn btn-soft-accent" title="Create shareable Week Card image">
              ${ico('share')} <span>Share</span>
            </button>
            <button type="button" id="currWeekToggleBtn" class="btn btn-secondary btn-icon" title="Expand or collapse trips" aria-label="Toggle trips">
              <span class="chev-rot ${currentWeekExpanded ? 'open' : ''}">${ico('chevron-down')}</span>
            </button>
          </div>
        </div>

        <!-- KPI Strip -->
        <div class="kpi-strip tnum">
          <div>
            <div class="kpi-label">${isPaid ? 'Actual Paid' : 'Est. Weekly Pay'}</div>
            <div class="kpi-val kpi-val-lg c-pay">${fmtMoney(displayPay, 2)}</div>
            ${isPaid && curr.estPay > 0 ? `<div class="kpi-meta">Est. ${fmtMoney(curr.estPay, 2)}</div>` : ''}
          </div>
          <div>
            <div class="kpi-label">Total Miles</div>
            <div class="kpi-val c-accent">${fmtNum(curr.totalMiles)} mi</div>
            <span class="km-sub">${fmtKm(curr.totalMiles)}</span>
          </div>
          <div>
            <div class="kpi-label">Stops &amp; Detention</div>
            <div class="kpi-val c-primary">${fmtMoneySmart(extraPlusDet)}</div>
            <div class="kpi-meta">${curr.expPay > 0 ? `+${fmtMoneySmart(curr.expPay)} reimb.` : 'Extras logged'}</div>
          </div>
          <div>
            <div class="kpi-label">${curr.totalMiles > 0 ? 'Effective $/mi' : 'Active Rate'}</div>
            <div class="kpi-val c-pay">$${effRate.toFixed(2)}</div>
            <div class="kpi-meta">Base $${Number(curr.rate || driverRate).toFixed(2)}/mi</div>
          </div>
        </div>

        <!-- Wrap-Safe Weekly Goal Gauge -->
        <div class="goal-box tnum">
          <div class="goal-head">
            <span style="font-weight:700; display:inline-flex; align-items:center; gap:0.35rem;">
              <span class="${goalPct >= 100 ? 'c-warn' : 'c-accent'}">${ico('target')}</span> Weekly Goal
            </span>
            <strong class="${goalPct >= 100 ? 'c-pay' : 'c-accent'}">${fmtNum(curr.totalMiles)} / ${fmtNum(weeklyGoalMiles)} mi (${goalPct}%)</strong>
          </div>
          <div class="goal-track">
            <div class="goal-fill ${goalPct >= 100 ? 'met' : ''}" style="width:${Math.min(100, goalPct)}%;"></div>
          </div>
          <div class="goal-foot">
            <div class="goal-foot-left">
              ${goalPct >= 100
                ? `<span class="pill pill-pay">Goal reached!</span>`
                : `<span class="pill pill-neutral">${fmtNum(Math.max(0, weeklyGoalMiles - curr.totalMiles))} mi left</span>`}
              ${curr.expPay > 0 ? `<span class="pill pill-accent">+${fmtMoneySmart(curr.expPay)} reimb</span>` : ''}
              <span><strong class="c-warn">${fmtNum(driveHrs)} hrs</strong> (~${AVG_MPH} mph)</span>
            </div>
            <div class="goal-foot-right">
              Est. <span class="c-pay">$${estHr.toFixed(2)}/hr</span>
            </div>
          </div>
        </div>

        <!-- Chronological Trips Accordion -->
        <div class="accordion ${currentWeekExpanded ? 'open' : ''}" style="margin-top:1rem;">
          <div>
            <div style="padding-top:1rem; border-top:1px solid var(--border-subtle); display:flex; flex-direction:column; gap:0.75rem;">
              <div style="display:flex; align-items:center; justify-content:space-between;">
                <h3 style="margin:0; font-size:0.74rem; font-weight:800; text-transform:uppercase; letter-spacing:0.07em; color:var(--text-secondary);">
                  Week ${curr.dispWeek} Trips (${curr.loadCount})
                </h3>
              </div>
              ${renderChronologicalWeekBody(curr, curr.rate || driverRate, isPaid)}
            </div>
          </div>
        </div>

        <button type="button" id="currWeekBottomAddBtn" class="${loads.length === 0 ? 'hidden' : ''} btn btn-primary btn-lg btn-full" style="margin-top:1rem;">
          ${ico('plus-circle')} Add Trip to Week ${curr.dispWeek}
        </button>
      </div>
    `;

    document.getElementById('prevWeekStepBtn').addEventListener('click', () => {
      activeViewWeek -= 1;
      renderCurrent();
    });
    document.getElementById('nextWeekStepBtn').addEventListener('click', () => {
      activeViewWeek += 1;
      renderCurrent();
    });
    const jumpToday = document.getElementById('jumpTodayWeekBtn');
    if (jumpToday) jumpToday.addEventListener('click', () => { activeViewWeek = getCurrentRawWeek(); renderCurrent(); });

    document.getElementById('currWeekNumBtn').addEventListener('click', openWeekModal);
    document.getElementById('currShareCardBtn').addEventListener('click', () => openShareCardModal(curr.week));
    document.getElementById('currWeekToggleBtn').addEventListener('click', () => {
      currentWeekExpanded = !currentWeekExpanded;
      renderCurrent();
    });
    const mpBtn = document.getElementById('currMarkPaidBtn');
    if (mpBtn) mpBtn.addEventListener('click', () => openMarkPaidModal(curr.week));
    const mpBadge = document.getElementById('currMarkPaidBadge');
    if (mpBadge) mpBadge.addEventListener('click', () => openMarkPaidModal(curr.week));

    document.getElementById('currWeekBottomAddBtn').addEventListener('click', () => openNewTripForm(curr.week));
    const emptyAdd = document.getElementById('emptyAddFirstBtn');
    if (emptyAdd) emptyAdd.addEventListener('click', () => openNewTripForm(curr.week));
    const emptyImp = document.getElementById('emptyImportBtn');
    if (emptyImp) emptyImp.addEventListener('click', () => document.getElementById('importFileInput').click());

    wireTripCardActions(box);
  }

  // ====== TAB 2: ALL WEEKS LOG (NON-NESTED SEMANTIC BUTTONS + TRUE EXPAND ALL) ======
  function getFilteredWeeks() {
    const q = searchTerm.trim().toLowerCase();
    return getWeekSummaries()
      .slice()
      .reverse()
      .filter(w => {
        if (currentFilter === 'paid' && w.paid <= 0) return false;
        if (currentFilter === 'pending' && w.paid > 0) return false;
        if (q) {
          const hay = [
            `w${w.dispWeek}`, `week ${w.dispWeek}`, w.startDate, getWeekRangeLabel(w.startDate),
            ...w.loads.flatMap(l => [
              l.origin, l.destination, ...(l.pickups || []), ...(l.deliveries || []),
              l.unit, l.notes, l.pickupDate, l.dhFrom, l.dhTo
            ])
          ].join(' ').toLowerCase();
          return hay.includes(q);
        }
        return true;
      });
  }

  function renderWeeks() {
    const q = searchTerm.trim().toLowerCase();
    const allSums = getWeekSummaries();
    const maxWkMiles = allSums.reduce((mx, w) => Math.max(mx, w.totalMiles), 0);
    const summaries = getFilteredWeeks();
    const liveRawWeek = getCurrentRawWeek();

    document.getElementById('weeksSubtitle').textContent =
      `Showing ${plural(summaries.length, 'week')} (newest first) — tap any row to inspect trips.`;

    const expandBtn = document.getElementById('expandAllBtn');
    if (expandBtn) {
      const allOpen = summaries.length > 0 && summaries.every(w => expandedWeeks.has(w.week));
      expandBtn.textContent = allOpen ? 'Collapse All' : 'Expand All';
    }

    const listEl = document.getElementById('weeksList');
    if (!summaries.length) {
      listEl.innerHTML = `<div class="card card-pad" style="text-align:center; color:var(--text-muted); font-size:0.84rem; padding:2.5rem 1rem;">No matching weeks found. Try clearing your search or filter.</div>`;
      return;
    }

    listEl.innerHTML = summaries.map(w => {
      const isOpen = expandedWeeks.has(w.week) || q.length > 0;
      const rangeStr = getWeekRangeLabel(w.startDate);
      const isPaid = w.paid > 0;
      const isBestWk = maxWkMiles > 0 && w.totalMiles === maxWkMiles;
      const isCurrentWk = w.week === liveRawWeek;
      const variance = isPaid && w.estPay > 0 ? Math.round((w.paid - w.estPay) * 100) / 100 : null;

      return `
        <div class="card week-item">
          <div class="week-row-head">
            <div class="week-row-top">
              <button type="button" data-toggle-week="${w.week}" class="week-toggle-area" aria-expanded="${isOpen ? 'true' : 'false'}">
                <div class="wk-badge tnum">
                  <span class="wk-badge-lbl">WK</span>
                  <span class="wk-badge-num">${w.dispWeek}</span>
                </div>
                <div style="flex:1; min-width:0;">
                  <div style="font-size:0.86rem; font-weight:800; color:var(--text-primary);" class="truncate">${esc(rangeStr)}</div>
                  <div style="display:flex; flex-wrap:wrap; align-items:center; gap:0.35rem; margin-top:0.2rem; font-size:0.71rem; color:var(--text-muted);" class="tnum">
                    <span>${plural(w.loadCount, 'trip')} · ${fmtNum(w.loadedMiles)} loaded · ${fmtNum(w.dhMiles)} empty</span>
                    ${isCurrentWk ? `<span class="pill pill-accent" style="padding:0.08rem 0.42rem; font-size:0.62rem;">Current</span>` : ''}
                    ${isBestWk ? `<span class="pill pill-warn" style="padding:0.08rem 0.42rem; font-size:0.62rem;">★ Best</span>` : ''}
                  </div>
                </div>
              </button>
              <button type="button" data-mark-paid="${w.week}" class="pill ${isPaid ? 'pill-pay' : 'pill-warn'}" style="cursor:pointer;" title="${isPaid ? 'Edit paid amount' : 'Mark week paid'}">
                ${isPaid ? 'Paid' : 'Pending'}
              </button>
            </div>

            <div class="week-row-bottom tnum">
              <div style="display:flex; flex-wrap:wrap; align-items:center; gap:0.4rem;">
                ${variance !== null && Math.abs(variance) >= 0.5
                  ? `<span class="pill ${variance >= 0 ? 'pill-pay' : 'pill-danger'}" style="font-size:0.64rem;">${variance >= 0 ? '+' : ''}${fmtMoneySmart(variance)} vs est</span>`
                  : `<span style="font-size:0.7rem; color:var(--text-muted);">$${Number(w.rate || driverRate).toFixed(2)}/mi base</span>`}
              </div>
              <button type="button" data-toggle-week="${w.week}" style="display:inline-flex; align-items:center; gap:0.75rem;">
                <span><strong class="c-accent">${fmtNum(w.totalMiles)} mi</strong> <span class="km-inline" style="font-size:0.7rem;">(${fmtKm(w.totalMiles)})</span></span>
                <strong class="${isPaid ? 'c-pay' : 'c-warn'}">${isPaid ? `${fmtMoneySmart(w.paid)} paid` : `${fmtMoneySmart(w.estPay)} est`}</strong>
                <span class="chev-rot c-muted ${isOpen ? 'open' : ''}">${ico('chevron-down')}</span>
              </button>
            </div>
          </div>

          <div class="accordion ${isOpen ? 'open' : ''}">
            <div>
              <div class="week-body-inner">
                <div style="display:flex; flex-wrap:wrap; justify-content:flex-end; gap:0.45rem;">
                  <button type="button" data-add-to-week="${w.week}" class="btn btn-secondary" style="padding:0.38rem 0.7rem; font-size:0.7rem;">
                    ${ico('plus')} Add Trip
                  </button>
                  <button type="button" data-mark-paid="${w.week}" class="btn ${isPaid ? 'btn-soft-pay' : 'btn-soft-warn'}" style="padding:0.38rem 0.7rem; font-size:0.7rem;">
                    ${ico(isPaid ? 'check-circle' : 'dollar')} ${isPaid ? 'Edit Paid' : 'Mark Paid'}
                  </button>
                  <button type="button" data-share-week="${w.week}" class="btn btn-soft-accent" style="padding:0.38rem 0.7rem; font-size:0.7rem;">
                    ${ico('share')} Share Card
                  </button>
                </div>
                ${renderChronologicalWeekBody(w, w.rate || driverRate, isPaid)}
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    listEl.querySelectorAll('[data-toggle-week]').forEach(btn => {
      btn.addEventListener('click', () => {
        const wk = Number(btn.dataset.toggleWeek);
        if (expandedWeeks.has(wk)) expandedWeeks.delete(wk);
        else expandedWeeks.add(wk);
        renderWeeks();
      });
    });
    listEl.querySelectorAll('[data-mark-paid]').forEach(btn => {
      btn.addEventListener('click', (e) => { e.stopPropagation(); openMarkPaidModal(Number(btn.dataset.markPaid)); });
    });
    listEl.querySelectorAll('[data-share-week]').forEach(btn => {
      btn.addEventListener('click', (e) => { e.stopPropagation(); openShareCardModal(Number(btn.dataset.shareWeek)); });
    });
    listEl.querySelectorAll('[data-add-to-week]').forEach(btn => {
      btn.addEventListener('click', (e) => { e.stopPropagation(); openNewTripForm(Number(btn.dataset.addToWeek)); });
    });
    wireTripCardActions(listEl);
  }

  // ====== MARK PAID MODAL ======
  function openMarkPaidModal(rawWeek) {
    const w = getWeekSummaries().find(x => x.week === rawWeek);
    if (!w) return;
    activeMarkPaidWeek = rawWeek;
    const isPaid = w.paid > 0;
    document.getElementById('markPaidTitle').textContent = `Week ${w.dispWeek} · ${isPaid ? 'Paid' : 'Pending'}`;
    document.getElementById('markPaidSubtitle').textContent = `${getWeekRangeLabel(w.startDate)} · Est. ${fmtMoney(w.estPay, 2)}`;
    const inp = document.getElementById('markPaidAmountInput');
    inp.value = isPaid ? Number(w.paid).toFixed(2) : Number(w.estPay || 0).toFixed(2);
    document.getElementById('markPaidModal').classList.remove('hidden');
    setTimeout(() => { try { inp.focus(); inp.select(); } catch (_) {} }, 40);
  }

  function closeMarkPaidModal() {
    document.getElementById('markPaidModal').classList.add('hidden');
    activeMarkPaidWeek = null;
  }

  function setWeekPaidValue(rawWeek, amount) {
    if (rawWeek === null || rawWeek === undefined) return;
    const cleanAmt = Math.max(0, Math.round((Number(amount) || 0) * 100) / 100);
    let meta = weeksMeta.find(m => Number(m.week) === Number(rawWeek));
    if (!meta) {
      const w = getWeekSummaries().find(x => x.week === rawWeek);
      meta = {
        week: rawWeek,
        startDate: w ? w.startDate : getWeekStartISOForRawWeek(rawWeek),
        rate: driverRate,
        paid: cleanAmt,
        colJ: null,
        tags: []
      };
      weeksMeta.push(meta);
    } else {
      meta.paid = cleanAmt;
    }
    saveState();
    closeMarkPaidModal();
    renderCurrent();
    if (currentTab === 'weeks') renderWeeks();
    if (currentTab === 'stats') renderStats();
    showToast(
      cleanAmt > 0 ? `Week ${dispWeek(rawWeek)} settled at ${fmtMoneySmart(cleanAmt)}` : `Week ${dispWeek(rawWeek)} marked pending`,
      cleanAmt > 0 ? 'success' : 'info'
    );
  }

  // ====== WEEK NUMBER MODAL ======
  function openWeekModal() {
    const refWeek = activeViewWeek ?? getCurrentRawWeek();
    const curDisp = dispWeek(refWeek);
    document.getElementById('customWeekNumInput').value = curDisp;
    document.querySelectorAll('.preset-wk-btn').forEach(btn => {
      const match = Number(btn.dataset.presetWk) === curDisp;
      btn.className = `btn preset-wk-btn ${match ? 'btn-primary' : 'btn-secondary'}`;
    });
    document.getElementById('weekNumModal').classList.remove('hidden');
  }
  function closeWeekModal() {
    document.getElementById('weekNumModal').classList.add('hidden');
  }
  function applyNewWeekNum(val) {
    const n = parseInt(val, 10);
    if (isNaN(n) || n < 1) { showToast('Enter a valid week number (1+)', 'error'); return; }
    const refWeek = activeViewWeek ?? getCurrentRawWeek();
    weekOffset = n - refWeek;
    saveState();
    renderCurrent();
    if (currentTab === 'weeks') renderWeeks();
    if (currentTab === 'stats') renderStats();
    closeWeekModal();
    showToast(`Active week set to Week ${n}`);
  }

  // ====== TAB 3: DYNAMIC MULTI-YEAR STATS & OFFLINE CANVAS CHARTS ======
  function getAvailableYears() {
    const set = new Set([String(new Date().getFullYear())]);
    loads.forEach(l => {
      const y = String(l.pickupDate || '').slice(0, 4);
      if (/^\d{4}$/.test(y)) set.add(y);
    });
    return Array.from(set).sort().reverse();
  }

  function getStatsScope() {
    const years = getAvailableYears();
    if (!selectedStatsYear) {
      // Pick the most recent year that actually has trips, or current year
      const latestWithTrips = years.find(y => loads.some(l => String(l.pickupDate || '').startsWith(y)));
      selectedStatsYear = latestWithTrips || years[0];
    }
    if (selectedStatsYear !== 'all' && !years.includes(selectedStatsYear)) {
      selectedStatsYear = years[0];
    }
    const scopedLoads = selectedStatsYear === 'all'
      ? loads
      : loads.filter(l => String(l.pickupDate || '').startsWith(selectedStatsYear));
    const scopedSummaries = getWeekSummaries().filter(w => {
      if (selectedStatsYear === 'all') return true;
      return String(w.startDate || '').startsWith(selectedStatsYear) ||
        w.loads.some(l => String(l.pickupDate || '').startsWith(selectedStatsYear));
    });
    return { years, scopedLoads, scopedSummaries };
  }

  function formatMonthKey(ym) {
    const [y, m] = ym.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, 1));
    return dt.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
  }

  function renderMonthBreakdown(scopedLoads) {
    const bar = document.getElementById('monthPillsBar');
    const card = document.getElementById('monthBreakdownCard');
    if (!bar || !card) return;

    const monthsSet = new Set();
    scopedLoads.forEach(l => {
      const d = String(l.pickupDate || '');
      if (/^\d{4}-\d{2}/.test(d)) monthsSet.add(d.slice(0, 7));
    });
    const months = Array.from(monthsSet).sort().reverse();
    if (selectedStatsMonth !== 'all' && !months.includes(selectedStatsMonth)) {
      selectedStatsMonth = 'all';
    }

    const allLabel = selectedStatsYear === 'all' ? 'All Time' : `All ${selectedStatsYear}`;
    const pill = (val, label) => {
      const active = selectedStatsMonth === val;
      return `<button type="button" data-month-key="${val}" class="filter-pill ${active ? 'active' : ''}" style="flex-shrink:0;">${label}</button>`;
    };
    bar.innerHTML = pill('all', allLabel) + months.map(ym => pill(ym, formatMonthKey(ym))).join('');
    bar.querySelectorAll('[data-month-key]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedStatsMonth = btn.dataset.monthKey;
        renderMonthBreakdown(scopedLoads);
      });
    });

    const subset = selectedStatsMonth === 'all'
      ? scopedLoads
      : scopedLoads.filter(l => String(l.pickupDate || '').startsWith(selectedStatsMonth));

    const miles = subset.reduce((s, l) => s + (Number(l.loadedMiles) || 0) + (Number(l.dhMiles) || 0), 0);
    const totalPay = subset.reduce((s, l) => s + getTripEstPay(l, driverRate), 0);
    const driveHrs = calcDriveHours(miles);
    const heading = selectedStatsMonth === 'all' ? allLabel : formatMonthKey(selectedStatsMonth);

    card.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:0.7rem;">
        <strong class="c-accent" style="font-size:0.75rem; text-transform:uppercase; letter-spacing:0.07em;">${esc(heading)}</strong>
        <span class="c-muted tnum" style="font-size:0.72rem;">${plural(subset.length, 'trip')}</span>
      </div>
      <div class="field-grid-4 tnum">
        <div>
          <div class="kpi-label">Miles</div>
          <div style="font-size:1.1rem; font-weight:800; margin-top:0.18rem;" class="c-accent">${fmtNum(miles)} mi</div>
          <span class="km-sub">${fmtKm(miles)}</span>
        </div>
        <div>
          <div class="kpi-label">Trips</div>
          <div style="font-size:1.1rem; font-weight:800; margin-top:0.18rem;">${fmtNum(subset.length)}</div>
          <div class="kpi-meta">Logged</div>
        </div>
        <div>
          <div class="kpi-label">Est. Total Pay</div>
          <div style="font-size:1.1rem; font-weight:800; margin-top:0.18rem;" class="c-pay">${fmtMoney(totalPay, 2)}</div>
          <div class="kpi-meta">Per-trip rates</div>
        </div>
        <div>
          <div class="kpi-label">Est. Drive Time</div>
          <div style="font-size:1.1rem; font-weight:800; margin-top:0.18rem;" class="c-warn">${fmtNum(driveHrs)} hrs</div>
          <div class="kpi-meta">at ~${AVG_MPH} mph avg</div>
        </div>
      </div>
    `;
  }

  function stateFillColor(n) {
    if (!n || n <= 0) return 'var(--map-empty)';
    if (n <= 2) return '#0369a1';
    if (n <= 5) return '#0ea5e9';
    if (n <= 9) return '#06b6d4';
    return '#10b981';
  }

  function renderStatesMap(scopedLoads = loads) {
    const svg = document.getElementById('usStatesMapSvg');
    const pill = document.getElementById('statesCountPill');
    const tip = document.getElementById('stateTooltipText');
    if (!svg) return;
    const counts = computeStateVisitCounts(scopedLoads);
    const visited = Object.keys(counts).filter(k => counts[k] > 0).length;
    if (pill) pill.textContent = `${visited} / 48 States Driven`;
    svg.innerHTML = Object.entries(US_48_PATHS).map(([st, d]) => {
      const c = counts[st] || 0;
      return `<path class="us-state-path" data-st="${st}" d="${d}" fill="${stateFillColor(c)}"><title>${st} — ${plural(c, 'trip')}</title></path>`;
    }).join('');
    svg.querySelectorAll('.us-state-path').forEach(p => {
      const show = () => {
        const st = p.dataset.st;
        const c = counts[st] || 0;
        if (tip) {
          tip.innerHTML = `<span style="display:inline-flex; align-items:center; gap:0.4rem; font-weight:700;" class="${c > 0 ? 'c-pay' : 'c-muted'}">
            <span class="pill pill-accent" style="padding:0.1rem 0.45rem;">${st}</span> ${plural(c, 'trip')} logged
          </span>`;
        }
      };
      p.addEventListener('click', show);
      p.addEventListener('mouseenter', show);
    });
  }

  function renderDriverInsights(scopedLoads) {
    const grid = document.getElementById('driverInsightsGrid');
    if (!grid) return;

    const tripCount = scopedLoads.length;
    const totalLoaded = scopedLoads.reduce((s, l) => s + (Number(l.loadedMiles) || 0), 0);
    const totalDh = scopedLoads.reduce((s, l) => s + (Number(l.dhMiles) || 0), 0);
    const totalAll = totalLoaded + totalDh;
    const avgHaul = tripCount > 0 ? Math.round(totalLoaded / tripCount) : 0;
    const dhPct = totalAll > 0 ? (totalDh / totalAll) * 100 : 0;
    const totalExtraStops = scopedLoads.reduce((s, l) => s + (Number(l.extraStops) || 0), 0);
    const totalStopPay = scopedLoads.reduce((s, l) => s + (Number(l.extraStops) || 0) * getTripStopPayRate(l), 0);

    const stateCounts = computeStateVisitCounts(scopedLoads);
    const top5 = Object.entries(stateCounts)
      .filter(([, c]) => c > 0)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 5);
    const maxStateCnt = top5.length ? top5[0][1] : 1;

    const topCorridors = computeTopCorridors(scopedLoads);
    const maxCorrCnt = topCorridors.length ? topCorridors[0].count : 1;

    const dowCounts = [0, 0, 0, 0, 0, 0, 0];
    const dowLabels = Array.from({ length: 7 }, (_, i) => DAY_LETTERS[(weekStartDay + i) % 7]);
    const dowNames = Array.from({ length: 7 }, (_, i) => DAY_SHORT_NAMES[(weekStartDay + i) % 7]);
    for (const l of scopedLoads) {
      const dt = parseISODate(l.pickupDate);
      if (!dt) continue;
      const idx = (dt.getUTCDay() - weekStartDay + 7) % 7;
      dowCounts[idx]++;
    }
    const maxDow = Math.max(1, ...dowCounts);
    const bestDowIdx = dowCounts.reduce((bi, v, i, arr) => (v > arr[bi] ? i : bi), 0);
    const hasDow = dowCounts.some(v => v > 0);

    grid.innerHTML = `
      <!-- Haul Efficiency -->
      <div class="card card-pad" style="display:flex; flex-direction:column; gap:0.85rem;">
        <div class="stat-card-head" style="margin-bottom:0;">
          <h4 class="stat-card-title"><span class="c-accent">${ico('activity')}</span> Haul Efficiency</h4>
          <span class="kpi-label">${selectedStatsYear === 'all' ? 'All Time' : selectedStatsYear}</span>
        </div>
        <div class="kv-row tnum" style="padding-bottom:0.65rem; border-bottom:1px solid var(--border-subtle);">
          <span class="c-muted">Avg Length of Haul</span>
          <div style="text-align:right;">
            <strong class="c-accent">${fmtNum(avgHaul)} mi</strong>
            <span class="km-sub">${fmtKm(avgHaul)}</span>
          </div>
        </div>
        <div style="display:flex; flex-direction:column; gap:0.4rem; padding-bottom:0.65rem; border-bottom:1px solid var(--border-subtle);" class="tnum">
          <div class="kv-row">
            <span class="c-muted">Empty (Deadhead) %</span>
            <div style="text-align:right;">
              <strong class="${dhPct > 15 ? 'c-warn' : 'c-pay'}">${dhPct.toFixed(1)}%</strong>
              <div style="font-size:0.68rem;" class="c-muted">${fmtNum(totalDh)} mi <span class="km-inline">(${fmtKm(totalDh)})</span></div>
            </div>
          </div>
          <div class="mini-bar-track">
            <div style="width:${(100 - dhPct).toFixed(1)}%; background:var(--accent-strong);"></div>
            <div style="width:${dhPct.toFixed(1)}%; background:var(--warn-strong);"></div>
          </div>
          <div style="display:flex; justify-content:space-between; font-size:0.65rem; color:var(--text-muted);">
            <span>Loaded ${(100 - dhPct).toFixed(1)}%</span>
            <span>Empty ${dhPct.toFixed(1)}%</span>
          </div>
        </div>
        <div class="kv-row tnum">
          <span class="c-muted">Extra Stops Earned</span>
          <div style="text-align:right;">
            <strong class="c-pay">${fmtMoneySmart(totalStopPay)}</strong>
            <div style="font-size:0.68rem;" class="c-muted">${plural(totalExtraStops, 'extra stop')}</div>
          </div>
        </div>
      </div>

      <!-- Top Corridors / Lanes (New Contribution!) -->
      <div class="card card-pad" style="display:flex; flex-direction:column; gap:0.75rem;">
        <div class="stat-card-head" style="margin-bottom:0;">
          <h4 class="stat-card-title"><span class="c-accent">${ico('route')}</span> Top Corridors</h4>
          <span class="kpi-label">State → State</span>
        </div>
        ${topCorridors.length ? topCorridors.map((c, i) => `
          <div style="display:flex; flex-direction:column; gap:0.3rem;" class="tnum">
            <div class="kv-row" style="font-size:0.75rem;">
              <span style="display:inline-flex; align-items:center; gap:0.4rem; font-weight:700;">
                <span class="c-muted" style="width:0.9rem;">${i + 1}</span>
                <span class="pill pill-neutral" style="padding:0.12rem 0.5rem;">${esc(c.lane)}</span>
              </span>
              <span class="c-muted">${plural(c.count, 'run')} · avg ${fmtNum(Math.round(c.miles / c.count))} mi</span>
            </div>
            <div class="mini-bar-track">
              <div style="width:${Math.max(10, Math.round((c.count / maxCorrCnt) * 100))}%; background:var(--bar-grad);"></div>
            </div>
          </div>
        `).join('') : `<div class="c-muted" style="font-size:0.78rem; text-align:center; padding:1.5rem 0;">Log trips with City, ST stops to uncover your top freight corridors.</div>`}
      </div>

      <!-- Top 5 States -->
      <div class="card card-pad" style="display:flex; flex-direction:column; gap:0.75rem;">
        <div class="stat-card-head" style="margin-bottom:0;">
          <h4 class="stat-card-title"><span class="c-pay">${ico('award')}</span> Top 5 States</h4>
          <span class="kpi-label c-pay">Most Visited</span>
        </div>
        ${top5.length ? top5.map(([st, cnt], i) => `
          <div style="display:flex; flex-direction:column; gap:0.3rem;" class="tnum">
            <div class="kv-row" style="font-size:0.75rem;">
              <span style="display:inline-flex; align-items:center; gap:0.4rem; font-weight:700;">
                <span class="c-muted" style="width:0.9rem;">${i + 1}</span>
                <span class="pill pill-accent" style="padding:0.12rem 0.48rem;">${st}</span>
              </span>
              <span class="c-muted">${plural(cnt, 'trip')}</span>
            </div>
            <div class="mini-bar-track">
              <div style="width:${Math.max(10, Math.round((cnt / maxStateCnt) * 100))}%; background:var(--bar-grad);"></div>
            </div>
          </div>
        `).join('') : `<div class="c-muted" style="font-size:0.78rem; text-align:center; padding:1.5rem 0;">Log trips with City, ST stops to rank your top states.</div>`}
      </div>

      <!-- Busiest Pickup Day -->
      <div class="card card-pad" style="display:flex; flex-direction:column; justify-content:space-between; gap:0.75rem;">
        <div class="stat-card-head" style="margin-bottom:0;">
          <h4 class="stat-card-title"><span class="c-warn">${ico('calendar')}</span> Busiest Day</h4>
          <span class="pill ${hasDow ? 'pill-pay' : 'pill-neutral'}">${hasDow ? dowNames[bestDowIdx] : '—'}</span>
        </div>
        <div class="dow-chart tnum">
          ${dowCounts.map((cnt, i) => {
            const hPct = hasDow ? Math.max(cnt > 0 ? 16 : 6, Math.round((cnt / maxDow) * 100)) : 8;
            const isBest = hasDow && i === bestDowIdx && cnt > 0;
            const bg = isBest ? 'linear-gradient(180deg, #34d399, #0ea5e9)' : (cnt > 0 ? 'var(--accent-soft)' : 'var(--bg-elevated)');
            const brd = cnt > 0 && !isBest ? 'border:1px solid var(--accent-border);' : '';
            return `
              <div class="dow-col" title="${dowNames[i]}: ${plural(cnt, 'pickup')}">
                <span style="font-size:0.65rem; font-weight:800;" class="${isBest ? 'c-pay' : 'c-muted'}">${cnt || ''}</span>
                <div class="dow-bar" style="height:${hPct}%; background:${bg}; ${brd}"></div>
                <span style="font-size:0.66rem; font-weight:800;" class="${isBest ? 'c-accent' : 'c-muted'}">${dowLabels[i]}</span>
              </div>`;
          }).join('')}
        </div>
        <div class="c-muted" style="font-size:0.68rem; text-align:center;">Pickup volume by day of week</div>
      </div>
    `;
  }

  // ====== CUSTOM 100% OFFLINE HIGH-DPI INTERACTIVE CANVAS CHARTS ======
  function getThemeChartPalette() {
    const cs = getComputedStyle(document.documentElement);
    return {
      text: cs.getPropertyValue('--text-muted').trim() || '#8b9bb4',
      grid: cs.getPropertyValue('--border-subtle').trim() || 'rgba(148,163,184,0.14)',
      accent: cs.getPropertyValue('--accent').trim() || '#38bdf8',
      accentStrong: cs.getPropertyValue('--accent-strong').trim() || '#0ea5e9',
      pay: cs.getPropertyValue('--pay-strong').trim() || '#10b981',
      warn: cs.getPropertyValue('--warn-strong').trim() || '#f59e0b',
      surface: cs.getPropertyValue('--bg-surface').trim() || '#101622'
    };
  }

  function setupHiDPICanvas(canvas) {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(260, Math.round(rect.width));
    const h = Math.max(180, Math.round(rect.height));
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  function drawEarningsChart(canvas, tipEl, slice, hoverIdx = -1) {
    const { ctx, w, h } = setupHiDPICanvas(canvas);
    const pal = getThemeChartPalette();
    const pad = { top: 18, right: 16, bottom: 32, left: 54 };
    const cw = w - pad.left - pad.right;
    const ch = h - pad.top - pad.bottom;

    ctx.clearRect(0, 0, w, h);
    if (!slice.length) {
      ctx.fillStyle = pal.text;
      ctx.font = '600 12px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Log trips to view earnings trend', w / 2, h / 2);
      return;
    }

    const maxVal = Math.max(500, ...slice.map(x => Math.max(x.paid || 0, x.estPay || 0))) * 1.12;
    const xAt = (i) => slice.length === 1 ? pad.left + cw / 2 : pad.left + (i / (slice.length - 1)) * cw;
    const yAt = (v) => pad.top + ch - (v / maxVal) * ch;

    // Gridlines & Y labels
    ctx.font = '600 10px Inter, system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    const steps = 4;
    for (let s = 0; s <= steps; s++) {
      const val = (maxVal / steps) * s;
      const y = yAt(val);
      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(w - pad.right, y);
      ctx.stroke();
      ctx.fillStyle = pal.text;
      ctx.fillText('$' + Math.round(val).toLocaleString(), pad.left - 8, y);
    }

    // X labels
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    const maxLabels = Math.max(4, Math.floor(cw / 42));
    const stepX = Math.max(1, Math.ceil(slice.length / maxLabels));
    slice.forEach((wk, i) => {
      if (i % stepX === 0 || i === slice.length - 1) {
        ctx.fillStyle = pal.text;
        ctx.fillText('W' + wk.dispWeek, xAt(i), h - pad.bottom + 8);
      }
    });

    // Hover vertical guide
    if (hoverIdx >= 0 && hoverIdx < slice.length) {
      const hx = xAt(hoverIdx);
      ctx.strokeStyle = pal.accent;
      ctx.globalAlpha = 0.35;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(hx, pad.top);
      ctx.lineTo(hx, pad.top + ch);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // Estimated Earnings dashed line (amber)
    ctx.save();
    ctx.strokeStyle = pal.warn;
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    slice.forEach((wk, i) => {
      const x = xAt(i), y = yAt(wk.estPay || 0);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.restore();

    // Actual Paid line + subtle area fill (emerald, skips pending gaps)
    const paidSegs = [];
    let curSeg = [];
    slice.forEach((wk, i) => {
      if (wk.paid > 0) curSeg.push({ x: xAt(i), y: yAt(wk.paid), idx: i });
      else if (curSeg.length) { paidSegs.push(curSeg); curSeg = []; }
    });
    if (curSeg.length) paidSegs.push(curSeg);

    paidSegs.forEach(seg => {
      if (seg.length > 1) {
        const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + ch);
        grad.addColorStop(0, 'rgba(16, 185, 129, 0.24)');
        grad.addColorStop(1, 'rgba(16, 185, 129, 0.01)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(seg[0].x, pad.top + ch);
        seg.forEach(pt => ctx.lineTo(pt.x, pt.y));
        ctx.lineTo(seg[seg.length - 1].x, pad.top + ch);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = pal.pay;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        seg.forEach((pt, idx) => idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
        ctx.stroke();
      }
      seg.forEach(pt => {
        const r = pt.idx === hoverIdx ? 5.5 : (slice.length > 24 ? 2.2 : 3.5);
        ctx.fillStyle = pal.pay;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
        ctx.fill();
      });
    });

    if (hoverIdx >= 0 && hoverIdx < slice.length) {
      const wk = slice[hoverIdx];
      const hx = xAt(hoverIdx);
      ctx.fillStyle = pal.warn;
      ctx.beginPath();
      ctx.arc(hx, yAt(wk.estPay || 0), 4.5, 0, Math.PI * 2);
      ctx.fill();

      tipEl.innerHTML = `
        <div style="font-weight:800;">Week ${wk.dispWeek} <span class="c-muted" style="font-weight:600;">(${esc(getWeekRangeLabel(wk.startDate))})</span></div>
        <div class="c-pay tnum">Paid: <strong>${wk.paid > 0 ? fmtMoneySmart(wk.paid) : 'Pending'}</strong></div>
        <div class="c-warn tnum">Est: <strong>${fmtMoney(wk.estPay, 2)}</strong></div>
      `;
      tipEl.classList.remove('hidden');
      const tw = tipEl.offsetWidth || 150;
      const left = Math.min(w - tw - 8, Math.max(8, hx - tw / 2));
      tipEl.style.left = `${left}px`;
      tipEl.style.top = '8px';
    } else {
      tipEl.classList.add('hidden');
    }
  }

  function drawMilesChart(canvas, tipEl, slice, rangeAvg, hoverIdx = -1) {
    const { ctx, w, h } = setupHiDPICanvas(canvas);
    const pal = getThemeChartPalette();
    const pad = { top: 18, right: 16, bottom: 32, left: 50 };
    const cw = w - pad.left - pad.right;
    const ch = h - pad.top - pad.bottom;

    ctx.clearRect(0, 0, w, h);
    if (!slice.length) {
      ctx.fillStyle = pal.text;
      ctx.font = '600 12px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Log trips to view miles trend', w / 2, h / 2);
      return;
    }

    const maxVal = Math.max(weeklyGoalMiles || 1000, ...slice.map(x => x.totalMiles || 0)) * 1.12;
    const slotW = cw / slice.length;
    const barW = Math.max(4, Math.min(28, slotW * 0.64));
    const xCenter = (i) => pad.left + slotW * (i + 0.5);
    const yAt = (v) => pad.top + ch - (v / maxVal) * ch;

    // Gridlines
    ctx.font = '600 10px Inter, system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    const steps = 4;
    for (let s = 0; s <= steps; s++) {
      const val = (maxVal / steps) * s;
      const y = yAt(val);
      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(w - pad.right, y);
      ctx.stroke();
      ctx.fillStyle = pal.text;
      ctx.fillText(Math.round(val).toLocaleString(), pad.left - 8, y);
    }

    // Bars
    const maxLabels = Math.max(4, Math.floor(cw / 42));
    const stepX = Math.max(1, Math.ceil(slice.length / maxLabels));
    slice.forEach((wk, i) => {
      const cx = xCenter(i);
      const bh = Math.max(0, (wk.totalMiles / maxVal) * ch);
      const bx = cx - barW / 2;
      const by = pad.top + ch - bh;
      const isHover = i === hoverIdx;
      const metGoal = wk.totalMiles >= weeklyGoalMiles && weeklyGoalMiles > 0;

      ctx.fillStyle = isHover ? pal.accent : (metGoal ? pal.pay : pal.accentStrong);
      ctx.globalAlpha = isHover ? 1 : 0.78;
      const r = Math.min(5, barW / 2, bh / 2);
      if (bh > 1) {
        ctx.beginPath();
        ctx.moveTo(bx, by + bh);
        ctx.lineTo(bx, by + r);
        ctx.quadraticCurveTo(bx, by, bx + r, by);
        ctx.lineTo(bx + barW - r, by);
        ctx.quadraticCurveTo(bx + barW, by, bx + barW, by + r);
        ctx.lineTo(bx + barW, by + bh);
        ctx.closePath();
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (i % stepX === 0 || i === slice.length - 1) {
        ctx.fillStyle = pal.text;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText('W' + wk.dispWeek, cx, h - pad.bottom + 8);
      }
    });

    // Range Average dashed line (amber)
    if (rangeAvg > 0) {
      const ay = yAt(rangeAvg);
      ctx.save();
      ctx.strokeStyle = pal.warn;
      ctx.lineWidth = 1.8;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(pad.left, ay);
      ctx.lineTo(w - pad.right, ay);
      ctx.stroke();
      ctx.restore();
    }

    if (hoverIdx >= 0 && hoverIdx < slice.length) {
      const wk = slice[hoverIdx];
      const cx = xCenter(hoverIdx);
      tipEl.innerHTML = `
        <div style="font-weight:800;">Week ${wk.dispWeek}</div>
        <div class="c-accent tnum"><strong>${fmtNum(wk.totalMiles)} mi</strong> <span class="km-inline">(${fmtKm(wk.totalMiles)})</span></div>
        <div class="c-muted tnum">${plural(wk.loadCount, 'trip')} · ${fmtNum(wk.dhMiles)} empty</div>
      `;
      tipEl.classList.remove('hidden');
      const tw = tipEl.offsetWidth || 145;
      const left = Math.min(w - tw - 8, Math.max(8, cx - tw / 2));
      tipEl.style.left = `${left}px`;
      tipEl.style.top = '8px';
    } else {
      tipEl.classList.add('hidden');
    }
  }

  function bindChartHover(canvas, slice, onHover) {
    const getIdx = (clientX) => {
      if (!slice.length) return -1;
      const rect = canvas.getBoundingClientRect();
      const padL = 50, padR = 16;
      const rel = (clientX - rect.left - padL) / Math.max(1, rect.width - padL - padR);
      if (rel < -0.05 || rel > 1.05) return -1;
      return Math.max(0, Math.min(slice.length - 1, Math.round(rel * (slice.length - 1))));
    };
    canvas.onmousemove = (e) => onHover(getIdx(e.clientX));
    canvas.onmouseleave = () => onHover(-1);
    canvas.ontouchstart = (e) => {
      if (e.touches && e.touches[0]) onHover(getIdx(e.touches[0].clientX));
    };
    canvas.ontouchmove = (e) => {
      if (e.touches && e.touches[0]) onHover(getIdx(e.touches[0].clientX));
    };
  }

  function renderOfflineCharts(slice, rangeAvg) {
    lastChartPayload = { slice, rangeAvg };
    const payCanvas = document.getElementById('payChart');
    const payTip = document.getElementById('payChartTip');
    const milesCanvas = document.getElementById('milesChart');
    const milesTip = document.getElementById('milesChartTip');
    if (!payCanvas || !milesCanvas) return;

    drawEarningsChart(payCanvas, payTip, slice, -1);
    bindChartHover(payCanvas, slice, (idx) => drawEarningsChart(payCanvas, payTip, slice, idx));

    drawMilesChart(milesCanvas, milesTip, slice, rangeAvg, -1);
    bindChartHover(milesCanvas, slice, (idx) => drawMilesChart(milesCanvas, milesTip, slice, rangeAvg, idx));
  }

  function renderStats() {
    const { years, scopedLoads, scopedSummaries } = getStatsScope();

    // Year Selector Bar
    const yearBar = document.getElementById('statsYearBar');
    if (yearBar) {
      const opts = [...years, 'all'];
      yearBar.innerHTML = opts.map(y => `
        <button type="button" data-stats-year="${y}" class="seg-btn ${selectedStatsYear === y ? 'active' : ''}">
          ${y === 'all' ? 'All Time' : y}
        </button>
      `).join('');
      yearBar.querySelectorAll('[data-stats-year]').forEach(b => {
        b.addEventListener('click', () => {
          selectedStatsYear = b.dataset.statsYear;
          selectedStatsMonth = 'all';
          renderStats();
        });
      });
    }

    const scopeMiles = scopedLoads.reduce((s, l) => s + (Number(l.loadedMiles) || 0) + (Number(l.dhMiles) || 0), 0);
    const activeWeeks = scopedSummaries.filter(w => w.totalMiles > 0);
    const avgMiles = activeWeeks.length ? Math.round(scopeMiles / activeWeeks.length) : 0;
    const totalPaid = scopedSummaries.reduce((s, w) => s + (Number(w.paid) || 0), 0);
    const paidWeeksCount = scopedSummaries.filter(w => w.paid > 0).length;
    const scopeLabel = selectedStatsYear === 'all' ? 'All-Time Miles' : `${selectedStatsYear} YTD Miles`;

    document.getElementById('statsKpiGrid').innerHTML = `
      <div class="card card-pad tnum">
        <div class="kv-row" style="margin-bottom:0.35rem;">
          <span class="kpi-label c-accent">${esc(scopeLabel)}</span>
          <span class="c-accent">${ico('calendar')}</span>
        </div>
        <div class="kpi-val c-accent">${fmtNum(scopeMiles)} mi</div>
        <div class="kpi-meta"><span class="km-inline">${fmtKm(scopeMiles)}</span> · ${plural(scopedLoads.length, 'trip')}</div>
      </div>

      <div class="card card-pad tnum">
        <div class="kv-row" style="margin-bottom:0.35rem;">
          <span class="kpi-label">Total Paid (Settled)</span>
          <span class="c-pay">${ico('dollar')}</span>
        </div>
        <div class="kpi-val c-pay">${fmtMoneySmart(totalPaid)}</div>
        <div class="kpi-meta c-pay" style="opacity:0.85;">${plural(paidWeeksCount, 'paid week')} settled</div>
      </div>

      <div class="card card-pad tnum">
        <div class="kv-row" style="margin-bottom:0.35rem;">
          <span class="kpi-label">Avg / Active Week</span>
          <span class="c-warn">${ico('gauge')}</span>
        </div>
        <div class="kpi-val c-warn">${fmtNum(avgMiles)} mi</div>
        <div class="kpi-meta"><span class="km-inline">${fmtKm(avgMiles)}</span> · ${plural(activeWeeks.length, 'active week')}</div>
      </div>
    `;

    renderMonthBreakdown(scopedLoads);
    renderStatesMap(scopedLoads);
    renderDriverInsights(scopedLoads);

    // Records & Milestones
    const biggestWeek = scopedSummaries.reduce((best, w) => (w.totalMiles > (best ? best.totalMiles : 0) ? w : best), null);
    const longestTrip = scopedLoads.reduce((best, l) => {
      const m = (Number(l.loadedMiles) || 0) + (Number(l.dhMiles) || 0);
      const bm = best ? (Number(best.loadedMiles) || 0) + (Number(best.dhMiles) || 0) : 0;
      return m > bm ? l : best;
    }, null);
    const longestMi = longestTrip ? (Number(longestTrip.loadedMiles) || 0) + (Number(longestTrip.dhMiles) || 0) : 0;
    const longestRoute = longestTrip ? `${longestTrip.origin || 'Origin'} → ${longestTrip.destination || 'Dest'}` : '—';
    const wheelHours = calcDriveHours(scopeMiles);

    const paidWeeksOnly = scopedSummaries.filter(w => w.paid > 0);
    const bestPaidWeek = paidWeeksOnly.length ? paidWeeksOnly.reduce((b, w) => (w.paid > b.paid ? w : b), paidWeeksOnly[0]) : null;
    const totalEst = scopedLoads.reduce((acc, l) => acc + getTripEstPay(l, driverRate), 0);
    const avgCpmEarned = scopeMiles > 0 ? (totalEst / scopeMiles) : 0;

    document.getElementById('milestonesGrid').innerHTML = [
      { label: 'Biggest Week', val: biggestWeek && biggestWeek.totalMiles > 0 ? `${fmtNum(biggestWeek.totalMiles)} mi` : '—', km: biggestWeek && biggestWeek.totalMiles > 0 ? fmtKm(biggestWeek.totalMiles) : '', sub: biggestWeek ? `Week ${biggestWeek.dispWeek}` : 'No data', cls: 'c-warn' },
      { label: 'Best Paycheck', val: bestPaidWeek ? fmtMoneySmart(bestPaidWeek.paid) : '—', km: bestPaidWeek ? `Week ${bestPaidWeek.dispWeek}` : 'No paid wks', sub: 'Top settled week', cls: 'c-pay' },
      { label: 'Avg $/mi Earned', val: `$${avgCpmEarned.toFixed(2)}/mi`, km: 'Incl. stops & det.', sub: 'All trips in scope', cls: 'c-accent' },
      { label: 'Longest Trip', val: `${fmtNum(longestMi)} mi`, km: fmtKm(longestMi), sub: longestRoute, cls: 'c-accent' },
      { label: 'Wheel Time', val: `${fmtNum(wheelHours)} hrs`, km: plural(scopedLoads.length, 'trip'), sub: `at ~${AVG_MPH} mph avg`, cls: 'c-primary' }
    ].map(m => `
      <div class="sub-panel milestone-card tnum" style="display:flex; flex-direction:column; gap:0.2rem;">
        <span class="kpi-label">${m.label}</span>
        <strong class="${m.cls}" style="font-size:1.05rem;">${m.val}</strong>
        <span class="km-sub" style="margin-top:0;">${m.km}</span>
        <span class="truncate c-muted" style="font-size:0.68rem;" title="${esc(m.sub)}">${esc(m.sub)}</span>
      </div>
    `).join('');

    // Fun Distance Milestones (always all-time career mileage!)
    const allTimeMiles = loads.reduce((s, l) => s + (Number(l.loadedMiles) || 0) + (Number(l.dhMiles) || 0), 0);
    const EARTH_MI = 24901;
    const earthLaps = allTimeMiles / EARTH_MI;
    const fullLaps = Math.floor(earthLaps);
    const lapFrac = earthLaps - fullLaps;
    const r = 38;
    const circ = 2 * Math.PI * r;
    const dashOffset = circ * (1 - lapFrac);

    const MOON_MI = 238855;
    const moonPct = Math.min(100, (allTimeMiles / MOON_MI) * 100);
    const moonLeft = Math.max(0, MOON_MI - allTimeMiles);

    const milestones = [
      { title: 'Coast-to-Coast (NY ↔ LA)', val: `${(allTimeMiles / 2789).toFixed(1)}×`, sub: '2,789 mi / 4,488 km per crossing', icon: 'compass', cls: 'c-pay' },
      { title: 'Piatra Neamț ↔ Rome', val: `${(allTimeMiles / 2290).toFixed(1)}×`, sub: '1,145 mi one-way · 2,290 mi RT', icon: 'plane', cls: 'c-accent' },
      { title: 'Route 66 Crossings', val: `${(allTimeMiles / 2448).toFixed(1)}×`, sub: '2,448 mi / 3,940 km Mother Road', icon: 'signpost', cls: 'c-warn' },
      { title: 'New York ↔ London', val: `${(allTimeMiles / 3459).toFixed(1)}×`, sub: '3,459 mi / 5,567 km transatlantic', icon: 'globe', cls: 'c-accent' }
    ];

    document.getElementById('funStatsGrid').innerHTML = `
      <div class="card card-pad milestone-card tnum" style="display:flex; align-items:center; gap:1rem;">
        <div style="position:relative; width:5.6rem; height:5.6rem; flex-shrink:0;">
          <svg viewBox="0 0 96 96" style="width:100%; height:100%; transform:rotate(-90deg);">
            <circle cx="48" cy="48" r="${r}" fill="none" stroke="var(--bg-elevated)" stroke-width="7"/>
            <circle cx="48" cy="48" r="${r}" fill="none" stroke="var(--accent)" stroke-width="7" stroke-linecap="round"
              stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${dashOffset.toFixed(1)}"/>
          </svg>
          <div style="position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center;">
            <strong style="font-size:1rem;">${earthLaps.toFixed(1)}×</strong>
            <span class="kpi-label" style="font-size:0.55rem;">Laps</span>
          </div>
        </div>
        <div style="min-width:0;">
          <div class="kpi-label c-accent">Around the Earth (All-Time)</div>
          <div style="font-size:0.92rem; font-weight:800; margin-top:0.2rem;">${plural(fullLaps, 'full lap')} + ${Math.round(lapFrac * 100)}%</div>
          <div class="kpi-meta">24,901 mi · 40,075 km circumference</div>
        </div>
      </div>

      <div class="card card-pad milestone-card tnum" style="display:flex; flex-direction:column; justify-content:space-between; gap:0.65rem;">
        <div class="kv-row">
          <div>
            <div class="kpi-label c-accent">Road to the Moon (All-Time)</div>
            <div style="font-size:1.35rem; font-weight:800; margin-top:0.15rem;">${moonPct.toFixed(1)}% <span class="c-muted" style="font-size:0.75rem; font-weight:600;">there</span></div>
          </div>
          <span class="pill pill-accent" style="padding:0.45rem;">${ico('moon')}</span>
        </div>
        <div class="goal-track">
          <div class="goal-fill" style="width:${moonPct.toFixed(1)}%;"></div>
        </div>
        <div class="kv-row" style="font-size:0.7rem;">
          <span class="c-muted">${fmtNum(moonLeft)} mi left</span>
          <span class="km-inline">${fmtKm(moonLeft)} left</span>
        </div>
      </div>

      ${milestones.map(m => `
        <div class="card card-pad milestone-card tnum" style="display:flex; align-items:center; justify-content:space-between; gap:0.75rem;">
          <div>
            <div class="kpi-label ${m.cls}">${esc(m.title)}</div>
            <div style="font-size:1.45rem; font-weight:800; margin-top:0.15rem;">${m.val}</div>
            <div class="kpi-meta">${esc(m.sub)}</div>
          </div>
          <span class="pill pill-neutral ${m.cls}" style="padding:0.55rem; font-size:1.1rem;">${ico(m.icon)}</span>
        </div>
      `).join('')}
    `;

    // Charts
    const slice = chartRange === 'all' ? scopedSummaries : scopedSummaries.slice(-Number(chartRange));
    const activeSlice = slice.filter(w => w.totalMiles > 0);
    const rangeAvg = activeSlice.length ? Math.round(activeSlice.reduce((s, w) => s + w.totalMiles, 0) / activeSlice.length) : 0;
    const paidSlice = slice.filter(w => w.paid > 0);
    const avgPay = paidSlice.length ? Math.round(paidSlice.reduce((s, w) => s + w.paid, 0) / paidSlice.length) : 0;

    document.getElementById('chartMilesBadge').textContent = `Avg: ${fmtNum(rangeAvg)} mi`;
    document.getElementById('chartPayBadge').textContent = `Avg Paid: ${fmtMoneySmart(avgPay)}/wk`;
    requestAnimationFrame(() => renderOfflineCharts(slice, rangeAvg));
  }

  // ====== CITY AUTOCOMPLETE (OFFLINE LIST + OPTIONAL LIVE NOMINATIM) ======
  const US_STATES_MAP = {
    'alabama':'AL','alaska':'AK','arizona':'AZ','arkansas':'AR','california':'CA','colorado':'CO',
    'connecticut':'CT','delaware':'DE','florida':'FL','georgia':'GA','hawaii':'HI','idaho':'ID',
    'illinois':'IL','indiana':'IN','iowa':'IA','kansas':'KS','kentucky':'KY','louisiana':'LA',
    'maine':'ME','maryland':'MD','massachusetts':'MA','michigan':'MI','minnesota':'MN','mississippi':'MS',
    'missouri':'MO','montana':'MT','nebraska':'NE','nevada':'NV','new hampshire':'NH','new jersey':'NJ',
    'new mexico':'NM','new york':'NY','north carolina':'NC','north dakota':'ND','ohio':'OH','oklahoma':'OK',
    'oregon':'OR','pennsylvania':'PA','rhode island':'RI','south carolina':'SC','south dakota':'SD',
    'tennessee':'TN','texas':'TX','utah':'UT','vermont':'VT','virginia':'VA','washington':'WA',
    'west virginia':'WV','wisconsin':'WI','wyoming':'WY','district of columbia':'DC'
  };
  const US_CITIES = [
    'Chicago, IL','Rochelle, IL','Joliet, IL','Indianapolis, IN','Gary, IN','Detroit, MI','Milwaukee, WI','Green Bay, WI','Columbus, WI',
    'Minneapolis, MN','St. Paul, MN','Kansas City, MO','St. Louis, MO','Des Moines, IA','Omaha, NE','Fargo, ND','Sioux Falls, SD','Wichita, KS',
    'Columbus, OH','Cleveland, OH','Cincinnati, OH','Toledo, OH','Louisville, KY','Lexington, KY','Nashville, TN','Memphis, TN','Knoxville, TN',
    'Atlanta, GA','Savannah, GA','Birmingham, AL','Mobile, AL','Jackson, MS','New Orleans, LA','Baton Rouge, LA','Shreveport, LA','Little Rock, AR',
    'Oklahoma City, OK','Tulsa, OK','Dallas, TX','Fort Worth, TX','Houston, TX','San Antonio, TX','Austin, TX','El Paso, TX','Laredo, TX',
    'Jacksonville, FL','Miami, FL','Orlando, FL','Tampa, FL','Charlotte, NC','Raleigh, NC','Greensboro, NC','Charleston, SC','Columbia, SC','Greenville, SC',
    'Richmond, VA','Norfolk, VA','Roanoke, VA','Baltimore, MD','Washington, DC','Philadelphia, PA','Pittsburgh, PA','Harrisburg, PA','Allentown, PA','Sharon, PA',
    'Newark, NJ','Jersey City, NJ','New York, NY','Buffalo, NY','Albany, NY','Syracuse, NY','Rochester, NY','Boston, MA','Hartford, CT','Providence, RI','Portland, ME',
    'Denver, CO','Aurora, CO','Colorado Springs, CO','Cheyenne, WY','Salt Lake City, UT','Boise, ID','Phoenix, AZ','Albuquerque, NM','Clovis, NM','Las Vegas, NV','Reno, NV',
    'Los Angeles, CA','Buena Park, CA','San Diego, CA','Ontario, CA','Fresno, CA','Sacramento, CA','San Jose, CA','Oakland, CA',
    'Portland, OR','Seattle, WA','Tacoma, WA','Spokane, WA','Billings, MT'
  ];

  // Also learn cities from the driver's own logged history for instant offline autocomplete!
  function getKnownCities() {
    const set = new Set(US_CITIES);
    loads.forEach(l => {
      [l.origin, l.destination, ...(l.pickups || []), ...(l.deliveries || [])].forEach(c => {
        if (c && c.trim().length > 2) set.add(c.trim());
      });
    });
    return Array.from(set);
  }

  function formatNominatimCity(item) {
    const addr = item.address || {};
    const city = addr.city || addr.town || addr.village || addr.hamlet || item.name || '';
    const st = US_STATES_MAP[(addr.state || '').toLowerCase()] || (addr.state ? addr.state.slice(0, 2).toUpperCase() : '');
    return (city && st) ? `${city}, ${st}` : '';
  }

  function renderDropdown(dropEl, items, onPick) {
    if (!items.length) { dropEl.classList.add('hidden'); dropEl.innerHTML = ''; return; }
    dropEl.innerHTML = items.map(item => `
      <div class="ac-item" data-ac-val="${esc(item.label)}">
        <span>${esc(item.label)}</span>
        <span style="font-size:0.65rem;" class="${item.live ? 'c-accent' : 'c-muted'}">${item.live ? 'Live' : 'Offline'}</span>
      </div>
    `).join('');
    dropEl.classList.remove('hidden');
    dropEl.querySelectorAll('[data-ac-val]').forEach(row => {
      row.addEventListener('mousedown', (e) => {
        e.preventDefault();
        onPick(row.dataset.acVal);
        dropEl.classList.add('hidden');
      });
    });
  }

  function attachAutocomplete(inputEl, dropEl, key, onPick) {
    inputEl.addEventListener('input', () => {
      const q = inputEl.value.trim();
      if (q.length < 2) { dropEl.classList.add('hidden'); return; }
      const ql = q.toLowerCase();
      const localMatches = getKnownCities()
        .filter(c => c.toLowerCase().includes(ql))
        .slice(0, 6)
        .map(c => ({ label: c, live: false }));
      renderDropdown(dropEl, localMatches, onPick);
      clearTimeout(acTimers[key]);
      if (!navigator.onLine) return;
      acTimers[key] = setTimeout(async () => {
        try {
          const url = 'https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=5&countrycodes=us&q=' + encodeURIComponent(q);
          const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
          if (!res.ok) return;
          const data = await res.json();
          const seen = new Set(localMatches.map(m => m.label.toLowerCase()));
          const merged = [...localMatches];
          for (const row of (data || [])) {
            const label = formatNominatimCity(row);
            if (label && !seen.has(label.toLowerCase())) { seen.add(label.toLowerCase()); merged.push({ label, live: true }); }
          }
          if (document.activeElement === inputEl) renderDropdown(dropEl, merged.slice(0, 7), onPick);
        } catch (_) {}
      }, 360);
    });
    inputEl.addEventListener('blur', () => setTimeout(() => dropEl.classList.add('hidden'), 150));
  }

  // ====== TRIP FORM, LIVE PREVIEW & SMART NON-DESTRUCTIVE ROUTING ======
  // FIXED: Count ONLY non-empty stops so Live Preview matches Save 100%!
  function getExtraStopsCount() {
    const cleanP = formPickups.filter(x => x.trim().length > 0);
    const cleanD = formDeliveries.filter(x => x.trim().length > 0);
    return Math.max(0, cleanP.length - 1) + Math.max(0, cleanD.length - 1);
  }
  function getOrderedStops() {
    return [...formPickups, ...formDeliveries].map(x => x.trim()).filter(Boolean);
  }

  function setDistStatus(msg, state = 'idle') {
    const dot = document.getElementById('distStatusDot');
    const txt = document.getElementById('distStatusText');
    const loader = document.getElementById('distRoadLoader');
    if (txt) txt.textContent = msg;
    if (dot) dot.className = `toast-dot ${state === 'ok' ? 'success' : state === 'warn' ? 'error' : 'info'}`;
    if (loader) loader.classList.toggle('hidden', state !== 'loading');
  }

  function updateGoogleMapsLink() {
    const btn = document.getElementById('gmapsVerifyBtn');
    if (!btn) return;
    const stops = getOrderedStops();
    btn.href = stops.length >= 2
      ? 'https://www.google.com/maps/dir/' + stops.map(encodeURIComponent).join('/')
      : (stops.length === 1 ? 'https://www.google.com/maps/search/' + encodeURIComponent(stops[0]) : 'https://www.google.com/maps');
  }

  async function geocodeStop(query) {
    const key = query.trim().toLowerCase();
    if (geocodeCache.has(key)) return geocodeCache.get(key);
    const url = 'https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=us,ca&q=' + encodeURIComponent(query);
    const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
    if (!res.ok) throw new Error('Geocoding failed');
    const data = await res.json();
    if (!data || !data.length) throw new Error('City not found: ' + query);
    const coords = { lat: Number(data[0].lat), lon: Number(data[0].lon) };
    geocodeCache.set(key, coords);
    return coords;
  }

  async function fetchDrivingMiles(stopList) {
    const coords = [];
    for (const st of stopList) coords.push(await geocodeStop(st));
    const coordStr = coords.map(c => `${c.lon},${c.lat}`).join(';');
    const res = await fetch(`https://router.project-osrm.org/route/v1/driving/${coordStr}?overview=false`);
    if (!res.ok) throw new Error('Routing API error');
    const data = await res.json();
    if (!data.routes || !data.routes.length) throw new Error('No route found');
    return Math.round(data.routes[0].distance / 1609.344);
  }

  async function calculateRouteMiles(manualClick = false) {
    const stops = getOrderedStops();
    if (stops.length < 2) {
      if (manualClick) setDistStatus('Enter at least 1 pickup and 1 delivery city/state first.', 'warn');
      return;
    }
    if (!manualClick && manualLoadedMiles) return; // Never overwrite driver's manual miles!
    setDistStatus(`Calculating ${stops.length}-stop driving estimate...`, 'loading');
    try {
      const miles = await fetchDrivingMiles(stops);
      const loadedEl = document.getElementById('fLoadedMiles');
      if (!manualClick && (manualLoadedMiles || document.activeElement === loadedEl)) return;
      loadedEl.value = miles;
      updateLivePreview();
      setDistStatus(`Estimated: ${fmtNum(miles)} mi via OSRM (car route — verify truck miles in Google Maps).`, 'ok');
      if (manualClick) showToast(`Estimated ${fmtNum(miles)} mi`);
    } catch (_) {
      setDistStatus('Routing unavailable offline/blocked — enter miles manually or verify in Google Maps.', 'warn');
      if (manualClick) showToast('Could not reach OSRM; enter miles manually', 'info');
    }
  }

  function updateAutoDeadhead() {
    const box = document.getElementById('autoDhBox');
    const lbl = document.getElementById('autoDhLabel');
    const badge = document.getElementById('autoDhMilesBadge');
    const link = document.getElementById('autoDhMapsLink');
    const firstPickup = (formPickups[0] || '').trim();

    clearTimeout(autoDhTimer);
    if (!autoPrevDelivery || !firstPickup || normCity(autoPrevDelivery) === normCity(firstPickup)) {
      autoDhFrom = '';
      autoDhTo = '';
      box.classList.add('hidden');
      if (!manualDhMiles && autoPrevDelivery && firstPickup && normCity(autoPrevDelivery) === normCity(firstPickup)) {
        document.getElementById('fDhMiles').value = 0;
        updateLivePreview();
      }
      return;
    }

    autoDhFrom = autoPrevDelivery;
    autoDhTo = firstPickup;
    lbl.textContent = `${autoDhFrom} → ${autoDhTo}`;
    link.href = 'https://www.google.com/maps/dir/' + encodeURIComponent(autoDhFrom) + '/' + encodeURIComponent(autoDhTo);
    const curDh = Number(document.getElementById('fDhMiles').value) || 0;
    badge.textContent = curDh > 0 ? `${fmtNum(curDh)} mi` : (manualDhMiles ? '0 mi' : 'Estimating...');
    box.classList.remove('hidden');

    if (manualDhMiles || !navigator.onLine) {
      if (curDh === 0) badge.textContent = 'Enter empty mi';
      return;
    }
    autoDhTimer = setTimeout(async () => {
      try {
        const miles = await fetchDrivingMiles([autoDhFrom, autoDhTo]);
        if (!manualDhMiles) {
          document.getElementById('fDhMiles').value = miles;
          badge.textContent = `${fmtNum(miles)} mi (est)`;
          updateLivePreview();
        }
      } catch (_) {
        badge.textContent = 'Enter empty mi';
      }
    }, 700);
  }

  function scheduleAutoDistance() {
    clearTimeout(autoDistTimer);
    if (manualLoadedMiles || !navigator.onLine) return;
    if (getOrderedStops().length < 2) return;
    autoDistTimer = setTimeout(() => calculateRouteMiles(false), 750);
  }

  function renderStopInputs() {
    const pCont = document.getElementById('pickupsContainer');
    const dCont = document.getElementById('deliveriesContainer');

    pCont.innerHTML = formPickups.map((val, idx) => `
      <div style="display:flex; align-items:center; gap:0.45rem;">
        <span class="pill pill-accent" style="width:2.3rem; justify-content:center; padding:0.35rem 0;">P${idx + 1}</span>
        <div class="ac-wrap">
          <input type="text" autocomplete="off" data-pickup-idx="${idx}" value="${esc(val)}" placeholder="${idx === 0 ? 'e.g. Chicago, IL' : 'Extra pickup city, ST'}" class="input-field input-sm">
          <div data-pickup-drop="${idx}" class="ac-dropdown hidden"></div>
        </div>
        ${idx > 0 ? `<button type="button" data-remove-pickup="${idx}" class="btn btn-soft-danger btn-icon" style="width:1.95rem; height:1.95rem;" aria-label="Remove pickup">${ico('x')}</button>` : ''}
      </div>
    `).join('');

    dCont.innerHTML = formDeliveries.map((val, idx) => `
      <div style="display:flex; align-items:center; gap:0.45rem;">
        <span class="pill pill-pay" style="width:2.3rem; justify-content:center; padding:0.35rem 0;">D${idx + 1}</span>
        <div class="ac-wrap">
          <input type="text" autocomplete="off" data-delivery-idx="${idx}" value="${esc(val)}" placeholder="${idx === 0 ? 'e.g. Dallas, TX' : 'Extra delivery city, ST'}" class="input-field input-sm">
          <div data-delivery-drop="${idx}" class="ac-dropdown hidden"></div>
        </div>
        ${idx > 0 ? `<button type="button" data-remove-delivery="${idx}" class="btn btn-soft-danger btn-icon" style="width:1.95rem; height:1.95rem;" aria-label="Remove delivery">${ico('x')}</button>` : ''}
      </div>
    `).join('');

    pCont.querySelectorAll('[data-pickup-idx]').forEach(inp => {
      const idx = Number(inp.dataset.pickupIdx);
      const drop = pCont.querySelector(`[data-pickup-drop="${idx}"]`);
      inp.addEventListener('input', (e) => {
        formPickups[idx] = e.target.value;
        updateLivePreview();
        updateGoogleMapsLink();
        if (idx === 0) updateAutoDeadhead();
        scheduleAutoDistance();
      });
      attachAutocomplete(inp, drop, `p_${idx}`, (picked) => {
        formPickups[idx] = picked;
        inp.value = picked;
        updateLivePreview();
        updateGoogleMapsLink();
        if (idx === 0) updateAutoDeadhead();
        if (!manualLoadedMiles) calculateRouteMiles(false);
      });
    });

    dCont.querySelectorAll('[data-delivery-idx]').forEach(inp => {
      const idx = Number(inp.dataset.deliveryIdx);
      const drop = dCont.querySelector(`[data-delivery-drop="${idx}"]`);
      inp.addEventListener('input', (e) => {
        formDeliveries[idx] = e.target.value;
        updateLivePreview();
        updateGoogleMapsLink();
        scheduleAutoDistance();
      });
      attachAutocomplete(inp, drop, `d_${idx}`, (picked) => {
        formDeliveries[idx] = picked;
        inp.value = picked;
        updateLivePreview();
        updateGoogleMapsLink();
        if (!manualLoadedMiles) calculateRouteMiles(false);
      });
    });

    pCont.querySelectorAll('[data-remove-pickup]').forEach(btn => {
      btn.addEventListener('click', () => {
        formPickups.splice(Number(btn.dataset.removePickup), 1);
        renderStopInputs();
        updateLivePreview();
        updateGoogleMapsLink();
      });
    });
    dCont.querySelectorAll('[data-remove-delivery]').forEach(btn => {
      btn.addEventListener('click', () => {
        formDeliveries.splice(Number(btn.dataset.removeDelivery), 1);
        renderStopInputs();
        updateLivePreview();
        updateGoogleMapsLink();
      });
    });
  }

  function updateLivePreview() {
    const lm = Math.max(0, Number(document.getElementById('fLoadedMiles').value) || 0);
    const dh = Math.max(0, Number(document.getElementById('fDhMiles').value) || 0);
    const rVal = parseFloat(document.getElementById('fRate').value);
    const effectiveRate = (!isNaN(rVal) && rVal >= 0) ? rVal : driverRate;
    const extraStops = getExtraStopsCount();
    const det = Math.max(0, Number(document.getElementById('fDetention').value) || 0);
    const exp = Math.max(0, Number(document.getElementById('fExpenses').value) || 0);

    const editId = document.getElementById('editLoadId').value;
    const existingTrip = editId ? loads.find(x => x.id === editId) : null;
    const stopRate = existingTrip ? getTripStopPayRate(existingTrip) : extraStopPayRate;

    const totalMi = lm + dh;
    const linehaul = Math.round(totalMi * effectiveRate * 100) / 100;
    const stopPay = Math.round(extraStops * stopRate * 100) / 100;
    const total = Math.round((linehaul + stopPay + det + exp) * 100) / 100;

    document.getElementById('previewMiles').textContent = `${fmtNum(totalMi)} mi`;
    document.getElementById('previewLinehaul').textContent = fmtMoney(linehaul, 2);
    document.getElementById('previewStopsLabel').textContent = `Extra Stops (${extraStops} × ${fmtMoneySmart(stopRate)})`;
    document.getElementById('previewStops').textContent = fmtMoney(stopPay, 2);
    document.getElementById('previewDetention').textContent = fmtMoney(det, 2);
    document.getElementById('previewExpenses').textContent = fmtMoney(exp, 2);
    document.getElementById('previewTotal').textContent = fmtMoney(total, 2);

    const badge = document.getElementById('previewStopBadge');
    badge.className = `pill ${extraStops > 0 ? 'pill-pay' : 'pill-neutral'}`;
    badge.textContent = extraStops > 0 ? `+${extraStops} Extra (+${fmtMoneySmart(stopPay)})` : 'Normal ($0 extra)';

    // FIXED: Formula ALWAYS includes Expenses when > 0 and matches exact total!
    const parts = [
      `Linehaul (${fmtNum(totalMi)} × $${effectiveRate.toFixed(2)})`,
      `Extra Stops (${extraStops} × ${fmtMoneySmart(stopRate)})`
    ];
    if (det > 0) parts.push(`Detention (${fmtMoneySmart(det)})`);
    if (exp > 0) parts.push(`Expenses (${fmtMoneySmart(exp)})`);
    document.getElementById('previewFormula').textContent = `${parts.join(' + ')} = ${fmtMoney(total, 2)}`;

    const stops = getOrderedStops();
    document.getElementById('previewRoute').textContent = stops.length ? stops.join(' → ') : '—';

    const fWeekVal = parseInt(document.getElementById('fWeek').value, 10);
    const dispW = isNaN(fWeekVal) ? dispWeek(activeViewWeek ?? getCurrentRawWeek()) : fWeekVal;
    const rawW = rawFromDisp(dispW);
    const existingWkPay = loads
      .filter(l => Number(l.week) === rawW && l.id !== editId)
      .reduce((s, l) => s + getTripEstPay(l, driverRate), 0);
    document.getElementById('previewWeekEst').textContent = `Week ${dispW} Est. Weekly Total: ${fmtMoney(existingWkPay + total, 2)}`;

    const dhBadge = document.getElementById('autoDhMilesBadge');
    if (dhBadge && autoDhFrom && autoDhTo && dh > 0) dhBadge.textContent = `${fmtNum(dh)} mi`;
    updateGoogleMapsLink();
  }

  function clearFormErrors() {
    const banner = document.getElementById('formErrorBanner');
    if (banner) { banner.textContent = ''; banner.classList.add('hidden'); }
    document.querySelectorAll('#loadForm .invalid').forEach(el => el.classList.remove('invalid'));
  }

  function showFormError(msg, focusEl) {
    const banner = document.getElementById('formErrorBanner');
    if (banner) { banner.textContent = msg; banner.classList.remove('hidden'); }
    if (focusEl) {
      focusEl.classList.add('invalid');
      focusEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => focusEl.focus({ preventScroll: true }), 220);
    }
  }

  function openNewTripForm(rawWeekNum = (activeViewWeek ?? getCurrentRawWeek())) {
    clearFormErrors();
    document.getElementById('editLoadId').value = '';
    document.getElementById('formTitle').textContent = `Add Trip · Week ${dispWeek(rawWeekNum)}`;
    document.getElementById('submitLoadBtn').innerHTML = `${ico('save')} Save Trip`;
    document.getElementById('fWeek').value = dispWeek(rawWeekNum);
    document.getElementById('fUnit').value = defaultUnit || '';
    document.getElementById('fRate').value = driverRate.toFixed(2);

    // Pre-fill today's real date if logging into current week, else the target week's start date
    const todayIso = getTodayISO();
    const defaultDate = rawWeekNum === getCurrentRawWeek() ? todayIso : getWeekStartISOForRawWeek(rawWeekNum);
    document.getElementById('fPickupDate').value = defaultDate;
    document.getElementById('fDeliveryDate').value = '';

    formPickups = [''];
    formDeliveries = [''];
    manualLoadedMiles = false;
    manualDhMiles = false;
    document.getElementById('fLoadedMiles').value = '0';
    document.getElementById('fDhMiles').value = '0';
    document.getElementById('fDetention').value = '0';
    document.getElementById('fExpenses').value = '0';
    document.getElementById('fNotes').value = '';

    autoPrevDelivery = getPreviousTripLastDelivery(rawWeekNum, defaultDate, '');
    autoDhFrom = '';
    autoDhTo = '';
    document.getElementById('autoDhBox').classList.add('hidden');
    renderStopInputs();
    updateHeaderLabels();
    setDistStatus(
      autoPrevDelivery
        ? `Previous delivery: ${autoPrevDelivery} — empty miles detect automatically if pickup differs.`
        : 'Type City, ST for offline autocomplete. Verify truck miles in Google Maps or tap Calc Est. Miles.',
      'idle'
    );
    switchTab('log');
    updateLivePreview();
  }

  function duplicateLoad(id) {
    const l = loads.find(x => x.id === id);
    if (!l) return;
    const targetRawWeek = getCurrentRawWeek();
    openNewTripForm(targetRawWeek);
    document.getElementById('formTitle').textContent = `Repeat Trip · Week ${dispWeek(targetRawWeek)}`;
    document.getElementById('fUnit').value = l.unit || defaultUnit || '';
    document.getElementById('fRate').value = Number(l.rate ?? driverRate).toFixed(2);
    formPickups = (Array.isArray(l.pickups) && l.pickups.length) ? [...l.pickups] : [l.origin || ''];
    formDeliveries = (Array.isArray(l.deliveries) && l.deliveries.length) ? [...l.deliveries] : [l.destination || ''];
    manualLoadedMiles = true; // Keep copied mileage intact
    manualDhMiles = false;
    document.getElementById('fLoadedMiles').value = l.loadedMiles || 0;
    document.getElementById('fDhMiles').value = 0;
    renderStopInputs();
    updateAutoDeadhead();
    updateLivePreview();
    showToast('Loaded repeat route — set dates & save', 'info');
  }

  function startEditLoad(id) {
    const l = loads.find(x => x.id === id);
    if (!l) return;
    clearFormErrors();
    document.getElementById('editLoadId').value = l.id;
    document.getElementById('formTitle').textContent = `Edit Trip · Week ${dispWeek(l.week)}`;
    document.getElementById('submitLoadBtn').innerHTML = `${ico('check')} Save Changes`;
    document.getElementById('fWeek').value = dispWeek(l.week);
    document.getElementById('fUnit').value = l.unit || '';
    document.getElementById('fRate').value = Number(l.rate ?? driverRate).toFixed(2);
    document.getElementById('fPickupDate').value = l.pickupDate || '';
    document.getElementById('fDeliveryDate').value = l.deliveryDate || '';

    formPickups = (Array.isArray(l.pickups) && l.pickups.length) ? [...l.pickups] : [l.origin || ''];
    formDeliveries = (Array.isArray(l.deliveries) && l.deliveries.length) ? [...l.deliveries] : [l.destination || ''];

    // Never silently overwrite saved miles while editing!
    manualLoadedMiles = true;
    manualDhMiles = true;

    autoPrevDelivery = l.dhFrom || getPreviousTripLastDelivery(Number(l.week), l.pickupDate, l.id);
    autoDhFrom = l.dhFrom || '';
    autoDhTo = l.dhTo || '';
    document.getElementById('fLoadedMiles').value = l.loadedMiles || 0;
    document.getElementById('fDhMiles').value = l.dhMiles || 0;
    document.getElementById('fDetention').value = l.detention || 0;
    document.getElementById('fExpenses').value = l.expenses || 0;
    document.getElementById('fNotes').value = l.notes || '';

    renderStopInputs();
    updateHeaderLabels();
    if (autoDhFrom && autoDhTo && normCity(autoDhFrom) !== normCity(autoDhTo)) {
      document.getElementById('autoDhLabel').textContent = `${autoDhFrom} → ${autoDhTo}`;
      document.getElementById('autoDhMilesBadge').textContent = `${fmtNum(l.dhMiles)} mi`;
      document.getElementById('autoDhMapsLink').href = 'https://www.google.com/maps/dir/' + encodeURIComponent(autoDhFrom) + '/' + encodeURIComponent(autoDhTo);
      document.getElementById('autoDhBox').classList.remove('hidden');
    } else {
      document.getElementById('autoDhBox').classList.add('hidden');
    }
    setDistStatus('Editing trip — saved miles are protected unless you tap Calc Est. Miles.', 'idle');
    switchTab('log');
    updateLivePreview();
  }

  function deleteLoad(id) {
    const l = loads.find(x => x.id === id);
    if (!l) return;
    askConfirm('Delete Trip?', `Remove "${l.origin || 'Trip'} → ${l.destination || ''}" from Week ${dispWeek(l.week)}?`, () => {
      loads = loads.filter(x => x.id !== id);
      saveState();
      renderCurrent();
      renderWeeks();
      if (currentTab === 'stats') renderStats();
      showToast('Trip deleted', 'info');
    });
  }

  // ====== BACKUP, IMPORT, ENHANCED CSV & PRINTABLE REPORT ======
  function downloadBlob(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function recordBackupTimestamp() {
    try { localStorage.setItem(STORAGE_LAST_BACKUP_KEY, new Date().toISOString()); } catch (_) {}
    updateLastBackupLabel();
  }

  function updateLastBackupLabel() {
    const el = document.getElementById('lastBackupLabel');
    if (!el) return;
    let ts = null;
    try { ts = localStorage.getItem(STORAGE_LAST_BACKUP_KEY); } catch (_) {}
    if (!ts) { el.textContent = 'Last backed up: Never'; el.className = 'pill pill-neutral'; return; }
    const d = new Date(ts);
    if (isNaN(d.getTime())) { el.textContent = 'Last backed up: Never'; return; }
    el.textContent = 'Last backed up: ' + d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
    el.className = 'pill pill-pay';
  }

  function getBackupJsonString() {
    return JSON.stringify({
      app: 'Truckers Journal',
      version: 8,
      loads,
      weeksMeta,
      driverRate,
      weekOffset,
      defaultUnit,
      companyName,
      weeklyGoalMiles,
      theme: appTheme,
      extraStopPayRate,
      fontStyle,
      textSize,
      showKm,
      weekStartDay,
      accentColor,
      compactCards,
      exportedAt: new Date().toISOString()
    }, null, 2);
  }

  function csvCell(v) {
    const s = String(v ?? '').replace(/"/g, '""');
    return /[",\r\n]/.test(s) ? `"${s}"` : s;
  }

  function exportCSV() {
    const headers = [
      'id','week','dispWeek','pickupDate','deliveryDate','unit',
      'origin','destination','pickups','deliveries',
      'dhFrom','dhTo','dhMiles','loadedMiles','totalMiles',
      'extraStops','stopPayRate','detention','expenses','rate','estPay','notes'
    ];
    const rows = loads.map(l => {
      const totMi = (Number(l.loadedMiles) || 0) + (Number(l.dhMiles) || 0);
      const map = {
        id: l.id,
        week: l.week,
        dispWeek: dispWeek(l.week),
        pickupDate: l.pickupDate || '',
        deliveryDate: l.deliveryDate || '',
        unit: l.unit || '',
        origin: l.origin || '',
        destination: l.destination || '',
        pickups: Array.isArray(l.pickups) ? l.pickups.join('; ') : (l.origin || ''),
        deliveries: Array.isArray(l.deliveries) ? l.deliveries.join('; ') : (l.destination || ''),
        dhFrom: l.dhFrom || '',
        dhTo: l.dhTo || '',
        dhMiles: Number(l.dhMiles) || 0,
        loadedMiles: Number(l.loadedMiles) || 0,
        totalMiles: totMi,
        extraStops: Number(l.extraStops) || 0,
        stopPayRate: getTripStopPayRate(l),
        detention: Number(l.detention) || 0,
        expenses: Number(l.expenses) || 0,
        rate: getTripRate(l, driverRate),
        estPay: getTripEstPay(l, driverRate).toFixed(2),
        notes: l.notes || ''
      };
      return headers.map(h => csvCell(map[h])).join(',');
    });
    downloadBlob([headers.join(','), ...rows].join('\n'), 'truckers-journal-backup.csv', 'text/csv;charset=utf-8;');
    recordBackupTimestamp();
    showToast('CSV backup downloaded (all stops & pay included)');
  }

  function exportJSON() {
    downloadBlob(getBackupJsonString(), 'truckers-journal-backup.json', 'application/json');
    recordBackupTimestamp();
    showToast('JSON backup downloaded');
  }

  async function shareBackupToDrive() {
    const content = getBackupJsonString();
    try {
      const file = new File([content], 'truckers-journal-backup.json', { type: 'application/json' });
      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: 'Truckers Journal Backup',
          text: 'Save this backup to Google Drive or another safe folder.'
        });
        recordBackupTimestamp();
        showToast('Backup shared successfully');
        return;
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
    downloadBlob(content, 'truckers-journal-backup.json', 'application/json');
    recordBackupTimestamp();
    showToast('Share sheet unavailable — downloaded JSON backup', 'info');
  }

  function printSettlementReport() {
    const area = document.getElementById('printReportArea');
    if (!area) return;
    const sums = getWeekSummaries();
    const totalMi = sums.reduce((s, w) => s + w.totalMiles, 0);
    const totalEst = sums.reduce((s, w) => s + w.estPay, 0);
    const totalPaid = sums.reduce((s, w) => s + w.paid, 0);
    const rows = sums.slice().reverse().map(w => `
      <tr>
        <td>Week ${w.dispWeek}</td>
        <td>${esc(getWeekRangeLabel(w.startDate))}</td>
        <td>${w.loadCount}</td>
        <td>${fmtNum(w.loadedMiles)}</td>
        <td>${fmtNum(w.dhMiles)}</td>
        <td><strong>${fmtNum(w.totalMiles)}</strong></td>
        <td>${fmtMoney(w.estPay, 2)}</td>
        <td><strong>${w.paid > 0 ? fmtMoneySmart(w.paid) : 'Pending'}</strong></td>
      </tr>
    `).join('');

    area.innerHTML = `
      <h1 style="margin:0; font-size:20px;">Truckers Journal — Settlement Summary</h1>
      <p style="margin:4px 0 12px; color:#475569; font-size:12px;">
        ${esc(companyName || 'Driver Log')} ${defaultUnit ? `· Unit ${esc(defaultUnit)}` : ''} · Generated ${getTodayISO()}
      </p>
      <div style="display:flex; gap:24px; margin-bottom:14px; font-size:13px;">
        <div><strong>Total Miles:</strong> ${fmtNum(totalMi)} mi (${fmtKm(totalMi)})</div>
        <div><strong>Total Trips:</strong> ${fmtNum(loads.length)}</div>
        <div><strong>Total Est. Pay:</strong> ${fmtMoney(totalEst, 2)}</div>
        <div><strong>Total Settled Paid:</strong> ${fmtMoneySmart(totalPaid)}</div>
      </div>
      <table>
        <thead>
          <tr><th>Week</th><th>Dates</th><th>Trips</th><th>Loaded</th><th>Empty</th><th>Total Mi</th><th>Est. Pay</th><th>Paid</th></tr>
        </thead>
        <tbody>${rows || '<tr><td colspan="8">No weeks recorded.</td></tr>'}</tbody>
      </table>
    `;
    window.print();
  }

  function handleImportFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        if (!parsed || !Array.isArray(parsed.loads)) throw new Error('Missing loads array');
        loads = parsed.loads;
        if (Array.isArray(parsed.weeksMeta)) weeksMeta = parsed.weeksMeta;
        if (typeof parsed.driverRate === 'number' && parsed.driverRate > 0) driverRate = parsed.driverRate;
        if (typeof parsed.weekOffset === 'number' && !isNaN(parsed.weekOffset)) weekOffset = Math.round(parsed.weekOffset);
        if (typeof parsed.defaultUnit === 'string') defaultUnit = parsed.defaultUnit.trim().toUpperCase();
        if (typeof parsed.companyName === 'string') companyName = parsed.companyName.trim();
        if (typeof parsed.weeklyGoalMiles === 'number' && parsed.weeklyGoalMiles >= 100) weeklyGoalMiles = Math.round(parsed.weeklyGoalMiles);
        if (['midnight', 'oled', 'daylight'].includes(parsed.theme)) { appTheme = parsed.theme; applyTheme(appTheme, false); }
        if (typeof parsed.extraStopPayRate === 'number' && parsed.extraStopPayRate >= 0) extraStopPayRate = parsed.extraStopPayRate;
        if (['modern', 'tech', 'classic'].includes(parsed.fontStyle)) fontStyle = parsed.fontStyle;
        if (['normal', 'large'].includes(parsed.textSize)) textSize = parsed.textSize;
        if (typeof parsed.showKm === 'boolean') showKm = parsed.showKm;
        if (typeof parsed.weekStartDay === 'number' && parsed.weekStartDay >= 0 && parsed.weekStartDay <= 6) weekStartDay = Math.round(parsed.weekStartDay);
        if (['cyan', 'amber', 'mono'].includes(parsed.accentColor)) accentColor = parsed.accentColor;
        if (typeof parsed.compactCards === 'boolean') compactCards = parsed.compactCards;

        // Jump Current view to live week (or most recent logged week if live week is empty)
        const liveW = getCurrentRawWeek();
        const sums = getWeekSummaries();
        const hasLive = sums.some(w => w.week === liveW && w.loadCount > 0);
        activeViewWeek = hasLive ? liveW : (sums.length ? sums[sums.length - 1].week : liveW);
        selectedStatsYear = null;
        selectedStatsMonth = 'all';

        applyAppearance(false);
        populateSettingsInputs();
        saveState();
        updateHeaderLabels();
        renderCurrent();
        renderWeeks();
        renderStats();
        showToast(`Restored ${plural(loads.length, 'trip')} across ${plural(sums.length, 'week')}`);
      } catch (_) {
        showToast('Invalid backup JSON file — choose a Truckers Journal backup', 'error');
      }
    };
    reader.onerror = () => showToast('Could not read file', 'error');
    reader.readAsText(file);
  }

  // ====== THEME & APPEARANCE ======
  function applyTheme(t, persist = true) {
    appTheme = ['midnight', 'oled', 'daylight'].includes(t) ? t : 'midnight';
    document.documentElement.setAttribute('data-theme', appTheme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', appTheme === 'oled' ? '#000000' : (appTheme === 'daylight' ? '#f2f5f9' : '#080c14'));
    document.querySelectorAll('.theme-opt-btn, [data-theme-opt]').forEach(b => {
      b.classList.toggle('active', b.dataset.themeOpt === appTheme);
    });
    if (persist) saveState();
    if (currentTab === 'stats') {
      renderStatesMap(getStatsScope().scopedLoads);
      if (lastChartPayload) renderOfflineCharts(lastChartPayload.slice, lastChartPayload.rangeAvg);
    }
  }

  function applyAppearance(persist = true) {
    document.documentElement.setAttribute('data-font', fontStyle);
    document.documentElement.setAttribute('data-text-size', textSize);
    document.documentElement.setAttribute('data-show-km', showKm ? 'true' : 'false');
    document.documentElement.setAttribute('data-accent', accentColor);
    document.documentElement.setAttribute('data-compact', compactCards ? 'true' : 'false');

    document.querySelectorAll('[data-accent-opt]').forEach(b => b.classList.toggle('active', b.dataset.accentOpt === accentColor));
    document.querySelectorAll('[data-font-opt]').forEach(b => b.classList.toggle('active', b.dataset.fontOpt === fontStyle));
    document.querySelectorAll('[data-size-opt]').forEach(b => b.classList.toggle('active', b.dataset.sizeOpt === textSize));

    const kmChk = document.getElementById('showKmToggle');
    if (kmChk) kmChk.checked = showKm;
    const cmpChk = document.getElementById('compactCardsToggle');
    if (cmpChk) cmpChk.checked = compactCards;

    if (persist) saveState();
    if (currentTab === 'stats' && lastChartPayload) {
      renderOfflineCharts(lastChartPayload.slice, lastChartPayload.rangeAvg);
    }
  }

  function populateSettingsInputs() {
    document.getElementById('setCompanyInput').value = companyName;
    document.getElementById('setUnitInput').value = defaultUnit;
    document.getElementById('setRateInput').value = driverRate.toFixed(2);
    document.getElementById('setExtraStopPayInput').value = String(extraStopPayRate);
    document.getElementById('setGoalInput').value = String(weeklyGoalMiles);
    document.getElementById('setWeekStartSelect').value = String(weekStartDay);
    applyTheme(appTheme, false);
    applyAppearance(false);
    updateLastBackupLabel();
  }

  function saveSettingsDefaults() {
    companyName = document.getElementById('setCompanyInput').value.trim();
    defaultUnit = document.getElementById('setUnitInput').value.trim().toUpperCase();
    const r = parseFloat(document.getElementById('setRateInput').value);
    const sp = parseFloat(document.getElementById('setExtraStopPayInput').value);
    const g = parseInt(document.getElementById('setGoalInput').value, 10);
    const ws = parseInt(document.getElementById('setWeekStartSelect').value, 10);

    if (!isNaN(r) && r > 0) driverRate = Math.round(r * 100) / 100;
    if (!isNaN(sp) && sp >= 0) extraStopPayRate = Math.round(sp * 100) / 100;
    if (!isNaN(g) && g >= 100) weeklyGoalMiles = Math.min(20000, g);
    if (!isNaN(ws) && ws >= 0 && ws <= 6) weekStartDay = ws;

    saveState();
    updateHeaderLabels();
    renderCurrent();
    if (currentTab === 'weeks') renderWeeks();
    if (currentTab === 'stats') renderStats();
    showToast('Driver defaults saved');
  }

  // ====== UPGRADED SHAREABLE WEEK CARD (1080x1350 PNG) ======
  function drawRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  let shareLogoCache = null;
  function getShareLogoImg() {
    if (shareLogoCache && shareLogoCache.complete && shareLogoCache.naturalWidth > 0) {
      return Promise.resolve(shareLogoCache);
    }
    const src = window.TJ_LOGO_DATA_URI || './icon-192.png';
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => { shareLogoCache = img; resolve(img); };
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function drawShareCardCanvas() {
    const canvas = document.getElementById('shareCardCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    const showPay = document.getElementById('shareCardShowPay').checked;
    const showComp = document.getElementById('shareCardShowCompany').checked;
    const isDaylight = appTheme === 'daylight';
    const isOled = appTheme === 'oled';

    const FONT = 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    const setFont = (weight, size) => {
      ctx.font = `${weight} ${size}px ${FONT}`;
    };

    const accents = {
      cyan: { primary: isDaylight ? '#0284c7' : '#38bdf8', soft: isDaylight ? 'rgba(2,132,199,0.12)' : 'rgba(56,189,248,0.15)', border: isDaylight ? 'rgba(2,132,199,0.35)' : 'rgba(56,189,248,0.42)', sec: isDaylight ? '#0369a1' : '#67e8f9', barA: '#0ea5e9', barB: '#10b981' },
      amber: { primary: isDaylight ? '#b45309' : '#fbbf24', soft: isDaylight ? 'rgba(217,119,6,0.12)' : 'rgba(245,158,11,0.16)', border: isDaylight ? 'rgba(217,119,6,0.38)' : 'rgba(251,191,36,0.42)', sec: isDaylight ? '#b45309' : '#fcd34d', barA: '#d97706', barB: '#fbbf24' },
      mono: { primary: isDaylight ? '#0f172a' : '#f1f5f9', soft: isDaylight ? 'rgba(15,23,42,0.08)' : 'rgba(226,232,240,0.12)', border: isDaylight ? 'rgba(15,23,42,0.28)' : 'rgba(226,232,240,0.36)', sec: isDaylight ? '#475569' : '#cbd5e1', barA: '#475569', barB: '#e2e8f0' }
    };
    const pal = accents[accentColor] || accents.cyan;
    const payCol = isDaylight ? '#047857' : '#34d399';
    const bgTop = isDaylight ? '#eef2f7' : (isOled ? '#000000' : '#070c16');
    const bgBot = isDaylight ? '#e2e8f0' : (isOled ? '#040609' : '#0a1524');
    const cardFill = isDaylight ? '#ffffff' : (isOled ? '#0a0d13' : '#101725');
    const tileFill = isDaylight ? '#f8fafc' : (isOled ? '#06080d' : '#0b111d');
    const lineCol = isDaylight ? 'rgba(15,23,42,0.12)' : 'rgba(148,163,184,0.18)';
    const ink = isDaylight ? '#0d1520' : '#f8fafc';
    const muted = isDaylight ? '#52637a' : '#8b9bb4';

    const w = getWeekSummaries().find(x => x.week === activeShareWeekNum) || {
      week: activeShareWeekNum, dispWeek: dispWeek(activeShareWeekNum),
      startDate: getWeekStartISOForRawWeek(activeShareWeekNum),
      totalMiles: 0, loadedMiles: 0, dhMiles: 0, loadCount: 0, estPay: 0, paid: 0, loads: []
    };

    const goalPct = weeklyGoalMiles > 0 ? Math.round((w.totalMiles / weeklyGoalMiles) * 100) : 0;
    const rangeStr = getWeekRangeLabel(w.startDate);
    const payVal = w.paid > 0 ? w.paid : w.estPay;
    const driveHrs = calcDriveHours(w.totalMiles);
    const estPerHr = w.totalMiles > 0 ? (payVal / (w.totalMiles / AVG_MPH)) : 0;
    const emptyPct = w.totalMiles > 0 ? Math.round((w.dhMiles / w.totalMiles) * 100) : 0;
    const weekStates = Object.keys(computeStateVisitCounts(w.loads)).sort().slice(0, 8);

    // Background
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, bgTop);
    bg.addColorStop(1, bgBot);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Card frame
    const cx = 56, cy = 56, cw = W - 112, ch = H - 112, cr = 44;
    drawRoundRect(ctx, cx, cy, cw, ch, cr);
    ctx.fillStyle = cardFill;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = lineCol;
    ctx.stroke();

    // Top accent bar
    ctx.save();
    drawRoundRect(ctx, cx, cy, cw, ch, cr);
    ctx.clip();
    ctx.fillStyle = pal.primary;
    ctx.fillRect(cx, cy, cw, 7);
    ctx.restore();

    // Logo
    const lx = 112, ly = 114, ls = 90, lr = 22;
    ctx.save();
    drawRoundRect(ctx, lx, ly, ls, ls, lr);
    ctx.clip();
    if (shareLogoCache && shareLogoCache.complete && shareLogoCache.naturalWidth > 0) {
      ctx.drawImage(shareLogoCache, lx, ly, ls, ls);
    } else {
      ctx.fillStyle = pal.primary;
      ctx.fillRect(lx, ly, ls, ls);
      ctx.fillStyle = '#080c14';
      setFont(800, 38);
      ctx.textAlign = 'center';
      ctx.fillText('TJ', lx + ls / 2, ly + 58);
      ctx.textAlign = 'left';
    }
    ctx.restore();
    drawRoundRect(ctx, lx, ly, ls, ls, lr);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = pal.border;
    ctx.stroke();

    // Header text
    ctx.textAlign = 'left';
    ctx.fillStyle = ink;
    setFont(800, 44);
    ctx.fillText('Truckers Journal', 226, 154);
    ctx.fillStyle = muted;
    setFont(600, 25);
    const subTxt = (showComp && companyName) ? companyName.toUpperCase() : 'DRIVER WEEKLY RECAP';
    ctx.fillText(subTxt, 226, 192);

    // Week pill + Unit pill
    const wkLabel = `WEEK ${w.dispWeek}`;
    setFont(800, 25);
    const pillW = Math.max(190, Math.ceil(ctx.measureText(wkLabel).width) + 60);
    drawRoundRect(ctx, 112, 254, pillW, 54, 27);
    ctx.fillStyle = pal.soft;
    ctx.fill();
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = pal.primary;
    ctx.fillText(wkLabel, 142, 290);

    const lastU = w.loads.length ? (w.loads[w.loads.length - 1].unit || '') : '';
    const uStr = defaultUnit || String(lastU).trim().toUpperCase();
    if (uStr) {
      const uLabel = `UNIT ${uStr}`;
      setFont(700, 23);
      const uw = Math.ceil(ctx.measureText(uLabel).width) + 52;
      drawRoundRect(ctx, W - 112 - uw, 254, uw, 54, 27);
      ctx.fillStyle = tileFill;
      ctx.fill();
      ctx.strokeStyle = lineCol;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = muted;
      ctx.fillText(uLabel, W - 112 - uw + 26, 290);
    }

    // Date Range
    ctx.fillStyle = ink;
    setFont(800, 46);
    ctx.fillText(rangeStr, 112, 378);

    // Hero Miles
    ctx.fillStyle = muted;
    setFont(700, 22);
    ctx.fillText('TOTAL MILES DRIVEN', 112, 452);
    ctx.fillStyle = pal.primary;
    setFont(800, 108);
    ctx.fillText(`${fmtNum(w.totalMiles)} mi`, 112, 562);

    let metaY = 616;
    if (showKm) {
      ctx.fillStyle = pal.sec;
      setFont(700, 36);
      ctx.fillText(fmtKm(w.totalMiles), 112, metaY);
      metaY += 44;
    }
    ctx.fillStyle = muted;
    setFont(600, 25);
    ctx.fillText(`${fmtNum(w.loadedMiles)} loaded  ·  ${fmtNum(w.dhMiles)} empty mi${w.totalMiles > 0 ? ` (${emptyPct}%)` : ''}`, 112, metaY);

    // Visited states pills for the week (New visual touch!)
    if (weekStates.length) {
      let sx = 112;
      const sy = metaY + 26;
      setFont(700, 21);
      weekStates.forEach(st => {
        const sw = 62;
        if (sx + sw > W - 112) return;
        drawRoundRect(ctx, sx, sy, sw, 38, 12);
        ctx.fillStyle = pal.soft;
        ctx.fill();
        ctx.fillStyle = pal.primary;
        ctx.textAlign = 'center';
        ctx.fillText(st, sx + sw / 2, sy + 27);
        sx += sw + 12;
      });
      ctx.textAlign = 'left';
    }

    // Stat Tiles
    const tileY = 758, tileH = 182, tileW = 412;
    drawRoundRect(ctx, 112, tileY, tileW, tileH, 26);
    ctx.fillStyle = tileFill;
    ctx.fill();
    ctx.strokeStyle = lineCol;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.fillStyle = muted;
    setFont(700, 22);
    ctx.fillText('TRIPS LOGGED', 148, tileY + 52);
    ctx.fillStyle = ink;
    setFont(800, 68);
    ctx.fillText(`${w.loadCount}`, 148, tileY + 134);

    drawRoundRect(ctx, 556, tileY, tileW, tileH, 26);
    ctx.fillStyle = tileFill;
    ctx.fill();
    ctx.strokeStyle = showPay ? 'rgba(16,185,129,0.34)' : lineCol;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.fillStyle = muted;
    setFont(700, 22);
    if (showPay) {
      ctx.fillText(w.paid > 0 ? 'WEEKLY PAID' : 'EST. WEEKLY PAY', 592, tileY + 52);
      ctx.fillStyle = payCol;
      setFont(800, 56);
      ctx.fillText(fmtMoney(payVal, 2), 592, tileY + 130);
    } else {
      ctx.fillText('LOADED / EMPTY', 592, tileY + 52);
      ctx.fillStyle = pal.primary;
      setFont(800, 38);
      ctx.fillText(`${fmtNum(w.loadedMiles)} / ${fmtNum(w.dhMiles)}`, 592, tileY + 126);
    }

    // Goal bar
    const goalY = 1018;
    ctx.fillStyle = ink;
    setFont(700, 24);
    ctx.fillText(goalPct >= 100 ? `WEEKLY GOAL MET (${goalPct}%)` : `WEEKLY GOAL · ${fmtNum(weeklyGoalMiles)} mi`, 112, goalY);
    ctx.fillStyle = goalPct >= 100 ? payCol : pal.primary;
    setFont(800, 27);
    const pctStr = `${goalPct}%`;
    ctx.fillText(pctStr, W - 112 - ctx.measureText(pctStr).width, goalY);

    const barX = 112, barY = 1042, barW = W - 224, barH = 26;
    drawRoundRect(ctx, barX, barY, barW, barH, 13);
    ctx.fillStyle = isDaylight ? '#e2e8f0' : '#1e293b';
    ctx.fill();
    const fillW = w.totalMiles > 0 ? Math.max(24, Math.min(1, goalPct / 100) * barW) : 0;
    if (fillW > 0) {
      drawRoundRect(ctx, barX, barY, fillW, barH, 13);
      const grad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
      grad.addColorStop(0, goalPct >= 100 ? '#10b981' : pal.barA);
      grad.addColorStop(1, goalPct >= 100 ? '#fbbf24' : pal.barB);
      ctx.fillStyle = grad;
      ctx.fill();
    }

    // Drive time + $/hr (consistent calcDriveHours!)
    const driveY = 1108;
    ctx.fillStyle = muted;
    setFont(600, 24);
    ctx.fillText(`Est. Drive Time: ${fmtNum(driveHrs)} hrs (~${AVG_MPH} mph)`, 112, driveY);
    if (showPay && w.totalMiles > 0) {
      const hrLabel = `Est. ${fmtMoney(estPerHr, 2)}/hr`;
      ctx.fillStyle = payCol;
      setFont(700, 24);
      ctx.fillText(hrLabel, W - 112 - ctx.measureText(hrLabel).width, driveY);
    }

    // Footer
    ctx.strokeStyle = lineCol;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(112, 1152);
    ctx.lineTo(W - 112, 1152);
    ctx.stroke();

    const allVisited = Object.values(computeStateVisitCounts()).filter(v => v > 0).length;
    ctx.fillStyle = muted;
    setFont(600, 23);
    ctx.fillText(`${allVisited} / 48 States Driven All-Time`, 112, 1198);
    const tag = 'TRUCKERS JOURNAL';
    setFont(800, 22);
    ctx.fillText(tag, W - 112 - ctx.measureText(tag).width, 1198);
  }

  async function renderShareCardCanvas() {
    await getShareLogoImg();
    if (document.fonts && document.fonts.ready) {
      try { await document.fonts.ready; } catch (_) {}
    }
    drawShareCardCanvas();
  }

  function openShareCardModal(rawWeekNum) {
    activeShareWeekNum = rawWeekNum;
    document.getElementById('shareCardModal').classList.remove('hidden');
    drawShareCardCanvas();
    renderShareCardCanvas();
  }
  function closeShareCardModal() {
    document.getElementById('shareCardModal').classList.add('hidden');
  }

  async function downloadShareCardPng() {
    const canvas = document.getElementById('shareCardCanvas');
    if (!canvas) return;
    await renderShareCardCanvas();
    canvas.toBlob((blob) => {
      if (!blob) return;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `truckers-journal-week-${dispWeek(activeShareWeekNum)}.png`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1500);
      showToast('Week Card PNG downloaded');
    }, 'image/png');
  }

  async function nativeShareCardPng() {
    const canvas = document.getElementById('shareCardCanvas');
    if (!canvas) return;
    await renderShareCardCanvas();
    canvas.toBlob(async (blob) => {
      if (!blob) return;
      const fname = `truckers-journal-week-${dispWeek(activeShareWeekNum)}.png`;
      try {
        const file = new File([blob], fname, { type: 'image/png' });
        if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: `Truckers Journal — Week ${dispWeek(activeShareWeekNum)}` });
          showToast('Week Card shared');
          return;
        }
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
      downloadShareCardPng();
    }, 'image/png');
  }

  // ====== INITIALIZATION ======
  window.addEventListener('DOMContentLoaded', () => {
    // Hydrate offline logo & SVG icons
    const logoEl = document.getElementById('headerLogoImg');
    if (logoEl && window.TJ_LOGO_DATA_URI) logoEl.src = window.TJ_LOGO_DATA_URI;
    hydrateIcons(document);

    loadState();
    applyTheme(appTheme, false);
    applyAppearance(false);
    populateSettingsInputs();
    updateHeaderLabels();

    // Navigation
    document.querySelectorAll('[data-tab]').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });
    document.getElementById('headerAddBtn').addEventListener('click', () => openNewTripForm(activeViewWeek ?? getCurrentRawWeek()));
    document.getElementById('backFromLogBtn').addEventListener('click', () => switchTab(lastMainTab));
    document.getElementById('cancelEditBtn').addEventListener('click', () => switchTab(lastMainTab));

    // Week Number Modal
    document.getElementById('weekModalCloseBtn').addEventListener('click', closeWeekModal);
    document.getElementById('weekModalCancelBtn').addEventListener('click', closeWeekModal);
    document.getElementById('weekNumModal').addEventListener('click', (e) => { if (e.target.id === 'weekNumModal') closeWeekModal(); });
    document.getElementById('weekModalSaveBtn').addEventListener('click', () => applyNewWeekNum(document.getElementById('customWeekNumInput').value));
    document.querySelectorAll('.preset-wk-btn').forEach(btn => {
      btn.addEventListener('click', () => applyNewWeekNum(btn.dataset.presetWk));
    });

    // Mark Paid Modal
    document.getElementById('closeMarkPaidBtn').addEventListener('click', closeMarkPaidModal);
    document.getElementById('markPaidModal').addEventListener('click', (e) => { if (e.target.id === 'markPaidModal') closeMarkPaidModal(); });
    document.getElementById('markPendingBtn').addEventListener('click', () => setWeekPaidValue(activeMarkPaidWeek, 0));
    document.getElementById('saveMarkPaidBtn').addEventListener('click', () => {
      const val = parseFloat(document.getElementById('markPaidAmountInput').value);
      if (isNaN(val) || val <= 0) { showToast('Enter a paid amount above $0', 'error'); return; }
      setWeekPaidValue(activeMarkPaidWeek, val);
    });
    document.getElementById('markPaidAmountInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); document.getElementById('saveMarkPaidBtn').click(); }
      else if (e.key === 'Escape') closeMarkPaidModal();
    });

    // Share Card Modal
    document.getElementById('shareCardCloseBtn').addEventListener('click', closeShareCardModal);
    document.getElementById('shareCardModal').addEventListener('click', (e) => { if (e.target.id === 'shareCardModal') closeShareCardModal(); });
    document.getElementById('shareCardShowPay').addEventListener('change', renderShareCardCanvas);
    document.getElementById('shareCardShowCompany').addEventListener('change', renderShareCardCanvas);
    document.getElementById('shareCardDownloadBtn').addEventListener('click', downloadShareCardPng);
    document.getElementById('shareCardNativeBtn').addEventListener('click', nativeShareCardPng);

    // Confirm Modal
    document.getElementById('confirmCancelBtn').addEventListener('click', closeConfirm);
    document.getElementById('confirmModal').addEventListener('click', (e) => { if (e.target.id === 'confirmModal') closeConfirm(); });
    document.getElementById('confirmOkBtn').addEventListener('click', () => {
      const cb = confirmCallback;
      closeConfirm();
      if (cb) cb();
    });

    // Escape closes any open modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeMarkPaidModal();
        closeWeekModal();
        closeShareCardModal();
        closeConfirm();
      }
    });

    // Settings controls
    document.querySelectorAll('[data-theme-opt]').forEach(b => {
      b.addEventListener('click', () => applyTheme(b.dataset.themeOpt, true));
    });
    document.querySelectorAll('[data-accent-opt]').forEach(b => {
      b.addEventListener('click', () => { accentColor = b.dataset.accentOpt; applyAppearance(true); showToast(`Accent: ${b.textContent.trim()}`); });
    });
    document.querySelectorAll('[data-font-opt]').forEach(b => {
      b.addEventListener('click', () => { fontStyle = b.dataset.fontOpt; applyAppearance(true); showToast(`Font: ${b.textContent.trim()}`); });
    });
    document.querySelectorAll('[data-size-opt]').forEach(b => {
      b.addEventListener('click', () => { textSize = b.dataset.sizeOpt; applyAppearance(true); showToast(`Text size: ${b.textContent.trim()}`); });
    });
    document.getElementById('showKmToggle').addEventListener('change', (e) => {
      showKm = !!e.target.checked;
      applyAppearance(true);
      showToast(showKm ? 'Showing km conversions' : 'Hiding km conversions');
    });
    document.getElementById('compactCardsToggle').addEventListener('change', (e) => {
      compactCards = !!e.target.checked;
      applyAppearance(true);
      showToast(compactCards ? 'Compact cards enabled' : 'Standard cards enabled');
    });
    document.getElementById('saveSettingsDefaultsBtn').addEventListener('click', saveSettingsDefaults);

    // Trip Form Controls
    document.getElementById('addPickupBtn').addEventListener('click', () => {
      formPickups.push('');
      renderStopInputs();
      updateLivePreview();
      const inputs = document.querySelectorAll('[data-pickup-idx]');
      if (inputs.length) inputs[inputs.length - 1].focus();
    });
    document.getElementById('addDeliveryBtn').addEventListener('click', () => {
      formDeliveries.push('');
      renderStopInputs();
      updateLivePreview();
      const inputs = document.querySelectorAll('[data-delivery-idx]');
      if (inputs.length) inputs[inputs.length - 1].focus();
    });
    document.getElementById('calcRouteBtn').addEventListener('click', () => calculateRouteMiles(true));

    document.getElementById('fLoadedMiles').addEventListener('input', () => { manualLoadedMiles = true; updateLivePreview(); });
    document.getElementById('fDhMiles').addEventListener('input', () => { manualDhMiles = true; updateLivePreview(); });
    ['fWeek', 'fRate', 'fDetention', 'fExpenses'].forEach(id => {
      document.getElementById(id).addEventListener('input', updateLivePreview);
    });

    document.getElementById('fPickupDate').addEventListener('change', (e) => {
      if (!document.getElementById('editLoadId').value && e.target.value) {
        const rw = getRawWeekForDate(e.target.value);
        document.getElementById('fWeek').value = dispWeek(rw);
        autoPrevDelivery = getPreviousTripLastDelivery(rw, e.target.value, '');
        updateAutoDeadhead();
        updateLivePreview();
      }
    });

    document.getElementById('loadForm').addEventListener('submit', (e) => {
      e.preventDefault();
      clearFormErrors();

      const fWeekEl = document.getElementById('fWeek');
      const fUnitEl = document.getElementById('fUnit');
      const fPuEl = document.getElementById('fPickupDate');
      const fLoadedEl = document.getElementById('fLoadedMiles');
      const fDhEl = document.getElementById('fDhMiles');
      const fRateEl = document.getElementById('fRate');
      const fDetEl = document.getElementById('fDetention');
      const fExpEl = document.getElementById('fExpenses');

      const dispW = parseInt(fWeekEl.value, 10);
      if (isNaN(dispW)) return showFormError('Please enter a valid Week #.', fWeekEl);
      const unitVal = fUnitEl.value.trim().toUpperCase();
      if (!unitVal) return showFormError('Please enter a Unit / Truck #.', fUnitEl);
      const puDate = fPuEl.value;
      if (!puDate) return showFormError('Please select a Pickup Date.', fPuEl);

      const cleanPickups = formPickups.map(x => x.trim()).filter(Boolean);
      const cleanDeliveries = formDeliveries.map(x => x.trim()).filter(Boolean);
      if (!cleanPickups.length) {
        return showFormError('Please enter at least one Pickup city/state.', document.querySelector('[data-pickup-idx="0"]'));
      }

      const loadedMi = Number(fLoadedEl.value);
      const dhMi = Number(fDhEl.value);
      const rawRate = parseFloat(fRateEl.value);
      const detVal = Number(fDetEl.value);
      const expVal = Number(fExpEl.value);

      if (isNaN(loadedMi) || loadedMi < 0) return showFormError('Loaded Miles must be 0 or higher.', fLoadedEl);
      if (isNaN(dhMi) || dhMi < 0) return showFormError('Empty Miles must be 0 or higher.', fDhEl);
      if (isNaN(rawRate) || rawRate < 0) return showFormError('Rate / Mile must be 0 or higher.', fRateEl);
      if (isNaN(detVal) || detVal < 0) return showFormError('Detention must be 0 or higher.', fDetEl);
      if (isNaN(expVal) || expVal < 0) return showFormError('Expenses must be 0 or higher.', fExpEl);

      const editId = document.getElementById('editLoadId').value;
      const existing = editId ? loads.find(x => x.id === editId) : null;
      const rawW = rawFromDisp(dispW);
      const rate = Math.round(rawRate * 100) / 100;
      const extraStops = Math.max(0, cleanPickups.length - 1) + Math.max(0, cleanDeliveries.length - 1);

      const entry = {
        id: editId || ('L' + Date.now().toString(36).toUpperCase()),
        week: rawW,
        periodStart: getWeekStartISOForRawWeek(rawW),
        loadNo: existing ? existing.loadNo : null,
        stopType: extraStops > 0 ? `${cleanPickups.length}P/${cleanDeliveries.length}D` : 'P1',
        pickupDate: puDate,
        origin: cleanPickups[0] || '',
        dhFrom: (autoDhFrom && autoDhTo && normCity(autoDhFrom) !== normCity(autoDhTo)) ? autoDhFrom : '',
        dhTo: (autoDhFrom && autoDhTo && normCity(autoDhFrom) !== normCity(autoDhTo)) ? autoDhTo : '',
        dhMiles: Math.round(dhMi),
        destType: 'D1',
        deliveryDate: document.getElementById('fDeliveryDate').value,
        destination: cleanDeliveries[cleanDeliveries.length - 1] || '',
        pickups: cleanPickups,
        deliveries: cleanDeliveries,
        loadedMiles: Math.round(loadedMi),
        extraStops,
        stopPayRate: existing ? getTripStopPayRate(existing) : extraStopPayRate,
        detention: Math.round(detVal * 100) / 100,
        expenses: Math.round(expVal * 100) / 100,
        rate,
        unit: unitVal,
        notes: document.getElementById('fNotes').value.trim()
      };

      if (editId) {
        const idx = loads.findIndex(x => x.id === editId);
        if (idx >= 0) loads[idx] = entry;
        showToast(`Updated trip in Week ${dispW}`);
      } else {
        loads.push(entry);
        if (!weeksMeta.some(m => Number(m.week) === rawW)) {
          weeksMeta.push({
            week: rawW,
            startDate: getWeekStartISOForRawWeek(rawW),
            rate,
            paid: 0,
            colJ: null,
            tags: []
          });
        }
        showToast(`Saved trip to Week ${dispW}`);
      }

      saveState();
      activeViewWeek = rawW;
      currentWeekExpanded = true;
      expandedWeeks.add(rawW);
      if (lastMainTab === 'weeks') switchTab('weeks');
      else switchTab('current');
    });

    // Weeks Search & Filters
    document.getElementById('searchInput').addEventListener('input', (e) => {
      searchTerm = e.target.value;
      document.getElementById('searchClearBtn').classList.toggle('hidden', !searchTerm.trim());
      renderWeeks();
    });
    document.getElementById('searchClearBtn').addEventListener('click', () => {
      searchTerm = '';
      document.getElementById('searchInput').value = '';
      document.getElementById('searchClearBtn').classList.add('hidden');
      renderWeeks();
    });
    document.querySelectorAll('.filter-pill[data-filter]').forEach(pill => {
      pill.addEventListener('click', () => {
        currentFilter = pill.dataset.filter;
        document.querySelectorAll('.filter-pill[data-filter]').forEach(p => {
          p.classList.toggle('active', p.dataset.filter === currentFilter);
        });
        renderWeeks();
      });
    });
    document.getElementById('expandAllBtn').addEventListener('click', () => {
      const visible = getFilteredWeeks();
      const allOpen = visible.length > 0 && visible.every(w => expandedWeeks.has(w.week));
      if (allOpen) visible.forEach(w => expandedWeeks.delete(w.week));
      else visible.forEach(w => expandedWeeks.add(w.week));
      renderWeeks();
    });

    // Stats Range Selector
    document.querySelectorAll('#rangeSelector [data-range]').forEach(btn => {
      btn.addEventListener('click', () => {
        chartRange = btn.dataset.range;
        document.querySelectorAll('#rangeSelector [data-range]').forEach(b => {
          b.classList.toggle('active', b.dataset.range === chartRange);
        });
        renderStats();
      });
    });

    // Backup, Restore, Print & Reset
    document.getElementById('shareDriveBtn').addEventListener('click', shareBackupToDrive);
    document.getElementById('importJsonBtn').addEventListener('click', () => document.getElementById('importFileInput').click());
    document.getElementById('importFileInput').addEventListener('change', (e) => {
      handleImportFile(e.target.files[0]);
      e.target.value = '';
    });
    document.getElementById('exportCsvBtn').addEventListener('click', exportCSV);
    document.getElementById('exportJsonBtn').addEventListener('click', exportJSON);
    document.getElementById('printReportBtn').addEventListener('click', printSettlementReport);
    document.getElementById('resetDataBtn').addEventListener('click', () => {
      askConfirm('Reset All Data?', 'Clears all trips, weeks, and settings from this browser and resets to a fresh blank log.', () => {
        loads = [];
        weeksMeta = [];
        driverRate = 0.75;
        weekOffset = 1 - getCurrentRawWeek();
        defaultUnit = '';
        companyName = '';
        weeklyGoalMiles = 3000;
        appTheme = 'midnight';
        extraStopPayRate = 45;
        fontStyle = 'modern';
        textSize = 'normal';
        showKm = true;
        weekStartDay = 1;
        accentColor = 'cyan';
        compactCards = false;
        activeViewWeek = getCurrentRawWeek();
        selectedStatsYear = null;
        selectedStatsMonth = 'all';
        applyTheme(appTheme, false);
        applyAppearance(false);
        populateSettingsInputs();
        saveState();
        updateHeaderLabels();
        renderCurrent();
        renderWeeks();
        renderStats();
        showToast('Log reset — ready for your first trip', 'info');
      });
    });

    // Redraw offline canvas charts cleanly on viewport resize
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      if (currentTab !== 'stats' || !lastChartPayload) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        renderOfflineCharts(lastChartPayload.slice, lastChartPayload.rangeAvg);
      }, 120);
    });

    renderCurrent();
  });
})();
