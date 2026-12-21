/* ============================================================
   Set to Session: concept prototype (M1)
   Plain JavaScript. Screens are chosen by the URL hash:
     #/sets            My Sets
     #/sets/new        New Set
     #/sets/<id>       Set detail
     #/events          My Events
     #/events/<id>     Event detail
     #/mix/<kind>/<id> Mix detail (lineup or artist)
   Nothing is saved between visits.

   Icons: Tabler Icons (https://tabler.io/icons), MIT License,
   Copyright (c) 2020-2024 Paweł Kuna. Paths are inlined below.
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Settings ---------- */
  // Portfolio pages beside the prototype's folder. They open in a new tab: nothing here is saved, so leaving loses the reviewer's place.
  var HOW_I_BUILT_THIS_URL = "../how-i-built-this/";
  var MEMO_URL = "../memo/";

  var DROP_MSG = "File drop feature is currently disabled.\nUse Paste / Import (.txt) to load the sample file.";
  var INERT_MSG = "Part of Roon today, shown for context.\nThis concept covers Sets and Events.";
  // Inert controls that are on the concept's roadmap (not part of Roon today) name the feature instead: data-toast="<key>".
  var ROADMAP_MSG = {
    sort: "Sorting in My Sets\nis planned for a future version.",
    filter: "Filtering in My Sets\nis planned for a future version.",
    buy: "Buy in Roon\nis a concept roadmap feature."
  };
  // M1 has one Event detail (Lowtide Weekend); every other event row opens it with this toast (21 Dec).
  var EVENT_ONLY_MSG = 'Event details are only visible for "Lowtide Weekend"\nin this iteration of the concept prototype.';

  var D = window.DATA;
  var main = document.getElementById("main");
  var sidebar = document.getElementById("sidebar");
  var footer = document.getElementById("footer");
  var toastEl = document.getElementById("toast");
  var menuBtn = document.getElementById("menu-btn");
  var backdrop = document.getElementById("backdrop");

  /* ---------- State (resets on reload) ---------- */
  // Sets are built from data.js after the catalog helpers below are defined.
  var state = { sets: [], playlists: [] }; // playlists: names saved during the visit (step 8)
  var setCounter = 0;

  /* ---------- Icons (Tabler, outline, 24x24) ---------- */
  var ICON_PATHS = {
    home: '<path d="M5 12l-2 0l9 -9l9 9l-2 0"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7"/><path d="M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6"/>',
    category: '<path d="M4 4h6v6h-6z"/><path d="M14 4h6v6h-6z"/><path d="M4 14h6v6h-6z"/><path d="M17 17m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/>',
    cloud: '<path d="M6.657 18c-2.572 0 -4.657 -2.007 -4.657 -4.483c0 -2.475 2.085 -4.482 4.657 -4.482c.393 -1.762 1.794 -3.2 3.675 -3.773c1.88 -.572 3.956 -.193 5.444 1c1.488 1.19 2.162 3.007 1.77 4.769h.99c1.913 0 3.464 1.56 3.464 3.486c0 1.927 -1.551 3.487 -3.465 3.487h-11.878"/>',
    broadcast: '<path d="M18.364 19.364a9 9 0 1 0 -12.728 0"/><path d="M15.536 16.536a5 5 0 1 0 -7.072 0"/><path d="M12 13m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/>',
    clock: '<path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0"/><path d="M12 7v5l3 3"/>',
    tag: '<path d="M7.5 7.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M3 6v5.172a2 2 0 0 0 .586 1.414l7.71 7.71a2.41 2.41 0 0 0 3.408 0l5.592 -5.592a2.41 2.41 0 0 0 0 -3.408l-7.71 -7.71a2 2 0 0 0 -1.414 -.586h-5.172a3 3 0 0 0 -3 3z"/>',
    history: '<path d="M12 8l0 4l2 2"/><path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5"/>',
    circleCheck: '<path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M9 12l2 2l4 -4"/>',
    playlist: '<path d="M14 17m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/><path d="M17 17v-13h4"/><path d="M13 5h-10"/><path d="M3 9l10 0"/><path d="M9 13h-6"/>',
    calendar: '<path d="M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12z"/><path d="M16 3l0 4"/><path d="M8 3l0 4"/><path d="M4 11l16 0"/><path d="M8 15h2v2h-2z"/>',
    disc: '<path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M7 12a5 5 0 0 1 5 -5"/><path d="M12 17a5 5 0 0 0 5 -5"/>',
    user: '<path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0"/><path d="M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"/>',
    music: '<path d="M3 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/><path d="M13 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/><path d="M9 17v-13h10v13"/><path d="M9 8h10"/>',
    pencil: '<path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4"/><path d="M13.5 6.5l4 4"/>',
    fileMusic: '<path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"/><path d="M11 16m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M12 16l0 -5l2 1"/>',
    radio: '<path d="M14 3l-9.371 3.749a1 1 0 0 0 -.629 .928v11.323a1 1 0 0 0 1 1h14a1 1 0 0 0 1 -1v-11a1 1 0 0 0 -1 -1h-14.5"/><path d="M4 12h16"/><path d="M7 12v-2"/><path d="M17 16v.01"/><path d="M13 16v.01"/>',
    folder: '<path d="M5 4h4l3 3h7a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2"/>',
    settings: '<path d="M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065z"/><path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/>',
    search: '<path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/>',
    dots: '<path d="M5 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M19 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/>',
    plus: '<path d="M12 5l0 14"/><path d="M5 12l14 0"/>',
    chevronRight: '<path d="M9 6l6 6l-6 6"/>',
    chevronLeft: '<path d="M15 6l-6 6l6 6"/>',
    menu: '<path d="M4 6l16 0"/><path d="M4 12l16 0"/><path d="M4 18l16 0"/>',
    playFilled: '<path d="M7 4.6v14.8a1 1 0 0 0 1.52 .85l12 -7.4a1 1 0 0 0 0 -1.7l-12 -7.4a1 1 0 0 0 -1.52 .85z" fill="currentColor" stroke="none"/>',
    laptop: '<path d="M3 19l18 0"/><path d="M5 6m0 1a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v8a1 1 0 0 1 -1 1h-12a1 1 0 0 1 -1 -1z"/>',
    fileText: '<path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"/><path d="M9 9l1 0"/><path d="M9 13l6 0"/><path d="M9 17l6 0"/>',
    refresh: '<path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4"/><path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/>',
    arrowUp: '<path d="M12 5l0 14"/><path d="M18 11l-6 -6"/><path d="M6 11l6 -6"/>',
    trash: '<path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/>',
    books: '<path d="M5 4m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z"/><path d="M9 4m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z"/><path d="M13.8 4.56l2.18 -.53c.56 -.14 1.13 .19 1.28 .73l3.7 13.42a1.02 1.02 0 0 1 -.77 1.26l-2.18 .53c-.56 .14 -1.13 -.19 -1.28 -.73l-3.7 -13.42a1.02 1.02 0 0 1 .77 -1.26z"/>',
    clockPlus: '<path d="M20.98 12.54a9 9 0 1 0 -8.47 8.45"/><path d="M16 19h6"/><path d="M19 16v6"/><path d="M12 7v5l3 3"/>',
    ban: '<path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M5.7 5.7l12.6 12.6"/>',
    shareNodes: '<path d="M6 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/><path d="M18 6m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/><path d="M18 18m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/><path d="M8.7 10.7l6.6 -3.4"/><path d="M8.7 13.3l6.6 3.4"/>',
    share: '<path d="M13 4v4c-6.58 1.03 -9.02 6.79 -10 12c-.04 .21 5.38 -5.96 10 -6v4l8 -7l-8 -7z"/>',
    x: '<path d="M18 6l-12 12"/><path d="M6 6l12 12"/>',
    check: '<path d="M5 12l5 5l10 -10"/>',
    caretDown: '<path d="M6 10l6 6l6 -6h-12" fill="currentColor" stroke="none"/>'
  };
  function icon(name, cls) {
    return '<svg class="icon' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + ICON_PATHS[name] + "</svg>";
  }

  // Set to Session mark (brand/mark-G5-round-geometric-asym.svg), inline so it inherits the text color.
  var MARK_SVG = '<svg class="sb-mark" viewBox="12 6 96 48" role="img" aria-label="Set to Session">' +
    '<path d="M54.52 36.53 L50.29 41.57 A18 18 0 1 1 50.29 18.43 L69.71 41.57 A18 18 0 1 0 69.71 18.43 L67.18 21.44" ' +
    'fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------- Helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  var toastTimer;
  // Roon-style toast: a bold first line, an optional second line, and an optional
  // circled check (as Roon shows after Add to library).  Stays about 8 seconds.
  function toast(msg, opts) {
    var lines = String(msg).split("\n");
    toastEl.innerHTML = (opts && opts.check ? icon("circleCheck", "toast-icon") : "") +
      '<span class="toast-text"><span class="toast-title">' + esc(lines[0]) + "</span>" +
      (lines[1] ? '<span class="toast-body">' + esc(lines[1]) + "</span>" : "") + "</span>";
    var openDlg = document.querySelector("dialog[open]");
    (openDlg || document.body).appendChild(toastEl); // a modal sits in the top layer, so the toast goes inside it
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-visible"); }, 8000);
  }

  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function fmtDate(iso) { // "2026-11-29" -> "29 Nov 2026"
    var p = iso.split("-");
    return (+p[2]) + " " + MONTHS[+p[1] - 1] + " " + p[0];
  }
  function lenToSec(len) { // "7:12" -> 432
    var p = String(len).split(":").map(Number);
    return p.reduce(function (acc, n) { return acc * 60 + n; }, 0);
  }
  function fmtApproxDuration(sec) { // 4497 -> "~1 hour, 15 minutes"
    var mins = Math.round(sec / 60), h = Math.floor(mins / 60), m = mins % 60, parts = [];
    if (h) parts.push(h + (h === 1 ? " hour" : " hours"));
    if (m || !h) parts.push(m + (m === 1 ? " minute" : " minutes"));
    return "~" + parts.join(", ");
  }

  function todayISO() { // the visitor's local date
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function plural(n, one, many) { return n + " " + (n === 1 ? one : (many || one + "s")); }

  /* ============================================================
     Catalog: one source of truth for availability (SPEC.md section 6)
     Every identified track lives once in the catalog, keyed by artist
     and title. Sets point at catalog entries, so Add to library in one
     set is reflected in every set (and in sets created later).
     ============================================================ */
  function norm(s) {
    return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
      .replace(/\b(feat|ft)\.?\s/g, " ").replace(/&|,|\band\b|\bx\b/g, " ")
      .replace(/[^a-z0-9]+/g, " ").trim();
  }
  function keyOf(artist, title) { return norm(artist) + "|" + norm(title); }

  var catalog = {};
  function fromData(t) { // data.js track -> set track
    if (t.status === "unidentified") return { status: "unidentified", heard: t.heard, lastChecked: t.lastChecked };
    var k = keyOf(t.artist, t.title);
    if (!catalog[k]) catalog[k] = JSON.parse(JSON.stringify(t));
    return { key: k };
  }
  function view(t) { return t.key ? catalog[t.key] : t; } // what a set track shows

  /* ---------- Set numbers: always calculated from the tracks ---------- */
  var SECTIONS = [
    { status: "library",      name: "My tracks",      color: "#5F63CF", tip: ["Library track", "Library tracks"],
      desc: function (n) { return n + " in my library"; } },
    { status: "streaming",    name: "Streaming",      color: "#A9ACF2", tip: ["Streaming", "Streaming"],
      desc: function (n) { return n + " available on TIDAL / Qobuz"; } },
    { status: "buy",          name: "To buy",         color: "#6E6E6E", tip: ["To buy", "To buy"],
      desc: function (n) { return n + " only sold as digital download"; } },
    { status: "unidentified", name: "Unidentified",   color: "#424242", tip: ["Unidentified", "Unidentified"],
      desc: function (n) { return n + " currently unreleased or unavailable in digital format"; } },
    { status: "unrecognized", name: "Not recognized", color: "#2C2C2C", tip: ["Not recognized", "Not recognized"],
      desc: function (n) { return n + (n === 1 ? " line" : " lines") + " not found in your library, on Qobuz or TIDAL, or in stores"; } }
  ];
  function setStats(set) {
    var counts = { library: 0, streaming: 0, buy: 0, unidentified: 0, unrecognized: 0 };
    var seconds = 0;
    set.tracks.forEach(function (t) {
      var v = view(t);
      counts[v.status] += 1;
      if (v.length) seconds += lenToSec(v.length); // identified tracks only
    });
    var total = set.tracks.length;
    var matched = counts.library + counts.streaming;
    return {
      counts: counts,
      total: total,
      matched: matched,
      rate: total ? Math.round((matched / total) * 100) : 0,
      seconds: seconds,
      duration: fmtApproxDuration(seconds)
    };
  }
  function setsByModified() {
    return state.sets.slice().sort(function (a, b) {
      return b.updated.localeCompare(a.updated) || b.imported.localeCompare(a.imported) || b.order - a.order;
    });
  }
  function findSet(id) {
    return state.sets.filter(function (s) { return s.id === id; })[0];
  }

  /* ---------- Generated artwork (no real album art) ---------- */
  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function coverStyle(seed) {
    var h = hash(seed), hue = h % 360, hue2 = (hue + 30 + (h >> 8) % 90) % 360, ang = (h >> 4) % 360;
    var a = "hsl(" + hue + " 38% 46%)", b = "hsl(" + hue2 + " 42% 20%)";
    var kind = (h >> 12) % 3;
    if (kind === 0) return "background:linear-gradient(" + ang + "deg," + a + "," + b + ")";
    if (kind === 1) return "background:radial-gradient(circle at " + (20 + h % 60) + "% " + (20 + (h >> 6) % 60) + "%," + a + " 0 22%,transparent 23%),linear-gradient(" + ang + "deg," + b + ",hsl(" + hue + " 20% 14%))";
    return "background:repeating-linear-gradient(" + ang + "deg," + a + " 0 10%," + b + " 10% 20%)";
  }
  function cover(v, cls) {
    var seed = v.album ? v.artist + "|" + v.album : "";
    return '<span class="cover' + (cls ? " " + cls : "") + (seed ? "" : " cover-empty") + '"' +
      (seed ? ' style="' + coverStyle(seed) + '"' : "") + ' aria-hidden="true"></span>';
  }
  function mosaic(set, cls) { // up to four different releases from the set
    var seen = {}, tiles = [];
    set.tracks.forEach(function (t) {
      var v = view(t);
      if (v.album && !seen[v.artist + v.album] && tiles.length < 4) { seen[v.artist + v.album] = 1; tiles.push(cover(v)); }
    });
    while (tiles.length < 4) tiles.push('<span class="cover cover-empty" aria-hidden="true"></span>');
    return '<span class="mosaic ' + (cls || "") + '" aria-hidden="true">' + tiles.join("") + "</span>";
  }

  /* ============================================================
     Sidebar
     ============================================================ */
  function inertItem(label, iconName, iconCls) {
    return '<li><button type="button" class="nav-item" data-inert aria-disabled="true">' + (iconName ? icon(iconName, iconCls) : '<span class="icon" aria-hidden="true"></span>') +
      "<span>" + esc(label) + "</span></button></li>";
  }

  function renderSidebar(section) {
    var setsCurrent = section === "sets" ? ' aria-current="page"' : "";
    var eventsCurrent = section === "events" ? ' aria-current="page"' : "";

    var playlists = state.playlists.map(function (pl) { var name = pl.name;
      return '<li><button type="button" class="nav-item" data-inert aria-disabled="true"><span>' + esc(name) + "</span></button></li>";
    }).join("");

    sidebar.innerHTML =
      '<div class="sb-top">' + MARK_SVG +
        '<div class="sb-top-actions">' +
          '<button type="button" class="icon-btn" data-inert aria-disabled="true" aria-label="Settings">' + icon("settings") + "</button>" +
          '<button type="button" class="icon-btn" data-inert aria-disabled="true" aria-label="More">' + icon("dots") + "</button>" +
        "</div>" +
      "</div>" +
      '<p class="sb-concept">Set to Session<span class="sb-concept-sub">concept prototype</span></p>' +

      '<h2 class="sb-heading">Browse</h2>' +
      '<ul class="sb-list">' +
        inertItem("Home", "home") +
        inertItem("Genres", "category") +
        inertItem("Qobuz", "cloud") +
        inertItem("TIDAL", "cloud", "icon-shaded") +
        inertItem("Live Radio", "broadcast") +
        inertItem("Listen Later", "clock") +
        inertItem("Tags", "tag") +
        inertItem("History", "history") +
        '<li class="nav-row">' +
          '<a class="nav-item live" href="#/sets"' + setsCurrent + ">" + icon("playlist") +
            "<span>Sets</span>" + icon("chevronRight", "nav-chevron") + '<span class="badge-new">NEW</span></a>' +
          '<a class="icon-btn live" href="#/sets/new" aria-label="New set">' + icon("plus") + "</a>" +
        "</li>" +
        '<li><a class="nav-item live" href="#/events"' + eventsCurrent + ">" + icon("calendar") +
          '<span>Events</span><span class="badge-new">NEW</span></a></li>' +
      "</ul>" +

      '<h2 class="sb-heading">My library</h2>' +
      '<ul class="sb-list">' +
        inertItem("Albums", "disc") +
        inertItem("Artists", "user") +
        inertItem("Tracks", "music") +
        inertItem("Composers", "pencil") +
        inertItem("Compositions", "fileMusic") +
        inertItem("My Live Radio", "radio") +
        inertItem("Folders", "folder") +
      "</ul>" +

      '<div class="sb-heading">' +
        '<button type="button" class="icon-btn sb-heading-label" data-inert aria-disabled="true" style="width:auto;padding:0;font:inherit;letter-spacing:inherit;text-transform:inherit;color:inherit">' +
          "Playlists" + icon("chevronRight", "icon-sm") + "</button>" +
        '<span class="sb-top-actions">' +
          '<button type="button" class="icon-btn" data-inert aria-disabled="true" aria-label="New playlist">' + icon("plus", "icon-sm") + "</button>" +
          '<button type="button" class="icon-btn" data-inert aria-disabled="true" aria-label="Playlist options">' + icon("dots", "icon-sm") + "</button>" +
        "</span>" +
      "</div>" +
      '<ul class="sb-playlists">' + playlists + "</ul>";
  }

  /* ---------- Phone: navigation drawer ---------- */
  function openDrawer() {
    sidebar.classList.add("open");
    backdrop.hidden = false;
    menuBtn.setAttribute("aria-expanded", "true");
    var first = sidebar.querySelector("a, button");
    if (first) first.focus();
  }
  function closeDrawer(returnFocus) {
    if (!sidebar.classList.contains("open")) return;
    sidebar.classList.remove("open");
    backdrop.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    if (returnFocus) menuBtn.focus();
  }
  menuBtn.innerHTML = icon("menu");
  menuBtn.addEventListener("click", function () {
    if (sidebar.classList.contains("open")) closeDrawer(true); else openDrawer();
  });
  backdrop.addEventListener("click", function () { closeDrawer(true); });

  /* ---------- Footer ---------- */
  footer.innerHTML =
    '<button type="button" class="footer-link" data-help aria-haspopup="dialog">How to use this demo</button> · ' +
    '<a href="' + esc(MEMO_URL) + '" target="_blank" rel="noopener">Product memo</a> · ' +
    '<a href="' + esc(HOW_I_BUILT_THIS_URL) + '" target="_blank" rel="noopener">How I built this</a> · ' +
    "Concept prototype, not affiliated with Roon Labs or HARMAN. All artists, events, venues, and releases are fictional.";

  /* ============================================================
     Screens
     ============================================================ */
  function note(text) { return '<p class="placeholder-note">' + text + "</p>"; }

  /* ---------- My Sets (SPEC.md 4.1) ---------- */
  function renderMySets() {
    var sets = setsByModified();
    var rows = sets.map(function (s) {
      var st = setStats(s);
      var on = isSel(s.id);
      return '<li class="set-row' + (on ? " is-sel" : "") + '" data-set-row data-id="' + esc(s.id) + '"' + (sel ? ' aria-selected="' + on + '"' : "") + ">" +
        '<span class="art-wrap">' + mosaic(s, "mosaic-sm") + (sel ? '<span class="sel-mark' + (on ? " is-on" : "") + '" aria-hidden="true">' + (on ? icon("check") : "") + "</span>" : "") + "</span>" +
        '<div class="set-row-text">' +
          '<a class="set-row-link" href="#/sets/' + esc(s.id) + '">' + esc(s.name) + "</a>" +
          '<span class="set-row-stats">' + st.matched + " / " + plural(st.total, "track") + " · " + st.rate + "% · " + st.duration + "</span>" +
          '<span class="set-row-dates">Imported ' + fmtDate(s.imported) + " · Updated " + fmtDate(s.updated) + "</span>" +
        "</div>" +
        '<button type="button" class="icon-btn row-more" data-act="set-menu" data-id="' + esc(s.id) + '" aria-haspopup="menu" aria-label="More options for ' + esc(s.name) + '">' + icon("dots") + "</button>" +
      "</li>";
    }).join("");
    return '<h1 class="page-title">My Sets</h1>' +
      '<p class="page-sub">' + plural(sets.length, "set") + "</p>" +
      '<div class="list-toolbar">' +
        '<button type="button" class="text-btn" data-inert data-toast="sort" aria-disabled="true">By date modified ' + icon("caretDown", "icon-xs") + "</button>" +
        '<span class="list-toolbar-right">' +
          '<a class="text-btn live" href="#/sets/new">' + icon("plus", "icon-sm") + "New</a>" +
          '<button type="button" class="text-btn" data-inert data-toast="filter" aria-disabled="true">' + icon("search", "icon-sm") + "Filter</button>" +
        "</span>" +
      "</div>" +
      (sets.length ? '<ul class="set-list">' + rows + "</ul>"
        : '<p class="empty-line">No sets yet. <a href="#/sets/new">Import a tracklist</a> to create one.</p>');
  }

  /* ---------- Set detail (SPEC.md 4.3, 4.4) ---------- */
  function sourceText(v, i) {
    if (v.status === "library") return "Library · " + esc(v.format || (v.service + " " + v.quality));
    if (v.status === "streaming") return esc(v.service) + " · " + esc(v.quality);
    if (v.status === "buy") return '<button type="button" class="buy-detail" data-inert data-toast="buy" aria-disabled="true">' +
      esc(v.store) + " · " + esc(v.price) + '<span class="soon">Buy in Roon: coming soon</span></button>';
    if (v.status === "unidentified")
      return "ID last checked " + fmtDate(v.lastChecked);
    return "Not matched";
  }

  function trackRow(set, t, i) {
    var v = view(t);
    var isId = v.status === "unidentified";
    var title = isId ? "ID" : v.title;
    // Accessible name for row controls: IDs share the title "ID", so add where each was heard to tell them apart.
    var rowName = isId ? "unidentified track " + (v.heard ? "at " + v.heard : "number " + v.pos) : title;
    var playable = !!v.album; // identified tracks only; IDs and unmatched lines have nothing to play or link to
    var artist = v.artist && playable
      ? '<button type="button" class="artist-link" data-inert aria-disabled="true">' + esc(v.artist) + "</button>"
      : v.artist ? esc(v.artist) : '<span class="dash">—</span>';
    var album = isId ? "Imported as " + (v.heard ? "timestamp " + esc(v.heard) : "track " + v.pos)
      : v.album ? esc(v.album) : '<span class="dash">—</span>';
    var on = isSel(i);
    var lead = sel
      ? '<button type="button" class="sel-circle' + (on ? " is-on" : "") + '" data-act="sel-toggle" data-i="' + i + '" aria-pressed="' + on + '" aria-label="Select ' + esc(rowName) + '">' + (on ? icon("check") : "") + "</button>"
      : playable ? '<button type="button" class="play-btn" data-inert aria-disabled="true" aria-label="Play ' + esc(title) + '">' + icon("playFilled") + "</button>" : "";
    return '<tr class="track-row' + (on ? " is-sel" : "") + '" data-row data-i="' + i + '" tabindex="0"' + (sel ? ' aria-selected="' + on + '"' : "") + ">" +
      '<td class="c-play">' + lead + "</td>" +
      '<td class="c-art">' + cover(v, "cover-sm") + "</td>" +
      '<td class="c-title"><span class="t-title">' + esc(title) + '</span><span class="t-sub">' + (isId ? album : v.artist ? esc(v.artist) : "") + "</span></td>" +
      '<td class="c-artist">' + artist + "</td>" +
      '<td class="c-album">' + album + "</td>" +
      '<td class="c-len">' + (v.length ? esc(v.length) : '<span class="dash">—</span>') + "</td>" +
      '<td class="c-src">' + sourceText(v, i) + "</td>" +
      '<td class="c-more"><button type="button" class="icon-btn row-more" data-act="row-menu" data-i="' + i + '" aria-haspopup="menu" aria-label="More options for ' + esc(rowName) + '">' + icon("dots") + "</button></td>" +
      "</tr>";
  }

  function renderSetDetail(set) {
    var st = setStats(set);

    var segs = SECTIONS.filter(function (s) { return st.counts[s.status]; });
    var tip = segs.map(function (s) {
      var n = st.counts[s.status];
      return n + " " + (n === 1 ? s.tip[0] : s.tip[1]);
    }).join(" · ");
    var bar = '<div class="stack-bar" tabindex="0" role="img" aria-label="' + esc(tip) + '" data-tip="' + esc(tip) + '">' +
      segs.map(function (s) {
        return '<span style="flex:' + st.counts[s.status] + ";background:" + s.color + '"></span>';
      }).join("") + "</div>";

    var body = SECTIONS.map(function (sec) {
      var n = st.counts[sec.status];
      if (!n) return "";
      var rows = set.tracks.map(function (t, i) {
        return view(t).status === sec.status ? trackRow(set, t, i) : "";
      }).join("");
      return '<tbody class="sec">' +
        '<tr class="sec-head"><th colspan="8" scope="colgroup">' +
          '<span class="sq" style="background:' + sec.color + '"></span>' +
          '<span class="sec-name">' + sec.name + '</span><span class="sec-desc">' + sec.desc(n) + "</span></th></tr>" +
        rows + "</tbody>";
    }).join("");

    return '<a class="back-link" href="#/sets">' + icon("chevronLeft", "icon-sm") + "My Sets</a>" +
      '<header class="detail-head">' +
        mosaic(set, "mosaic-lg") +
        '<div class="detail-head-text">' +
          '<span class="kicker">Set</span>' +
          '<h1 class="detail-title">' + esc(set.name) + "</h1>" +
          '<p class="detail-meta">' + plural(st.total, "track") + " | " + st.duration +
            " · Imported " + fmtDate(set.imported) + " · Updated " + fmtDate(set.updated) + "</p>" +
          '<div class="detail-actions">' +
            '<button type="button" class="btn btn-primary" data-inert aria-disabled="true">' + icon("playFilled", "icon-sm") + "Play now" + icon("caretDown", "icon-xs") + "</button>" +
            '<button type="button" class="btn btn-outline" data-act="save">' + icon("playlist", "icon-sm") + "Save</button>" +
            '<button type="button" class="btn btn-outline btn-round" data-inert aria-disabled="true" aria-label="More options for ' + esc(set.name) + '">' + icon("dots") + "</button>" +
          "</div>" +
        "</div>" +
      "</header>" +

      '<section class="summary" aria-label="Match rate">' +
        '<div class="rate"><span class="rate-num">' + st.rate + '<span class="rate-pct">%</span></span><span class="rate-label">Match rate</span></div>' +
        '<div class="summary-main">' +
          '<p class="summary-line"><strong>' + st.matched + " of " + st.total + "</strong> tracks are currently available in Roon</p>" +
          bar +
        "</div>" +
      "</section>" +

      (st.total
        ? '<table class="tracks">' +
            '<thead><tr><th class="c-play"><span class="sr-only">Play</span></th><th class="c-art"><span class="sr-only">Artwork</span></th>' +
            '<th class="c-title">Title</th><th class="c-artist">Artist</th><th class="c-album">Album</th><th class="c-len">Length</th>' +
            '<th class="c-src">Track detail</th><th class="c-more"><span class="sr-only">Options</span></th></tr></thead>' +
            body + "</table>"
        : '<p class="empty-line">No tracks left in this set.</p>');
  }

  /* ---------- Row "···" menu ---------- */
  var popmenu = document.createElement("div");
  popmenu.className = "popmenu";
  popmenu.hidden = true;
  document.body.appendChild(popmenu);
  var menuOpener = null, menuReturn = null, menuSet = null, menuIndex = -1;

  // Menu items shared by the track and My Sets menus (Roon's layout: an icon row, then a list).
  // With a menu action the item works; without one it's greyed and shows the "Part of Roon" toast.
  function iconItem(name, label, menu) {
    return '<button type="button" role="menuitem" class="pm-item pm-icon-item' + (menu ? '" data-menu="' + menu + '"' : ' is-grey" aria-disabled="true" data-inert') + ">" +
      icon(name) + "<span>" + label + "</span></button>";
  }
  function listItem(name, label, menu) {
    return '<button type="button" role="menuitem" class="pm-item pm-with-icon' + (menu ? '" data-menu="' + menu + '"' : ' is-grey" aria-disabled="true" data-inert') + ">" +
      icon(name, "icon-sm") + esc(label) + "</button>";
  }

  // Track row menu, laid out like the My Sets menu and Roon's Daily Mix track menu (19 Dec).
  function openRowMenu(btn, set, i) {
    var v = view(set.tracks[i]);
    var isId = v.status === "unidentified";
    var released = !!v.album; // IDs and unmatched lines have no release, so no icon row or release items
    var iconRow = "";
    var toBuy = v.status === "buy"; // only sold as a download: Remove is the one action that applies (20 Dec)
    if (released && !toBuy) {
      // Roon swaps the label in place: Add to library, or Remove from library for a library track.
      // Remove from library stays inert in M1 (working version in M2).
      var lib = v.status === "streaming" ? iconItem("books", "Add to library", "add")
        : iconItem("books", v.status === "library" ? "Remove from library" : "Add to library");
      iconRow = '<div class="pm-icon-row">' + lib + iconItem("playlist", "Add to playlist") + iconItem("clockPlus", "Add to Listen Later") + "</div>";
    }
    // Lists follow Roon's playlist track menus (reference: Menus/Playlist detail - track row-level
    // context menu): library tracks add Add to tag (first) and Edit….  View lyrics… is left out (Roon shows it only when lyrics exist).  The service
    // info item (View Qobuz / TIDAL info…) is left out on purpose.  Ban this track ends every list.
    var remove = listItem("trash", set.kind ? "Remove from mix" : "Remove from set", "remove");
    var goTo = listItem("disc", "Go to album") +
      String(v.artist).split(/,\s*/).map(function (a) { return listItem("user", "Go to " + a); }).join("");
    var list;
    if (isId || !released || toBuy) list = remove + (isId ? listItem("refresh", "Re-check ID", "recheck") : "");
    else if (v.status === "library")
      list = listItem("tag", "Add to tag") + remove + goTo +
        listItem("shareNodes", "Share…") + listItem("share", "Export…") + listItem("pencil", "Edit…") + listItem("ban", "Ban this track");
    else
      list = remove + goTo + listItem("shareNodes", "Share…") + listItem("share", "Export…") + listItem("ban", "Ban this track");
    popmenu.innerHTML =
      '<div class="pm-head">' + cover(v, "cover-sm") + '<span><span class="pm-title">' + esc(isId ? "ID" : v.title) + "</span>" +
        (v.artist ? '<span class="pm-sub">' + esc(v.artist) + "</span>" : "") + "</span></div>" +
      '<div role="menu" aria-label="Track options">' + iconRow + '<div class="pm-group">' + list + "</div></div>";
    showMenu(btn, set, i);
  }

  // My Sets row menu, laid out like Roon's My Playlists menu: an icon row, then a list.
  function openSetMenu(btn, set) {
    popmenu.innerHTML =
      '<div class="pm-head">' + mosaic(set, "mosaic-xs") + '<span><span class="pm-title">' + esc(set.name) + "</span>" +
        '<span class="pm-sub">' + plural(set.tracks.length, "track") + "</span></span></div>" +
      '<div role="menu" aria-label="Set options">' +
        '<div class="pm-icon-row">' +
          iconItem("books", "Add to library") + iconItem("playlist", "Add to playlist", "add-playlist") + iconItem("clockPlus", "Add to Listen Later") +
        "</div>" +
        '<div class="pm-group">' +
          listItem("tag", "Add to tag") + listItem("share", "Export…") + listItem("pencil", "Edit…") +
          listItem("folder", "Move…") + listItem("plus", "Copy…") + listItem("trash", "Delete set", "delete-set") +
        "</div>" +
      "</div>";
    showMenu(btn, set, -1);
  }

  function showMenu(btn, set, i) {
    popmenu.hidden = false;
    var r = btn.getBoundingClientRect(), mw = popmenu.offsetWidth, mh = popmenu.offsetHeight;
    var left = Math.max(8, Math.min(r.right - mw, window.innerWidth - mw - 8));
    var top = r.bottom + 4;
    if (top + mh > window.innerHeight - 8) top = Math.max(8, r.top - mh - 4);
    popmenu.style.left = left + "px";
    popmenu.style.top = top + "px";

    menuOpener = btn; menuSet = set; menuIndex = i;
    btn.setAttribute("aria-expanded", "true");
    (popmenu.querySelector(".pm-item:not(.is-grey)") || popmenu.querySelector(".pm-item")).focus();
  }
  function closeMenu(returnFocus) {
    if (popmenu.hidden) return;
    popmenu.hidden = true;
    if (menuOpener) {
      menuOpener.setAttribute("aria-expanded", "false");
      if (returnFocus && document.body.contains(menuOpener)) menuOpener.focus();
    }
    menuReturn = menuOpener;
    menuOpener = null;
  }
  popmenu.addEventListener("click", function (e) {
    var item = e.target.closest("[data-menu]");
    if (!item) return; // greyed items are handled by the shared [data-inert] handler
    var set = menuSet, i = menuIndex, act = item.getAttribute("data-menu");
    if (act === "city") { closeMenu(true); return; }
    if (act === "sel-all" || act === "sel-none") { closeMenu(false);
      if (act === "sel-none") { endSel(); return; }
      sel.items = selAll(); rerender(); selbar.querySelector(".sb-count").focus(); return; }
    closeMenu(act !== "remove" && act !== "delete-set");
    if (act === "add") addToLibrary(set, i);
    else if (act === "add-playlist") openSaveDialog(set, menuReturn);
    else if (act === "delete-set") confirmDeleteSet(set);
    else if (act === "recheck") recheckId(set, i);
    else if (act === "remove") confirmRemove(set, [i]);
  });
  popmenu.addEventListener("keydown", function (e) {
    var items = Array.prototype.slice.call(popmenu.querySelectorAll(".pm-item"));
    var at = items.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); items[(at + 1) % items.length].focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); items[(at - 1 + items.length) % items.length].focus(); }
    else if (e.key === "Tab") closeMenu(false);
  });
  document.addEventListener("mousedown", function (e) {
    if (!popmenu.hidden && !popmenu.contains(e.target) && !e.target.closest("[data-act='row-menu'], [data-act='set-menu'], [data-act='city-menu'], [data-sel='count']")) closeMenu(false);
  });
  window.addEventListener("resize", function () { closeMenu(false); });
  window.addEventListener("scroll", function () { closeMenu(false); }, true);

  /* ---------- Actions on a set (each re-draws, so every number recounts) ---------- */
  function addToLibrary(set, i) {
    var v = view(set.tracks[i]);
    v.status = "library"; // on the catalog entry, so every set with this track agrees
    set.updated = todayISO();
    rerender();
    toast("Added to library\n" + v.title, { check: true });
  }
  function recheckId(set, i) {
    set.tracks[i].lastChecked = todayISO();
    rerender();
    toast("No release found yet");
  }

  var dialog = document.createElement("dialog");
  dialog.className = "dialog";
  document.body.appendChild(dialog);
  var pendingRemove = null;

  function confirmRemove(set, idxs) {
    pendingRemove = { kind: "tracks", set: set, idxs: idxs };
    dialog.setAttribute("aria-labelledby", "dlg-title");
    dialog.innerHTML =
      '<form method="dialog">' +
        '<h2 id="dlg-title" class="dialog-title">Delete tracks from ' + (set.kind ? "mix" : "set") + "</h2>" +
        '<p class="dialog-text">Are you sure you want to delete ' + plural(idxs.length, "track") + " from the " + (set.kind ? "mix " : "set ") + esc(set.name) + "?</p>" +
        '<div class="dialog-actions">' +
          '<button class="btn btn-grey" value="no">No</button>' +
          '<button class="btn btn-primary" value="yes">Yes</button>' +
        "</div>" +
      "</form>";
    dialog.returnValue = "";
    dialog.showModal();
    dialog.querySelector('[value="no"]').focus();
  }
  // Delete a whole set, worded like Roon's "Delete 1 playlist" confirmation.
  function confirmDeleteSet(set) {
    pendingRemove = { kind: "set", set: set };
    dialog.setAttribute("aria-labelledby", "dlg-title");
    dialog.innerHTML =
      '<form method="dialog">' +
        '<h2 id="dlg-title" class="dialog-title">Delete 1 set</h2>' +
        '<p class="dialog-text">Are you sure you want to delete the set "' + esc(set.name) + '"?</p>' +
        '<p class="dialog-text">Deleting sets cannot be undone.</p>' +
        '<div class="dialog-actions">' +
          '<button class="btn btn-grey" value="no">Cancel</button>' +
          '<button class="btn btn-danger" value="yes">Delete</button>' +
        "</div>" +
      "</form>";
    dialog.returnValue = "";
    dialog.showModal();
    dialog.querySelector('[value="no"]').focus();
  }
  function confirmDeleteSets(ids) {
    if (ids.length === 1) return confirmDeleteSet(findSet(ids[0]));
    pendingRemove = { kind: "sets", ids: ids };
    dialog.setAttribute("aria-labelledby", "dlg-title");
    dialog.innerHTML =
      '<form method="dialog">' +
        '<h2 id="dlg-title" class="dialog-title">Delete ' + ids.length + " sets</h2>" +
        '<p class="dialog-text">Are you sure you want to delete ' + ids.length + " sets?</p>" +
        '<p class="dialog-text">Deleting sets cannot be undone.</p>' +
        '<div class="dialog-actions">' +
          '<button class="btn btn-grey" value="no">Cancel</button>' +
          '<button class="btn btn-danger" value="yes">Delete</button>' +
        "</div>" +
      "</form>";
    dialog.returnValue = "";
    dialog.showModal();
    dialog.querySelector('[value="no"]').focus();
  }
  dialog.addEventListener("close", function () {
    var p = pendingRemove;
    pendingRemove = null;
    if (!p) return;
    if (p.kind === "set") {
      if (dialog.returnValue === "yes") {
        state.sets.splice(state.sets.indexOf(p.set), 1);
        sel = null;
        rerender();
        toast('Deleted set "' + p.set.name + '"');
      } else if (document.body.contains(menuReturn)) menuReturn.focus();
      return;
    }
    if (p.kind === "sets") {
      if (dialog.returnValue === "yes") {
        state.sets = state.sets.filter(function (s) { return p.ids.indexOf(s.id) < 0; });
        sel = null;
        rerender();
        toast("Deleted " + plural(p.ids.length, "set"));
      }
      main.focus({ preventScroll: true });
      return;
    }
    if (dialog.returnValue === "yes") {
      p.idxs.slice().sort(function (a, b) { return b - a; }).forEach(function (i) { p.set.tracks.splice(i, 1); });
      p.set.updated = todayISO();
      sel = null; // row numbers have shifted
      rerender();
    }
    main.focus({ preventScroll: true });
  });

  /* ============================================================
     New Set (SPEC.md 4.2): parse, match, create
     ============================================================ */
  // One line of a tracklist -> { artist, title, heard }. Handles:
  //   1. Artist – Title          01 Artist - Title         [00:24:10] Artist – Title
  //   Artist – Title [Label]     Artist - Title (8:00)
  function parseLine(line) {
    var s = line.replace(/\s+/g, " ").trim(), heard = null, m;
    if (!s) return null;
    m = s.match(/^\[?(\d{1,2}):(\d{2})(?::(\d{2}))?\]?\s+/);
    if (m) {
      var secs = m[3] != null ? (+m[1]) * 3600 + (+m[2]) * 60 + (+m[3]) : (+m[1]) * 60 + (+m[2]);
      heard = Math.floor(secs / 3600) + ":" + String(Math.floor(secs / 60) % 60).padStart(2, "0") + ":" + String(secs % 60).padStart(2, "0");
      s = s.slice(m[0].length);
    }
    s = s.replace(/^\d{1,3}\s*[.)]?\s+/, "");
    for (var k = 0; k < 2; k++) {
      s = s.replace(/\s*\[[^\]]*\]$/, "").replace(/\s*\(\d{1,2}:\d{2}(?::\d{2})?\)$/, "").trim();
    }
    m = s.match(/^(.*?)\s+[–—-]\s+(.+)$/);
    return m ? { artist: m[1].trim(), title: m[2].trim(), heard: heard, raw: line.trim() }
             : { artist: "", title: s, heard: heard, raw: line.trim() };
  }
  function isIdLine(p) {
    var a = norm(p.artist), t = norm(p.title);
    return t === "id" || a === "id" || /^unknown/.test(t) || /^unknown/.test(a);
  }
  function matchTracklist(text) {
    var today = todayISO(), tracks = [];
    text.split(/\r?\n/).forEach(function (line) {
      var p = parseLine(line);
      if (!p) return;
      var k = keyOf(p.artist, p.title);
      if (p.artist && catalog[k]) tracks.push({ key: k });
      else if (isIdLine(p)) tracks.push({ status: "unidentified", heard: p.heard, pos: tracks.length + 1, lastChecked: today });
      else tracks.push({ status: "unrecognized", artist: p.artist, title: p.title });
    });
    return tracks;
  }

  var form = { tab: "import", name: "", text: "", url: "", fileName: "", sampleLoaded: false, error: "" };
  function sampleLabel() {
    return form.sampleLoaded && (form.name || form.text || form.url) ? "Reset sample" : "Load sample";
  }

  function renderNewSet() {
    function tab(id, label) {
      var on = form.tab === id;
      return '<button type="button" role="tab" id="tab-' + id + '" class="tab' + (on ? " is-on" : "") + '" aria-selected="' + on +
        '" aria-controls="tracklist-panel" tabindex="' + (on ? 0 : -1) + '" data-tab="' + id + '">' + label + "</button>";
    }
    return '<h1 class="page-title">New Set</h1>' +
      '<p class="page-sub">Import a tracklist. Roon checks your library first, Qobuz and TIDAL, then digital music stores.</p>' +
      '<div class="newset">' +
        '<form class="newset-form" id="newset-form" novalidate>' +
          '<div class="tabs" role="tablist" aria-label="Tracklist source">' + tab("import", "Paste / Import (.txt)") + tab("url", "URL") + "</div>" +
          '<label class="field-label" for="set-name">Set</label>' +
          '<input class="field" id="set-name" type="text" autocomplete="off" placeholder="Artist @ Venue (City) - M.D.YYYY" value="' + esc(form.name) + '">' +
          '<div id="tracklist-panel" role="tabpanel" aria-labelledby="tab-' + form.tab + '">' +
            (form.tab === "url"
              ? '<label class="field-label" for="set-url">URL</label>' +
                '<input class="field" id="set-url" type="url" autocomplete="off" placeholder="https://" value="' + esc(form.url) + '">' +
                '<p class="field-hint">URL import is on the roadmap. In this concept, any URL loads the sample set.</p>'
              : (form.tab === "import"
                  ? '<div class="file-row"><button type="button" class="btn btn-outline btn-sm" id="choose-file">Choose file</button>' +
                      '<span class="file-name">' + (form.fileName ? esc(form.fileName) : "No file chosen") + "</span></div>"
                  : "") +
                '<label class="field-label" for="set-text">Tracklist · one track per line</label>' +
                '<textarea class="field field-area" id="set-text" spellcheck="false" placeholder="01. Artist – Title [Label]">' + esc(form.text) + "</textarea>") +
          "</div>" +
          '<p class="form-error" id="form-error" role="alert">' + esc(form.error) + "</p>" +
          '<div class="form-actions">' +
            '<button type="submit" class="btn btn-primary">Create set</button>' +
            '<button type="button" class="btn btn-outline" id="sample-btn">' + sampleLabel() + "</button>" +
          "</div>" +
        "</form>" +
        '<div class="newset-empty" id="drop-zone">' +
          '<h2 class="empty-title">Add tracklist</h2>' +
          "<p>Paste, import, or link a tracklist, then Create set.</p>" +
          "<p>Set details and track identification status will be displayed, and a new row will be added to Sets page.</p>" +
          '<div class="drop-hint">' + icon("fileText", "drop-icon") + "<span>Or drop a tracklist (.txt) file here</span></div>" +
        "</div>" +
      "</div>";
  }

  function createSet() {
    var useSample = form.tab === "url";
    if (useSample && !form.url.trim()) { form.error = "Enter a URL first."; return rerender(); }
    var text = useSample ? D.sample.tracklist : form.text;
    if (!text.trim()) { form.error = "Paste or import a tracklist first."; return rerender(); }
    // Not a tracklist: no line reads as "Artist – Title" (or an ID line), so no set is created.
    var looksLikeTracklist = text.split(/\r?\n/).some(function (line) { var p = parseLine(line); return p && p.artist; });
    if (!looksLikeTracklist) { form.error = "This doesn't look like a tracklist."; return rerender(); }
    var name = form.name.trim() || (useSample ? D.sample.name : "Untitled set");
    var today = todayISO();
    var set = {
      id: "set-" + (++setCounter),
      name: name,
      imported: today,
      updated: today,
      order: setCounter,
      tracks: matchTracklist(text)
    };
    state.sets.push(set);
    form = { tab: "import", name: "", text: "", url: "", fileName: "", sampleLoaded: false, error: "" };
    location.hash = "#/sets/" + set.id;
  }

  function bindNewSet() {
    var f = document.getElementById("newset-form");
    if (!f) return;
    var btn = document.getElementById("sample-btn");
    f.addEventListener("input", function (e) {
      if (e.target.id === "set-name") form.name = e.target.value;
      if (e.target.id === "set-text") form.text = e.target.value;
      if (e.target.id === "set-url") form.url = e.target.value;
      if (!form.name && !form.text && !form.url) form.sampleLoaded = false;
      btn.textContent = sampleLabel();
      if (form.error) { form.error = ""; document.getElementById("form-error").textContent = ""; }
    });
    f.addEventListener("submit", function (e) { e.preventDefault(); createSet(); });
    btn.addEventListener("click", function () {
      if (sampleLabel() === "Reset sample") {
        form = { tab: form.tab, name: "", text: "", url: "", fileName: "", sampleLoaded: false, error: "" };
      } else {
        form.name = D.sample.name;
        form.text = D.sample.tracklist;
        form.url = form.tab === "url" ? "https://example.com/tracklist" : form.url;
        form.sampleLoaded = true;
        form.error = "";
      }
      rerender();
      document.getElementById("sample-btn").focus();
    });
    var tabs = f.querySelectorAll("[data-tab]");
    Array.prototype.forEach.call(tabs, function (t, idx) {
      t.addEventListener("click", function () {
        form.tab = t.getAttribute("data-tab"); form.error = ""; rerender(); focusTab();
      });
      t.addEventListener("keydown", function (e) { // arrow keys move between tabs
        var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        form.tab = tabs[(idx + d + tabs.length) % tabs.length].getAttribute("data-tab");
        rerender(); focusTab();
      });
    });
    var choose = document.getElementById("choose-file");
    if (choose) choose.addEventListener("click", openFilePicker);
  }
  // Stand-in file picker (M1): looks like Roon's file selection modal, with the sample
  // tracklist file already selected.  No file is read from the listener's computer.
  var picker = document.createElement("dialog");
  picker.className = "dialog picker";
  picker.setAttribute("aria-label", "Select a tracklist file");
  document.body.appendChild(picker);
  function openFilePicker() {
    var crumbs = [["laptop", "This Mac"], ["disc", "Macintosh HD"], ["folder", "Users"], ["folder", "listener"], ["folder", "Documents"], ["folder", "Tracklists"]];
    picker.innerHTML =
      '<form method="dialog">' +
        '<div class="fp-head"><p class="fp-label">Selected file</p>' +
          '<p class="fp-crumbs">' + crumbs.map(function (c, n) {
            return '<button type="button" class="fp-crumb' + (n ? " is-link" : "") + '" data-inert aria-disabled="true">' + icon(c[0], "icon-sm") + c[1] + "</button>" + icon("chevronRight", "icon-xs fp-sep");
          }).join("") + '<span class="fp-crumb is-current">' + icon("fileText", "icon-sm") + esc(D.sample.fileName) + "</span></p></div>" +
        '<div class="fp-body">' +
          '<div class="fp-side"><div class="fp-drive">' + icon("disc") + '<span><span class="fp-drive-name">Macintosh HD</span><span class="fp-drive-sub">AppleAPFSMedia</span></span></div></div>' +
          '<div class="fp-main">' +
            '<div class="fp-listhead"><span>Folder listing</span><span class="fp-tools">' +
              '<button type="button" class="icon-btn" data-inert aria-disabled="true" aria-label="Refresh">' + icon("refresh") + "</button>" +
              '<button type="button" class="icon-btn" data-inert aria-disabled="true" aria-label="Up one folder">' + icon("arrowUp") + "</button></span></div>" +
            '<ul class="fp-list"><li class="fp-file is-on" aria-selected="true">' + icon("fileText") + esc(D.sample.fileName) + "</li></ul>" +
          "</div>" +
        "</div>" +
        '<div class="fp-foot">' +
          '<button type="button" class="btn btn-grey" data-inert aria-disabled="true">New folder</button>' +
          '<span class="fp-actions"><button class="btn btn-grey" value="cancel">Cancel</button><button class="btn btn-primary" value="select">Select</button></span>' +
        "</div>" +
      "</form>";
    picker.returnValue = "";
    picker.showModal();
    picker.querySelector('[value="select"]').focus();
  }
  picker.addEventListener("close", function () {
    if (picker.returnValue === "select") {
      form.fileName = D.sample.fileName;
      form.text = D.sample.tracklist;
      if (!form.name.trim()) form.name = D.sample.name; // the file's set name; a name already typed is kept
      form.sampleLoaded = true; // the picker's file is the sample, so the button offers Reset sample
      form.error = "";
      rerender();
    }
    var back = document.getElementById("choose-file");
    if (back) back.focus();
  });

  function focusTab() { var t = document.querySelector(".tab.is-on"); if (t) t.focus(); }

  /* ---------- Events and mixes (steps 6-8) ---------- */
  /* ============================================================
     Events (SPEC.md section 5): My Events and Event detail
     ============================================================ */
  var DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  function dayOf(iso) { var p = iso.split("-"); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); }
  // A release counts as in the library if its data says so, or if any of its tracks has been
  // added to the library during the visit (from a set or a mix): one source of truth.
  function releaseSource(artist, r) {
    if (r.source !== "streaming") return r.source;
    var added = Object.keys(catalog).some(function (k) {
      var c = catalog[k];
      return c.status === "library" && c.album === r.title && norm(c.artist).indexOf(norm(artist)) === 0;
    });
    return added ? "library" : "streaming";
  }
  function artistStats(name) { // In library / New for you count releases on library or streaming
    var a = D.artists[name] || { releases: [] }, lib = 0, fresh = 0, latest = null;
    a.releases.forEach(function (r) {
      var src = releaseSource(name, r);
      if (src === "library") lib++;
      else if (src === "streaming") fresh++;
      if (!latest || r.date > latest.date) latest = r;
    });
    return { lib: lib, fresh: fresh, latest: latest, genre: a.genre || "" };
  }
  function inLibrary(name) {
    if (artistStats(name).lib > 0) return true;
    // artists known only from the sample sets (e.g. Ilse Varga) are in the library if a set track is
    return Object.keys(catalog).some(function (k) { return catalog[k].status === "library" && norm(catalog[k].artist) === norm(name); });
  }
  function eventTime(e) { return e.doors ? "Doors " + e.doors : e.start + "–" + e.end; }
  function eventArt(e, cls) { return '<span class="cover ' + cls + '" style="' + coverStyle("event|" + e.name) + '" aria-hidden="true"></span>'; }
  function fmtMonth(ym) { var p = ym.split("-"); return MONTHS[+p[1] - 1] + " " + p[0]; }

  function renderMyEvents() {
    var events = D.events.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    var mine = events.filter(function (e) { return e.billing.some(inLibrary); });
    var similar = events.filter(function (e) { return !e.billing.some(inLibrary); });
    function row(e) {
      var d = dayOf(e.date), libCount = e.billing.filter(inLibrary).length;
      var names = e.billing.slice(0, 3).join(", ") + (e.billing.length > 3 ? " + " + (e.billing.length - 3) + " more" : "");
      var why = e.like ? "If you like " + e.like : plural(libCount, "artist") + " in my library";
      return '<li><a class="ev-row" href="#/events/lowtide-weekend"' + (e.id === "lowtide-weekend" ? "" : " data-event-only") + ">" +
        '<span class="ev-date" aria-hidden="true"><span>' + MONTHS[d.getUTCMonth()].toUpperCase() + "</span><b>" + d.getUTCDate() + "</b><span>" + DOW[d.getUTCDay()].toUpperCase() + "</span></span>" +
        eventArt(e, "ev-art") +
        '<span class="ev-text"><span class="ev-name">' + esc(e.name) + '</span><span class="sr-only">, ' + fmtDate(e.date) + ",</span>" +
          '<span class="ev-place">' + esc(e.venue) + " · " + eventTime(e) + "</span>" +
          '<span class="ev-who">' + esc(names) + "</span></span>" +
        '<span class="ev-why">' + esc(why) + "</span>" +
      "</a></li>";
    }
    function section(title, list) {
      return '<section class="ev-section"><h2 class="ev-section-title">' + title + ' <span class="sec-desc">' + plural(list.length, "event") + "</span></h2>" +
        '<ul class="ev-list">' + list.map(row).join("") + "</ul></section>";
    }
    return '<div class="events-head"><div><h1 class="page-title">My Events</h1>' +
      '<p class="page-sub">Upcoming dates for artists in your library and others you may like</p></div>' +
      '<button type="button" class="btn btn-outline btn-sm" data-act="city-menu" aria-haspopup="menu" aria-label="City: San Francisco">San Francisco ' + icon("caretDown", "icon-xs") + "</button></div>" +
      section("Artists in my library", mine) + section("Similar artists", similar);
  }

  function renderEventDetail() {
    var e = D.events.filter(function (x) { return x.id === "lowtide-weekend"; })[0]; // M1: every row opens Lowtide Weekend
    var d = dayOf(e.date);
    var lineup = e.lineup.map(function (l) { var st = artistStats(l.artist); st.l = l; return st; });
    var libArtists = lineup.filter(function (a) { return a.lib > 0; }).length;
    var libReleases = 0, freshReleases = 0;
    lineup.forEach(function (a) { libReleases += a.lib; freshReleases += a.fresh; });
    function line(n, label) { return '<li><b>' + n + "</b> " + label + "</li>"; }
    var cards = lineup.map(function (a) {
      var initials = a.l.artist.replace(/&/g, "").split(/\s+/).filter(Boolean).map(function (w) { return w[0]; }).join("").slice(0, 2);
      return '<li class="artist-card">' +
        '<div class="ac-top"><span class="ac-initials" aria-hidden="true">' + esc(initials) + "</span>" +
          '<div class="ac-id"><button type="button" class="ac-name" data-inert aria-disabled="true">' + esc(a.l.artist) + "</button>" +
          '<span class="ac-meta">' + esc(a.l.stage) + " · " + esc(a.l.time) + (a.l.headliner ? " · Headliner" : "") + "</span>" +
          '<span class="ac-meta">' + esc(a.genre) + "</span></div></div>" +
        '<div class="ac-stats"><span><b>' + a.lib + "</b>In library</span><span><b>" + a.fresh + "</b>New for you</span></div>" +
        '<p class="ac-latest">Latest: ' + esc(a.latest.title) + " · " + fmtMonth(a.latest.date) + "</p>" +
        '<a class="btn btn-primary btn-sm" href="#/mix/' + e.id + "/" + slug(a.l.artist) + '">Artist mix</a>' +
      "</li>";
    }).join("");
    return '<a class="back-link" href="#/events">' + icon("chevronLeft", "icon-sm") + "My Events</a>" +
      '<header class="detail-head">' + eventArt(e, "event-art-lg") +
        '<div class="detail-head-text">' +
          '<p class="kicker">Event · ' + DOW[d.getUTCDay()] + " " + fmtDate(e.date) + "</p>" +
          '<h1 class="detail-title">' + esc(e.name) + "</h1>" +
          '<p class="detail-meta">' + esc(e.venue) + ", San Francisco · " + eventTime(e) + "</p>" +
          '<div class="ev-summary">' +
            '<div><h2 class="ev-sum-label">Artists</h2><ul>' + line(lineup.length, "on the lineup") + line(libArtists, "in my library") + line(lineup.length - libArtists, "new for you") + "</ul></div>" +
            '<div><h2 class="ev-sum-label">Releases</h2><ul>' + line(libReleases + freshReleases, "available") + line(libReleases, "in my library") + line(freshReleases, "new for you") + "</ul></div>" +
          "</div>" +
          '<div class="detail-actions">' +
            '<a class="btn btn-primary" href="#/mix/' + e.id + '">Lineup mix</a>' +
            '<button type="button" class="btn btn-outline" data-act="ics">' + icon("calendar", "icon-sm") + "Add to calendar</button>" +
          "</div>" +
        "</div>" +
      "</header>" +
      '<section class="lineup"><h2 class="ev-section-title">Lineup</h2><ul class="lineup-grid">' + cards + "</ul></section>";
  }

  // Add to calendar: a real .ics file. Times are San Francisco local (PST, UTC-8, in Jan-Feb).
  function downloadIcs(e) {
    function utc(dateIso, hhmm, addDay) {
      var p = dateIso.split("-"), t = hhmm.split(":");
      var dt = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + (addDay ? 1 : 0), +t[0] + 8, +t[1]));
      return dt.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    }
    var start = e.doors || e.start;
    var ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Set to Session concept prototype//EN", "BEGIN:VEVENT",
      "UID:" + e.id + "-" + e.date + "@set-to-session.concept",
      "DTSTAMP:" + new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""),
      "DTSTART:" + utc(e.date, start, false),
      "DTEND:" + utc(e.date, e.end, e.end < start),
      "SUMMARY:" + e.name,
      "LOCATION:" + e.venue + "\\, San Francisco",
      "DESCRIPTION:" + e.billing.join("\\, ") + ". Fictional event from the Set to Session concept prototype.",
      "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n") + "\r\n";
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = e.id + ".ics";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }

  /* ============================================================
     Mixes (SPEC.md 5.2): Lineup mix and Artist mix, generated like Roon's Daily Mix
     ============================================================ */
  function slug(name) { return norm(name).replace(/\s+/g, "-"); }
  // Every track on a lineup artist's library or streaming releases goes into the catalog.
  // Runs after the sample sets are loaded, so a track already in a set keeps that entry.
  function buildMixCatalog() { Object.keys(D.artists).forEach(function (name) {
    D.artists[name].releases.forEach(function (r) {
      (r.tracks || []).forEach(function (t) {
        var k = keyOf(name, t[0]);
        if (catalog[k]) return; // already known from a sample set: same track
        catalog[k] = { title: t[0], artist: name, album: r.title, length: t[1], status: r.source,
          format: r.format, service: r.service, quality: r.quality };
      });
    });
  }); }
  // An artist's tracks, newest release first, taking one track from each release in turn.
  function artistTracks(name) {
    var rels = D.artists[name].releases.filter(function (r) { return r.tracks; })
      .sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    var out = [];
    for (var i = 0; out.length < 50; i++) {
      var any = false;
      rels.forEach(function (r) { if (r.tracks[i]) { out.push({ key: keyOf(name, r.tracks[i][0]) }); any = true; } });
      if (!any) break;
    }
    return out;
  }
  var ARTIST_MIX_SIZE = 10, LINEUP_PER_ARTIST = 4;
  // Mixes are built once per visit, so removing a track from one sticks while browsing.
  state.mixes = {};
  function getMix(eventId, artistSlug) {
    var e = D.events.filter(function (x) { return x.id === eventId && x.lineup; })[0];
    if (!e) return null;
    var id = eventId + (artistSlug ? "/" + artistSlug : "");
    if (state.mixes[id]) return state.mixes[id];
    var mix;
    if (artistSlug) {
      var name = e.lineup.map(function (l) { return l.artist; }).filter(function (n) { return slug(n) === artistSlug; })[0];
      if (!name) return null;
      mix = { id: id, kind: "artist", name: name + " Mix", saveName: "Artist Mix: " + name,
        tracks: artistTracks(name).slice(0, ARTIST_MIX_SIZE) };
    } else {
      var tracks = [];
      e.lineup.forEach(function (l) { tracks = tracks.concat(artistTracks(l.artist).slice(0, LINEUP_PER_ARTIST)); });
      mix = { id: id, kind: "lineup", name: e.name + " Mix", saveName: "Lineup Mix: " + e.name, tracks: tracks };
    }
    mix.event = e;
    state.mixes[id] = mix;
    return mix;
  }

  function renderMix(mix) {
    var st = setStats(mix);
    var artists = [];
    mix.tracks.forEach(function (t) { var a = view(t).artist; if (artists.indexOf(a) < 0) artists.push(a); });
    var featuring = "Featuring " + (artists.length > 3 ? artists.slice(0, 3).join(", ") + " and more" : artists.join(", "));
    var rows = mix.tracks.map(function (t, i) { return trackRow(mix, t, i); }).join("");
    return '<a class="back-link" href="#/events/' + mix.event.id + '">' + icon("chevronLeft", "icon-sm") + esc(mix.event.name) + "</a>" +
      '<header class="detail-head">' + mosaic(mix, "mosaic-lg") +
        '<div class="detail-head-text">' +
          '<span class="kicker">' + (mix.kind === "lineup" ? "Lineup mix" : "Artist mix") + "</span>" +
          '<h1 class="detail-title">' + esc(mix.name) + "</h1>" +
          (artists.length ? '<p class="detail-meta">' + esc(featuring) + "</p>" : "") +
          '<p class="detail-meta detail-meta-sm">' + plural(st.total, "track") + " | " + st.duration + "</p>" +
          '<div class="detail-actions">' +
            '<button type="button" class="btn btn-primary" data-inert aria-disabled="true">' + icon("playFilled", "icon-sm") + "Play now" + icon("caretDown", "icon-xs") + "</button>" +
            '<button type="button" class="btn btn-outline" data-act="save">' + icon("playlist", "icon-sm") + "Save</button>" +
            '<button type="button" class="btn btn-outline btn-round" data-inert aria-disabled="true" aria-label="More options for ' + esc(mix.name) + '">' + icon("dots") + "</button>" +
          "</div>" +
        "</div>" +
      "</header>" +
      (st.total
        ? '<table class="tracks tracks-mix">' +
            '<thead><tr><th class="c-play"><span class="sr-only">Play</span></th><th class="c-art"><span class="sr-only">Artwork</span></th>' +
            '<th class="c-title">Title</th><th class="c-artist">Artist</th><th class="c-album">Album</th><th class="c-len">Length</th>' +
            '<th class="c-src">Track detail</th><th class="c-more"><span class="sr-only">Options</span></th></tr></thead>' +
            "<tbody>" + rows + "</tbody></table>"
        : '<p class="empty-line">No tracks left in this mix.</p>');
  }

  /* ---------- Save dialog (sets and mixes), modeled on Roon's "Save daily mix" ---------- */
  var saveDlg = document.createElement("dialog");
  saveDlg.className = "dialog save-dialog";
  saveDlg.setAttribute("aria-labelledby", "save-title");
  document.body.appendChild(saveDlg);
  var saving = null, saveReturn = null;
  function openSaveDialog(item, opener) {
    saving = item; saveReturn = opener || null;
    var title = item.kind === "lineup" ? "Save lineup mix" : item.kind === "artist" ? "Save artist mix" : "Save set";
    var name = item.kind ? item.saveName : item.name;
    saveDlg.innerHTML =
      '<form method="dialog">' +
        '<h2 id="save-title" class="dialog-title">' + title + "</h2>" +
        '<label class="save-label" for="pl-name">Rename playlist</label>' +
        '<div class="save-field"><input id="pl-name" class="save-input" type="text" autocomplete="off" value="' + esc(name) + '">' +
          '<button type="button" class="save-clear" id="pl-clear" aria-label="Clear name">' + icon("x", "icon-sm") + "</button></div>" +
        '<div class="save-folder">' + icon("folder", "icon-sm") +
          '<button type="button" class="save-folder-name" data-inert aria-disabled="true">All playlists</button>' +
          '<button type="button" class="link-btn" data-inert aria-disabled="true">Select Folder</button></div>' +
        '<div class="dialog-actions">' +
          '<button type="button" class="btn btn-grey" id="pl-cancel">Cancel</button>' +
          '<button class="btn btn-primary" value="save" id="pl-save">Save</button>' +
        "</div>" +
      "</form>";
    var input = saveDlg.querySelector("#pl-name"), btn = saveDlg.querySelector("#pl-save");
    function sync() { btn.disabled = !input.value.trim(); }
    input.addEventListener("input", sync);
    // Cancel is a plain button, so Return in the name field triggers Save (the form's only submit button).
    saveDlg.querySelector("#pl-cancel").addEventListener("click", function () { saveDlg.close("cancel"); });
    saveDlg.querySelector("#pl-clear").addEventListener("click", function () { input.value = ""; sync(); input.focus(); });
    saveDlg.returnValue = "";
    saveDlg.showModal();
    input.focus(); input.select();
  }
  saveDlg.addEventListener("close", function () {
    var item = saving; saving = null;
    if (!item) return;
    var name = (saveDlg.querySelector("#pl-name") || {}).value || "";
    if (saveDlg.returnValue === "save" && name.trim()) {
      // A set saves only its playable tracks (My tracks and Streaming); a mix is all playable.
      var count = item.tracks.filter(function (t) { var st = view(t).status; return st === "library" || st === "streaming"; }).length;
      state.playlists.unshift({ name: name.trim(), tracks: count });
      rerender();
      toast("Created playlist\n" + name.trim());
    } else if (saveReturn && document.body.contains(saveReturn)) saveReturn.focus();
  });

  /* ---------- City menu (My Events): one city in M1 ---------- */
  function openCityMenu(btn) {
    popmenu.innerHTML = '<div class="pm-group" role="menu" aria-label="City">' +
      '<button type="button" role="menuitemradio" aria-checked="true" class="pm-item pm-with-icon" data-menu="city">' +
      icon("check", "icon-sm") + "San Francisco</button></div>";
    showMenu(btn, null, -1);
  }

  function renderNotFound() {
    return '<h1 class="page-title">Not found</h1>' +
      '<p class="page-sub">This page isn\'t part of the concept. <a href="#/sets">Go to My Sets</a></p>';
  }


  /* ---------- Build the working copy of the sample sets ---------- */
  // Every sample set's tracks go into the catalog; a sampleOnly set (the New Set sample) isn't listed until it's created.
  state.sets = [];
  D.sets.forEach(function (s) {
    var tracks = s.tracks.map(fromData);
    if (!s.sampleOnly) state.sets.push({ id: s.id, name: s.name, imported: s.imported, updated: s.updated, order: 0, tracks: tracks });
  });
  buildMixCatalog();

  /* ============================================================
     Routing
     ============================================================ */
  /* ============================================================
     Multi-select (SPEC.md 4.1, 4.4): secondary click, long-press, or Space
     ============================================================ */
  // sel = { scope, items }: items are track indexes on Set/Mix detail, set ids on My Sets.
  // Selection mode ends at 0 selected, with the bar's ✕ or Select none, with Escape, or on leaving the screen.
  var sel = null;
  function isSel(x) { return !!sel && sel.items.indexOf(x) >= 0; }
  function selScope() {
    var h = location.hash;
    return /^#\/sets\/?$/.test(h) ? "sets" : currentSet ? h : null;
  }
  function selAll() {
    return selScope() === "sets" ? state.sets.map(function (s) { return s.id; })
      : currentSet ? currentSet.tracks.map(function (t, i) { return i; }) : [];
  }
  function toggleSel(x) {
    var scope = selScope();
    if (!scope) return;
    if (!sel || sel.scope !== scope) sel = { scope: scope, items: [] };
    var at = sel.items.indexOf(x);
    if (at >= 0) sel.items.splice(at, 1); else sel.items.push(x);
    if (!sel.items.length) sel = null; // like Roon: deselecting the last row leaves selection mode
    var focusKey = document.activeElement && document.activeElement.closest && document.activeElement.closest("[data-row], [data-set-row]");
    focusKey = focusKey ? (focusKey.getAttribute("data-i") || focusKey.getAttribute("data-id")) : null;
    rerender();
    if (focusKey !== null) { // keep keyboard focus on the same row
      var again = main.querySelector('[data-row][data-i="' + focusKey + '"], [data-set-row][data-id="' + focusKey + '"] .set-row-link');
      if (again) again.focus({ preventScroll: true });
    }
  }
  function endSel() { sel = null; rerender(); main.focus({ preventScroll: true }); }

  var selbar = document.createElement("div");
  selbar.className = "selbar";
  selbar.hidden = true;
  selbar.setAttribute("role", "toolbar");
  selbar.setAttribute("aria-label", "Selection");
  document.querySelector(".content").insertBefore(selbar, main);

  function renderSelbar() {
    if (!sel) { selbar.hidden = true; document.body.classList.remove("selecting"); return; }
    var n = sel.items.length;
    selbar.hidden = false;
    document.body.classList.add("selecting");
    selbar.innerHTML =
      '<button type="button" class="text-btn sb-count" data-sel="count" aria-haspopup="menu">' + n + " selected" + icon("caretDown", "icon-xs") + "</button>" +
      '<span class="split-btn">' +
        '<button type="button" class="btn btn-primary sb-play" data-inert aria-disabled="true" aria-label="Play now">' + icon("playFilled", "icon-sm") + '<span class="sb-play-label">Play now</span></button>' +
        '<button type="button" class="btn btn-primary sb-caret" data-inert aria-disabled="true" aria-label="Play options">' + icon("caretDown", "icon-xs") + "</button>" +
      "</span>" +
      '<button type="button" class="btn btn-outline btn-round" data-inert aria-disabled="true" aria-label="More options for selected items">' + icon("dots") + "</button>" +
      '<span class="sb-right">' +
        '<button type="button" class="btn btn-danger" data-sel="remove">' + (sel.scope === "sets" ? "Delete" : "Remove") + "</button>" +
        '<button type="button" class="icon-btn live sb-close" data-sel="close" aria-label="Leave selection">' + icon("x") + "</button>" +
      "</span>";
  }

  selbar.addEventListener("click", function (e) {
    var b = e.target.closest("[data-sel]");
    if (!b || b.disabled) return;
    var a = b.getAttribute("data-sel");
    if (a === "close") endSel();
    else if (a === "count") {
      if (!popmenu.hidden && menuOpener === b) { closeMenu(true); return; }
      closeMenu(false);
      popmenu.innerHTML = '<div class="pm-group" role="menu" aria-label="Selection">' +
        '<button type="button" role="menuitem" class="pm-item" data-menu="sel-all">Select all</button>' +
        '<button type="button" role="menuitem" class="pm-item" data-menu="sel-none">Select none</button></div>';
      showMenu(b, null, -1);
      popmenu.style.left = b.getBoundingClientRect().left + "px"; // opens under the count, like Roon
    }
    else if (a === "remove") {
      if (sel.scope === "sets") confirmDeleteSets(sel.items.slice());
      else confirmRemove(currentSet, sel.items.slice());
    }
  });

  // Secondary click (and Shift+F10 / the context-menu key on a focused row)
  main.addEventListener("contextmenu", function (e) {
    var row = e.target.closest("[data-row], [data-set-row]");
    if (!row) return;
    e.preventDefault();
    if (Date.now() - lastLongPress < 800) return; // the long-press already toggled it
    toggleSel(rowKey(row));
  });
  function rowKey(row) { return row.hasAttribute("data-set-row") ? row.getAttribute("data-id") : +row.getAttribute("data-i"); }

  // Long-press on touch
  var lpTimer = null, lpStart = null, lastLongPress = 0;
  main.addEventListener("pointerdown", function (e) {
    if (e.pointerType !== "touch") return;
    var row = e.target.closest("[data-row], [data-set-row]");
    if (!row || e.target.closest(".row-more, .sel-circle")) return;
    lpStart = { x: e.clientX, y: e.clientY };
    lpTimer = setTimeout(function () { lpTimer = null; lastLongPress = Date.now(); toggleSel(rowKey(row)); }, 500);
  });
  function cancelLp() { if (lpTimer) { clearTimeout(lpTimer); lpTimer = null; } }
  main.addEventListener("pointermove", function (e) {
    if (lpTimer && lpStart && Math.abs(e.clientX - lpStart.x) + Math.abs(e.clientY - lpStart.y) > 10) cancelLp();
  });
  main.addEventListener("pointerup", cancelLp);
  main.addEventListener("pointercancel", cancelLp);

  // Space on a focused row
  main.addEventListener("keydown", function (e) {
    if (e.key !== " ") return;
    var t = e.target;
    var row = t.matches("[data-row]") ? t : t.matches(".set-row-link") ? t.closest("[data-set-row]") : null;
    if (!row) return;
    e.preventDefault();
    toggleSel(rowKey(row));
  });

  /* ---------- .txt drop zone on New Set: visual only in M1 ---------- */
  function dropZone(e) { return e.target.closest && e.target.closest("#drop-zone"); }
  function hasFiles(e) { return e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], "Files") >= 0; }
  window.addEventListener("dragover", function (e) {
    if (!hasFiles(e)) return;
    e.preventDefault(); // otherwise the browser opens the file and leaves the prototype
    var z = document.getElementById("drop-zone");
    if (z) z.classList.toggle("is-over", !!dropZone(e));
    e.dataTransfer.dropEffect = dropZone(e) ? "copy" : "none";
  });
  window.addEventListener("dragleave", function (e) {
    var z = document.getElementById("drop-zone");
    if (z && !e.relatedTarget) z.classList.remove("is-over");
  });
  window.addEventListener("drop", function (e) {
    if (!hasFiles(e)) return;
    e.preventDefault();
    var z = document.getElementById("drop-zone");
    if (z) z.classList.remove("is-over");
    if (dropZone(e)) toast(DROP_MSG);
  });

  var currentSet = null;

  function route(keepScroll) {
    var parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);

    if (!parts.length) { // landing: New Set, empty (changed 21 Dec; SPEC.md section 3 said the first set's detail)
      location.replace("#/sets/new");
      return;
    }

    var section = "", html, title;
    currentSet = null;
    if (parts[0] === "sets") {
      section = "sets";
      if (!parts[1]) { html = renderMySets(); title = "My Sets"; }
      else if (parts[1] === "new") { html = renderNewSet(); title = "New Set"; }
      else {
        var set = findSet(parts[1]);
        if (set) { currentSet = set; html = renderSetDetail(set); title = set.name; } else { html = renderNotFound(); title = "Not found"; }
      }
    } else if (parts[0] === "events") {
      section = "events";
      if (!parts[1]) { html = renderMyEvents(); title = "My Events"; }
      else { html = renderEventDetail(); title = "Lowtide Weekend"; }
    } else if (parts[0] === "mix") {
      section = "events";
      var mix = getMix(parts[1], parts[2]);
      if (mix) { currentSet = mix; html = renderMix(mix); title = mix.name; } else { html = renderNotFound(); title = "Not found"; }
    } else {
      html = renderNotFound(); title = "Not found";
    }

    closeMenu(false);
    renderSidebar(section);
    main.innerHTML = html;
    renderSelbar();
    bindNewSet();
    document.title = title + " · Set to Session prototype";
    closeDrawer(false);
    if (!keepScroll) window.scrollTo(0, 0);
  }
  function rerender() { route(true); }

  window.addEventListener("hashchange", function () {
    sel = null;
    route();
    main.focus({ preventScroll: true });
  });

  /* ---------- Clicks on screen content ---------- */
  main.addEventListener("click", function (e) {
    var act = e.target.closest("[data-act]");
    if (act && act.getAttribute("data-act") === "city-menu") {
      if (!popmenu.hidden && menuOpener === act) closeMenu(true); else { closeMenu(false); openCityMenu(act); }
      return;
    }
    if (act && act.getAttribute("data-act") === "ics") { downloadIcs(D.events.filter(function (x) { return x.id === "lowtide-weekend"; })[0]); return; }
    if (act && act.getAttribute("data-act") === "set-menu") {
      var s = state.sets.filter(function (x) { return x.id === act.getAttribute("data-id"); })[0];
      if (!popmenu.hidden && menuOpener === act) closeMenu(true); else { closeMenu(false); openSetMenu(act, s); }
      return;
    }
    if (act && act.getAttribute("data-act") === "sel-toggle") { toggleSel(+act.getAttribute("data-i")); return; }
    if (sel && !act && !e.target.closest("button, .artist-link")) {
      var r = e.target.closest("[data-row], [data-set-row]");
      if (r) { e.preventDefault(); toggleSel(rowKey(r)); return; }
    }
    if (act && currentSet) {
      var i = +act.getAttribute("data-i");
      var a = act.getAttribute("data-act");
      if (a === "row-menu") { if (!popmenu.hidden && menuOpener === act) closeMenu(true); else { closeMenu(false); openRowMenu(act, currentSet, i); } }
      else if (a === "save") openSaveDialog(currentSet, act);
      return;
    }
    // Primary click on a row's empty space or artwork: normally Roon's play menu or release page.
    var row = e.target.closest("[data-row]");
    if (row && !e.target.closest("button, a")) toast(INERT_MSG);
  });

  /* ---------- Clicks shared across screens ---------- */
  // An event row other than Lowtide Weekend still opens Lowtide Weekend, and says so.
  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("[data-event-only]")) toast(EVENT_ONLY_MSG);
  });
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-inert], .skip-link");
    if (!el) return;
    e.preventDefault();
    if (el.classList.contains("skip-link")) { main.focus(); return; }
    // A greyed menu item shows the toast and leaves its menu open (21 Dec).
    toast(ROADMAP_MSG[el.getAttribute("data-toast")] || INERT_MSG);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (!popmenu.hidden) { closeMenu(true); return; }
    if (sel && !document.querySelector("dialog[open]")) { endSel(); return; }
    closeDrawer(true);
  });

  /* ---------- How to use this demo: opens once per browser tab, reopened from the footer ---------- */
  var helpDlg = document.createElement("dialog");
  helpDlg.className = "dialog help-dialog";
  helpDlg.setAttribute("aria-labelledby", "help-title");
  helpDlg.innerHTML =
    '<form method="dialog">' +
      '<h2 id="help-title" class="dialog-title">How to use this demo</h2>' +
      '<div class="help-lines">' +
        "<p>Start with New Set: click Load sample, then Create set.</p>" +
        "<p>Sets and Events are fully clickable.</p>" +
        "<p>Other sidebar items are shown for context.</p>" +
        "<p>Right-click (or touch and hold) a track or set to enable selection.</p>" +
        '<p>Click (or tap) <span class="help-dots" role="img" aria-label="More options">' + icon("dots", "icon-sm") + "</span> on any row to open its menu.</p>" +
        "<p>Nothing is saved; reload to start over.</p>" +
        "<p>All sample data is fictional.</p>" +
      "</div>" +
      '<div class="dialog-actions"><button class="btn btn-primary" value="close">Done</button></div>' +
    "</form>";
  document.body.appendChild(helpDlg);
  var helpOpener = null;
  function openHelp(opener) {
    if (helpDlg.open) return;
    closeMenu(false);
    helpOpener = opener || null;
    helpDlg.showModal();
    helpDlg.querySelector("button").focus();
  }
  helpDlg.addEventListener("close", function () {
    // Opened from the footer link: focus goes back to it.  Opened on first load: focus goes to the start of the page.
    // Deferred one tick so it runs after the browser's own focus restore.
    var opener = helpOpener;
    helpOpener = null;
    setTimeout(function () {
      if (opener && document.contains(opener)) opener.focus();
      else main.focus({ preventScroll: true });
    }, 0);
  });
  // A click on the backdrop (outside the dialog's box) closes it too.
  helpDlg.addEventListener("click", function (e) {
    if (e.target !== helpDlg) return;
    var r = helpDlg.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) helpDlg.close();
  });
  footer.addEventListener("click", function (e) {
    var a = e.target.closest("[data-help]");
    if (!a) return;
    e.preventDefault();
    openHelp(a);
  });

  route();

  var HELP_KEY = "sts-help-seen";
  var helpSeen = false;
  try { helpSeen = sessionStorage.getItem(HELP_KEY) === "1"; sessionStorage.setItem(HELP_KEY, "1"); } catch (err) { /* storage blocked: show it anyway */ }
  if (!helpSeen) openHelp();
})();
