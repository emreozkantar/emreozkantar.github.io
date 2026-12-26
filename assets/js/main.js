(function () {
  "use strict";

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var dataEl = document.getElementById("site-data");
  var DATA = dataEl ? JSON.parse(dataEl.textContent) : null;
  if (DATA && DATA.projects) DATA.projects = DATA.projects.filter(Boolean);

  function ymd(d) {
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- Themes: one set for the whole site (nav button and the terminal's theme command) ---------- */
  var THEMES = ["blue", "orange", "retro", "light"], THEME_NAMES = { blue: "blue", orange: "orange", retro: "retro", light: "day" };
  var THEME_META = { blue: "#001b33", orange: "#1a0c03", retro: "#03120b", light: "#f4f7fb" };
  var Theme = {
    list: THEMES, names: THEME_NAMES,
    get: function () { var t = document.documentElement.getAttribute("data-theme"); return THEMES.indexOf(t) >= 0 ? t : "blue"; },
    parse: function (w) { w = (w || "").trim().toLowerCase(); if (w === "day" || w === "light") return "light"; if (w === "dark" || w === "night") return "blue"; return THEMES.indexOf(w) >= 0 ? w : null; },
    label: function () {
      var t = Theme.get(), b = document.getElementById("theme-toggle"), n = document.getElementById("theme-name");
      if (n) n.textContent = THEME_NAMES[t];
      if (b) b.setAttribute("aria-label", "Theme: " + THEME_NAMES[t] + ". Change theme");
    },
    set: function (t, from, el) {
      var root = document.documentElement, cur = Theme.get();
      if (THEMES.indexOf(t) < 0) t = THEMES[(THEMES.indexOf(cur) + 1) % THEMES.length];
      try { localStorage.setItem("emre-theme", t); } catch (e) {}
      if (t === cur) return t;
      if (el && el.getBoundingClientRect) {
        var r = el.getBoundingClientRect();
        root.style.setProperty("--tx", Math.round(r.left + r.width / 2) + "px");
        root.style.setProperty("--ty", Math.round(r.top + r.height / 2) + "px");
      }
      var apply = function () {
        root.setAttribute("data-theme", t);
        var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", THEME_META[t]);
        Theme.label();
      };
      if (document.startViewTransition && !reduceMotion) document.startViewTransition(apply);
      else { root.classList.add("theme-fade"); apply(); setTimeout(function () { root.classList.remove("theme-fade"); }, 600); }
      try { document.dispatchEvent(new CustomEvent("emre-theme", { detail: { theme: t, from: from || "" } })); } catch (e) {}
      return t;
    }
  };
  (function () {
    Theme.label();
    var b = document.getElementById("theme-toggle");
    if (b) b.addEventListener("click", function () { Theme.set(null, "nav", b); });
    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-color-scheme: light)"), follow = function (e) {
        var saved = null; try { saved = localStorage.getItem("emre-theme"); } catch (x) {}
        if (!saved) { document.documentElement.setAttribute("data-theme", e.matches ? "light" : "blue"); Theme.label(); }
      };
      if (mq.addEventListener) mq.addEventListener("change", follow); else if (mq.addListener) mq.addListener(follow);
    }
  })();

  /* ---------- Typed line in the hero ---------- */
  var typed = document.getElementById("typed");
  if (typed && !reduceMotion) {
    var lines = [
      "I build real projects, not just homework.",
      "I write down one thing I learn every day.",
      "Python, Java, C and ARM assembly.",
      "Try the terminal below. It has games.",
      "Press / to search the whole site.",
      "Mav Up! ⭐"
    ];
    var li = 0, ci = lines[0].length, deleting = true;
    (function tick() {
      var line = lines[li];
      typed.textContent = line.slice(0, ci);
      var wait = deleting ? 28 : 55;
      if (deleting) {
        ci--;
        if (ci < 0) { deleting = false; li = (li + 1) % lines.length; ci = 0; wait = 300; }
      } else {
        ci++;
        if (ci > lines[li].length) { deleting = true; wait = 2200; }
      }
      setTimeout(tick, wait);
    })();
  }

  /* ---------- Confetti ("Mav Up!") ---------- */
  function goMavs() {
    if (!reduceMotion) {
      var colors = ["#0064B1", "#F58025", "#7BAFD4", "#ffffff"];
      for (var i = 0; i < 90; i++) {
        var c = document.createElement("i");
        c.className = "confetti";
        c.style.left = Math.random() * 100 + "vw";
        c.style.background = colors[i % colors.length];
        c.style.animationDuration = 1.6 + Math.random() * 1.8 + "s";
        c.style.animationDelay = Math.random() * 0.4 + "s";
        document.body.appendChild(c);
        setTimeout(c.remove.bind(c), 4200);
      }
    }
    var t = document.createElement("div");
    t.className = "toast";
    t.textContent = "MAV UP! 🧡💙";
    document.body.appendChild(t);
    setTimeout(t.remove.bind(t), 2200);
  }
  var mavsBtn = document.getElementById("mavs");
  if (mavsBtn) {
    mavsBtn.addEventListener("click", function () {
      mavsBtn.classList.remove("spin");
      void mavsBtn.offsetWidth;
      mavsBtn.classList.add("spin");
      goMavs();
      setTimeout(function () { award("mavs"); }, 600);
    });
  }
  var konami = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65], kpos = 0;
  document.addEventListener("keydown", function (e) {
    kpos = e.keyCode === konami[kpos] ? kpos + 1 : 0;
    if (kpos === konami.length) { kpos = 0; goMavs(); if (typeof award === "function") award("konami"); }
  });

  /* ---------- Saved progress (this browser only) ---------- */
  function store(key, val) {
    try {
      if (val === undefined) return JSON.parse(localStorage.getItem(key));
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) { return null; }
  }
  var INDEX = [];
  try { INDEX = JSON.parse(document.getElementById("site-index").textContent) || []; } catch (e) {}
  var path = location.pathname.replace(/index\.html$/, "");

  var toastBox = document.createElement("div");
  toastBox.className = "toasts"; toastBox.setAttribute("aria-live", "polite");
  document.body.appendChild(toastBox);
  function note(html, ms) {
    var t = document.createElement("div");
    t.className = "note-toast"; t.innerHTML = html;
    toastBox.appendChild(t);
    setTimeout(function () { t.classList.add("out"); setTimeout(t.remove.bind(t), 400); }, ms || 3200);
  }

  /* ---------- Badges ---------- */
  var BADGES = [
    ["hello", "👋", "Hello, world", "Run your first command in the terminal."],
    ["explorer", "🧭", "Explorer", "Visit the blog and a project page."],
    ["reader", "📖", "Bookworm", "Read 3 posts or notes to the end."],
    ["byte", "🧠", "Byte-sized", "Answer a daily byte."],
    ["byte3", "🔥", "On fire", "Answer the daily byte 3 days in a row."],
    ["snake", "🐍", "Snake charmer", "Play snake in the terminal."],
    ["snake10", "🏅", "Snake master", "Score 10 or more in snake."],
    ["matrix", "🕶️", "Red pill", "Run the matrix."],
    ["secret", "🗝️", "Secret keeper", "Find the secret file. Try ls."],
    ["hire", "🤝", "Recruiter mode", "Try sudo hire emre."],
    ["konami", "🎮", "Old school", "↑ ↑ ↓ ↓ ← → ← → B A"],
    ["mavs", "🧡", "Mav spirit", "Click the horseshoe at the bottom."],
    ["search", "🔎", "Seeker", "Open search. Press / anywhere."],
    ["regular", "📅", "Regular", "Visit on 3 different days."]
  ];
  function badgeState() { return store("emre-badges") || {}; }
  function badgeCount() { var s = badgeState(); return BADGES.filter(function (b) { return s[b[0]]; }).length; }
  var countEl = document.getElementById("badge-count");
  function showCount() { if (countEl) countEl.textContent = badgeCount(); }
  function award(id) {
    var s = badgeState(); if (s[id]) return;
    var b = BADGES.filter(function (x) { return x[0] === id; })[0]; if (!b) return;
    s[id] = Date.now(); store("emre-badges", s); showCount();
    if (!store("emre-badges")) return;
    note('<span class="nt-icon">' + b[1] + '</span><span><small>Badge unlocked</small>' + esc(b[2]) + "</span>");
    if (countEl) { countEl.parentNode.classList.remove("bump"); void countEl.offsetWidth; countEl.parentNode.classList.add("bump"); }
    if (badgeCount() === BADGES.length) setTimeout(function () { note('<span class="nt-icon">🏆</span><span><small>You did it</small>Every badge. Mav Up!</span>', 4200); goMavs(); }, 900);
  }
  showCount();

  /* ---------- Modals (search, badges) ---------- */
  var lastFocus = null;
  function openModal(m) {
    if (!m) return;
    lastFocus = document.activeElement;
    m.hidden = false; document.body.classList.add("modal-open");
    requestAnimationFrame(function () { m.classList.add("open"); });
  }
  function closeModal(m) {
    if (!m || m.hidden) return;
    m.classList.remove("open"); document.body.classList.remove("modal-open");
    setTimeout(function () { m.hidden = true; }, reduceMotion ? 0 : 180);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  Array.prototype.forEach.call(document.querySelectorAll(".modal"), function (m) {
    m.addEventListener("click", function (e) { if (e.target === m || e.target.closest("[data-close]")) closeModal(m); });
  });

  var badgeModal = document.getElementById("badge-modal");
  function openBadges() {
    var list = document.getElementById("badge-list"), s = badgeState(), n = badgeCount();
    if (list) list.innerHTML = BADGES.map(function (b) {
      var got = !!s[b[0]];
      return '<li class="' + (got ? "got" : "locked") + '"><span class="bi">' + (got ? b[1] : "🔒") + "</span><span><b>" + esc(b[2]) + "</b><small>" + esc(b[3]) + "</small></span></li>";
    }).join("");
    var sub = document.getElementById("badge-sub");
    if (sub) sub.innerHTML = "<b>" + n + " of " + BADGES.length + "</b> unlocked. " + (n === BADGES.length ? "You found everything. Thank you for playing!" : "Explore the site to find the rest. They stay in this browser only.");
    openModal(badgeModal);
    setTimeout(function () { var x = badgeModal.querySelector(".modal-x"); if (x) x.focus(); }, 30);
  }
  var ob = document.getElementById("open-badges"); if (ob) ob.addEventListener("click", openBadges);

  /* ---------- Visits, "explorer" and the welcome-back note ---------- */
  var visits = store("emre-visits") || { days: [], last: null, prev: null };
  var firstInSession = false;
  try { firstInSession = !sessionStorage.getItem("emre-session"); sessionStorage.setItem("emre-session", "1"); } catch (e) {}
  if (firstInSession) { visits.prev = visits.last; visits.last = new Date().toISOString(); }
  var todayKey = ymd(new Date());
  if (visits.days.indexOf(todayKey) === -1) visits.days.push(todayKey);
  visits.days = visits.days.slice(-30);
  if (/^\/blog\//.test(path)) visits.blog = 1;
  if (/^\/projects\/[^/]+\//.test(path)) visits.project = 1;
  store("emre-visits", visits);
  if (visits.days.length >= 3) award("regular");
  if (visits.blog && visits.project) award("explorer");

  (function welcome() {
    var main = document.getElementById("main"); if (!main || !visits.prev) return;
    try { if (sessionStorage.getItem("emre-welcome-closed")) return; } catch (e) {}
    var since = new Date(visits.prev);
    var fresh = INDEX.filter(function (x) { return x.date && new Date(x.date) > since; })
      .sort(function (a, b) { return new Date(b.date) - new Date(a.date); });
    var bs = store("emre-byte"), byteWaiting = bs && bs.last && bs.last !== todayKey;
    if (!fresh.length && !byteWaiting) return;
    var html = '<p><b>Welcome back!</b> ';
    if (fresh.length) {
      html += fresh.length + " new " + (fresh.length === 1 ? "thing" : "things") + " since your last visit:</p><ul>" +
        fresh.slice(0, 3).map(function (x) { return '<li><a href="' + esc(x.url) + '">' + esc(x.title) + '</a> <small>' + (x.k === "note" ? "build note" : "daily post") + "</small></li>"; }).join("") + "</ul>";
      if (fresh.length > 3) html += '<p><a href="/blog/">See everything →</a></p>';
    } else html += "Nothing new to read yet, but there is a fresh question.</p>";
    if (byteWaiting) html += '<p class="wb-byte">🧠 Today\'s <a href="/#byte">daily byte</a> is waiting' + (bs.streak > 1 ? " (keep your " + bs.streak + "-day streak)" : "") + ".</p>";
    var box = document.createElement("aside");
    box.className = "welcome"; box.innerHTML = html + '<button type="button" class="modal-x" aria-label="Close">✕</button>';
    box.querySelector("button").addEventListener("click", function () {
      box.classList.add("out"); setTimeout(box.remove.bind(box), 300);
      try { sessionStorage.setItem("emre-welcome-closed", "1"); } catch (e) {}
    });
    main.insertBefore(box, main.firstChild);
  })();

  /* ---------- Reading progress + "read" marks ---------- */
  var readList = store("emre-read") || [];
  function markLinks() {
    Array.prototype.forEach.call(document.querySelectorAll(".post-list a, .timeline a, .pager a"), function (a) {
      var u = a.getAttribute("href"); if (u && readList.indexOf(u.replace(/^https?:\/\/[^/]+/, "")) !== -1) a.classList.add("read");
    });
  }
  markLinks();
  var bar = document.getElementById("read-progress"), article = document.querySelector(".article");
  if (bar && article) {
    var marked = readList.indexOf(path) !== -1, rt = false;
    var update = function () {
      rt = false;
      var r = article.getBoundingClientRect(), vh = window.innerHeight || 1;
      var p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / Math.max(1, r.height)));
      bar.style.transform = "scaleX(" + p.toFixed(3) + ")";
      if (p > 0.95 && !marked) {
        marked = true; readList.push(path); store("emre-read", readList.slice(-200));
        if (readList.length >= 3) award("reader");
      }
    };
    window.addEventListener("scroll", function () { if (!rt) { rt = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* ---------- Daily byte ---------- */
  var BYTES = (DATA && DATA.bytes) || null;
  function dayNum(d) { return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }
  function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  var Byte = BYTES && BYTES.length ? {
    today: function () {
      var n = dayNum(new Date()), i = ((n - 20801) % BYTES.length + BYTES.length) % BYTES.length, q = BYTES[i], r = rng(n * 31 + 7);
      var order = q.options.map(function (_, k) { return k; });
      for (var k = order.length - 1; k > 0; k--) { var j = Math.floor(r() * (k + 1)), t = order[k]; order[k] = order[j]; order[j] = t; }
      return { day: ymd(new Date()), num: n - 20800, lang: q.lang, code: q.code, why: q.why,
        options: order.map(function (k) { return q.options[k]; }), answer: order.indexOf(q.answer) };
    },
    state: function () { return store("emre-byte") || { last: null, pick: null, streak: 0, best: 0, total: 0, right: 0 }; },
    done: function () { return Byte.state().last === ymd(new Date()); },
    submit: function (pick) {
      var q = Byte.today(), s = Byte.state();
      if (s.last === q.day) return { q: q, s: s, again: true };
      var y = new Date(); y.setDate(y.getDate() - 1);
      s.streak = s.last === ymd(y) ? s.streak + 1 : 1;
      s.best = Math.max(s.best || 0, s.streak); s.total = (s.total || 0) + 1;
      if (pick === q.answer) s.right = (s.right || 0) + 1;
      s.last = q.day; s.pick = pick; s.ok = pick === q.answer;
      store("emre-byte", s);
      award("byte"); if (s.streak >= 3) award("byte3");
      renderByte();
      return { q: q, s: s };
    },
    share: function () {
      var q = Byte.today(), s = Byte.state();
      return "Emre's daily byte #" + q.num + ": " + (s.ok ? "🟩 got it" : "🟥 missed it") + (s.streak > 1 ? ", " + s.streak + "-day streak 🔥" : "") + "\n" + location.origin + "/#byte";
    }
  } : null;
  var L = "ABCD";
  var byteBox = document.getElementById("byte-box"), clockT = null;
  function renderByte() {
    if (!byteBox || !Byte) return;
    var q = Byte.today(), s = Byte.state(), done = s.last === q.day;
    var html = '<div class="byte-head"><span class="byte-lang">' + esc(q.lang) + '</span><span class="dim">Byte #' + q.num + '</span>' +
      (s.streak ? '<span class="byte-streak" title="Days in a row">🔥 ' + s.streak + "</span>" : "") + "</div>" +
      '<pre class="byte-code"><code>' + esc(q.code) + "</code></pre>" +
      '<p class="byte-q">' + (q.lang === "CS" ? "Pick the right answer." : "What does it print?") + "</p>" +
      '<div class="byte-opts" role="group" aria-label="Answers">' + q.options.map(function (o, i) {
        var cls = done ? (i === q.answer ? " right" : i === s.pick ? " wrong" : " off") : "";
        return '<button type="button" class="byte-opt' + cls + '" data-i="' + i + '"' + (done ? " disabled" : "") + "><b>" + L[i] + "</b><code>" + esc(o) + "</code></button>";
      }).join("") + "</div>";
    if (done) {
      html += '<div class="byte-result ' + (s.ok ? "ok" : "no") + '"><p class="big">' + (s.ok ? "Correct! 🎉" : "Not quite. It's " + L[q.answer] + ".") + "</p>" +
        "<p>" + esc(q.why) + "</p>" +
        '<p class="dim">You got ' + (s.right || 0) + " of " + (s.total || 0) + " right · best streak " + (s.best || 0) + "</p>" +
        '<div class="byte-actions"><button type="button" class="chip" id="byte-share">Share my result</button></div>' +
        '<p class="byte-next">Next byte in <span id="byte-clock">--:--:--</span></p></div>';
    }
    byteBox.innerHTML = html;
    var sum = document.getElementById("byte-sum-state");
    if (sum) { sum.className = "bf-state " + (done ? (s.ok ? "ok" : "") : "new"); sum.textContent = done ? (s.ok ? "solved ✓" : "answered") + (s.streak > 1 ? " · 🔥 " + s.streak : "") : "new today · " + q.lang; }
    if (done) tickClock();
  }
  function tickClock() {
    clearTimeout(clockT);
    var el = document.getElementById("byte-clock"); if (!el) return;
    var now = new Date(), next = new Date(now); next.setHours(24, 0, 0, 0);
    var sec = Math.max(0, Math.floor((next - now) / 1000));
    if (sec === 0) return renderByte();
    el.textContent = [Math.floor(sec / 3600), Math.floor(sec / 60) % 60, sec % 60].map(function (n) { return String(n).padStart(2, "0"); }).join(":");
    clockT = setTimeout(tickClock, 1000);
  }
  var byteFold = document.getElementById("byte-fold");
  function openByteFromHash() { if (byteFold && location.hash === "#byte") byteFold.open = true; }
  openByteFromHash(); window.addEventListener("hashchange", openByteFromHash);
  document.addEventListener("click", function (e) { var a = e.target.closest && e.target.closest('a[href$="#byte"]'); if (a && byteFold) byteFold.open = true; });
  if (byteBox && Byte) {
    renderByte();
    byteBox.addEventListener("click", function (e) {
      var b = e.target.closest(".byte-opt");
      if (b && !b.disabled) {
        var res = Byte.submit(+b.getAttribute("data-i"));
        if (res.s.ok && !reduceMotion) { var r = byteBox.querySelector(".byte-opt.right"); if (r) r.classList.add("pop"); }
        if (res.s.ok && res.s.streak >= 3) goMavs();
        return;
      }
      if (e.target.closest("#byte-share")) {
        var text = Byte.share(), btn = e.target.closest("#byte-share");
        if (navigator.share) navigator.share({ text: text }).catch(function () {});
        else if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { btn.textContent = "Copied ✓"; });
      }
    });
  }

  /* ---------- Search (press / or Ctrl K) ---------- */
  var sModal = document.getElementById("search-modal"), sInput = document.getElementById("search-input"), sList = document.getElementById("search-results");
  var sel = 0, shown = [];
  function runOnHome(cmd) {
    if (window.__runCmd) { closeModal(sModal); window.__runCmd(cmd); return; }
    try { sessionStorage.setItem("emre-run", cmd); } catch (e) {}
    location.href = "/#play";
  }
  var ACTIONS = [
    { k: "action", title: "Play snake", desc: "In the terminal on the home page", go: function () { runOnHome("snake"); } },
    { k: "action", title: "Today's daily byte", desc: "One small coding question", url: "/#byte" },
    { k: "action", title: "Open the terminal", desc: "Type help to start", url: "/#play" },
    { k: "action", title: "My badges", desc: "See what you unlocked", go: function () { closeModal(sModal); setTimeout(openBadges, reduceMotion ? 0 : 200); } },
    { k: "action", title: "Surprise me", desc: "Open a random post or note", go: function () {
      var list = INDEX.filter(function (x) { return x.k === "post" || x.k === "note"; });
      if (list.length) location.href = list[Math.floor(Math.random() * list.length)].url;
    } },
    { k: "action", title: "Copy my email", desc: "For school or work", go: function () {
      var m = document.querySelector('a[href^="mailto:"]'); if (!m || !navigator.clipboard) return;
      navigator.clipboard.writeText(m.getAttribute("href").slice(7)).then(function () { closeModal(sModal); note('<span class="nt-icon">✉️</span><span><small>Copied</small>Email address</span>'); });
    } },
    { k: "action", title: "Mav Up!", desc: "School spirit", go: function () { closeModal(sModal); goMavs(); } }
  ];
  var KIND = { post: "Daily post", note: "Build note", project: "Project", page: "Page", action: "Do" };
  function fmt(d) { return d ? new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : ""; }
  function search(qs) {
    var q = qs.trim().toLowerCase();
    if (!q) {
      var recent = INDEX.filter(function (x) { return x.date; }).sort(function (a, b) { return new Date(b.date) - new Date(a.date); }).slice(0, 4);
      return ACTIONS.slice(0, 4).concat(recent);
    }
    var words = q.split(/\s+/);
    return ACTIONS.concat(INDEX).map(function (x) {
      var t = x.title.toLowerCase(), d = (x.desc || "").toLowerCase(), sc = 0;
      for (var i = 0; i < words.length; i++) {
        var w = words[i];
        if (t.indexOf(w) === 0) sc += 6; else if (t.indexOf(" " + w) !== -1) sc += 4; else if (t.indexOf(w) !== -1) sc += 2;
        else if (d.indexOf(w) !== -1) sc += 1; else return null;
      }
      return { x: x, sc: sc + (x.k === "action" ? 0.5 : 0) };
    }).filter(Boolean).sort(function (a, b) { return b.sc - a.sc; }).slice(0, 8).map(function (r) { return r.x; });
  }
  function drawResults() {
    shown = search(sInput.value); sel = Math.min(sel, Math.max(0, shown.length - 1));
    sList.innerHTML = shown.length ? shown.map(function (x, i) {
      return '<li role="option" id="sr-' + i + '" data-i="' + i + '"' + (i === sel ? ' class="on" aria-selected="true"' : "") + '><span class="sk sk-' + x.k + '">' + KIND[x.k] + "</span><span class=\"st\">" + esc(x.title) +
        "<small>" + esc(x.date ? fmt(x.date) + (x.desc ? " · " + x.desc : "") : (x.desc || "")) + "</small></span></li>";
    }).join("") : '<li class="empty">Nothing found. Try "snake", "grades" or "java".</li>';
    if (shown.length) sInput.setAttribute("aria-activedescendant", "sr-" + sel); else sInput.removeAttribute("aria-activedescendant");
  }
  function showSel() { var on = sList.querySelector && sList.querySelector(".on"); if (on && on.scrollIntoView) on.scrollIntoView({ block: "nearest" }); }
  function choose(i) {
    var x = shown[i]; if (!x) return;
    if (x.go) return x.go();
    closeModal(sModal);
    if (x.url.indexOf("/#") === 0 && path === "/") { var el = document.getElementById(x.url.slice(2)); if (el) { if (el.id === "byte" && byteFold) byteFold.open = true; el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); return; } }
    location.href = x.url;
  }
  function openSearch() {
    if (!sModal) return;
    sInput.value = ""; sel = 0; drawResults(); openModal(sModal);
    setTimeout(function () { sInput.focus(); }, 30);
    award("search");
  }
  if (sModal) {
    document.getElementById("open-search").addEventListener("click", openSearch);
    sInput.addEventListener("input", function () { sel = 0; drawResults(); });
    sInput.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { sel = Math.min(shown.length - 1, sel + 1); drawResults(); showSel(); e.preventDefault(); }
      else if (e.key === "ArrowUp") { sel = Math.max(0, sel - 1); drawResults(); showSel(); e.preventDefault(); }
      else if (e.key === "Enter") { choose(sel); e.preventDefault(); }
    });
    sList.addEventListener("click", function (e) { var li = e.target.closest("[data-i]"); if (li) choose(+li.getAttribute("data-i")); });
    sList.addEventListener("mousemove", function (e) {
      var li = e.target.closest("[data-i]"); if (!li || +li.getAttribute("data-i") === sel) return;
      sel = +li.getAttribute("data-i"); drawResults();
    });
  }
  document.addEventListener("click", function (e) {
    var r = e.target.closest("[data-run]"); if (r) { e.preventDefault(); runOnHome(r.getAttribute("data-run")); return; }
    if (e.target.closest("[data-search]")) openSearch();
  });
  document.addEventListener("keydown", function (e) {
    var open = document.querySelector(".modal:not([hidden])");
    if (e.key === "Escape" && open) { closeModal(open); return; }
    if (e.key === "Tab" && open) {
      var f = open.querySelectorAll('button, input, a[href]'), first = f[0], last = f[f.length - 1];
      if (f.length && e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
      else if (f.length && !e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
    }
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target.tagName || "")) || e.target.isContentEditable;
    if ((e.key === "k" || e.key === "K") && (e.ctrlKey || e.metaKey)) { e.preventDefault(); if (open === sModal) closeModal(sModal); else openSearch(); }
    else if (e.key === "/" && !typing && !open) { e.preventDefault(); openSearch(); }
  });

  /* ---------- Terminal (type, or tap the chips) ---------- */
  (function () {
    var out = document.getElementById("tw-out"), form = document.getElementById("tw-form"), input = document.getElementById("tw-input");
    var body = document.getElementById("tw-body"), tw = document.getElementById("tw"), fx = document.getElementById("tw-fx"), pad = document.getElementById("tw-pad");
    if (!out || !form || !input) return;
    var D = {}; try { D = JSON.parse(document.getElementById("site-data").textContent); } catch (e) {}
    var projects = (D.projects || []).filter(Boolean), posts = D.posts || [], socials = D.socials || [];
    var hist = [], hpos = 0, busy = false, game = null;

    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
    function scroll() { out.scrollTop = out.scrollHeight; }
    function line(html, cls) { var p = document.createElement("p"); if (cls) p.className = cls; p.innerHTML = html; out.appendChild(p); scroll(); return p; }
    function link(url, text, ext) { return '<a href="' + esc(url) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + esc(text) + "</a>"; }
    function cmdLink(c) { return '<button type="button" class="tw-c" data-cmd="' + esc(c) + '">' + esc(c) + "</button>"; }
    function echo(c) { line('<span class="ps"><span class="u">emre</span>@<span class="h">uta</span>:~$</span> ' + esc(c), "cmd"); }
    function social(name) { for (var i = 0; i < socials.length; i++) if (socials[i].name.toLowerCase().indexOf(name) === 0) return socials[i]; return null; }
    function wait(ms) { return new Promise(function (r) { setTimeout(r, reduceMotion ? 0 : ms); }); }
    function typeLine(text, cls, speed) {
      var p = line("", cls), i = 0;
      return new Promise(function (done) {
        if (reduceMotion) { p.innerHTML = esc(text); scroll(); return done(p); }
        (function t() { p.innerHTML = esc(text.slice(0, ++i)) + '<span class="caret"></span>'; scroll(); if (i < text.length) setTimeout(t, speed || 24); else { p.innerHTML = esc(text); done(p); } })();
      });
    }

    var files = {
      "about.txt": function () { return C.about(); },
      "secret.txt": function () { line("You found it. Mav Up!", "hl"); goMavs(); award("secret"); },
      "todo.txt": function () { line("1. Finish finals"); line("2. Ship my website"); line("3. Sleep (optional)", "dim"); }
    };
    var fortunes = [
      "It works on my machine. That is the first step, not the last.",
      "A test that never fails is not testing anything.",
      "Name things well. Future you is a stranger who reads your code.",
      "Read the error message. All of it. Twice.",
      "There are 10 kinds of people: those who know binary and those who don't.",
      "Commit early, commit often, write messages you can read in a year.",
      "Small tools you actually use beat big tools you never finish.",
      "When stuck, explain the bug to a rubber duck. Or to Claude.",
      "!false. It's funny because it's true."
    ];

    var C = {
      help: function () {
        line("Things you can try:", "hl");
        [["about", "who I am"], ["projects", "what I build"], ["skills", "what I use"], ["til", "what I learned last"], ["blog", "latest posts"], ["gpa", "my GPA"], ["contact", "how to reach me"],
         ["daily", "today's coding question"], ["snake", "play a game"], ["matrix", "follow the white rabbit"], ["fortune", "a random dev thought"], ["coffee", "refuel"], ["theme", "blue, orange, retro or day"], ["badges", "what you unlocked"], ["me", "your stats here"], ["mavs", "school spirit"], ["sudo hire emre", "you know you want to"], ["clear", "clean the screen"]]
          .forEach(function (r) { line(cmdLink(r[0]) + ' <span class="dim">' + esc(r[1]) + "</span>"); });
        line('<span class="dim">Tip: Tab completes, arrow keys bring back old commands. Try ls too.</span>');
      },
      about: function () {
        line(esc(D.name || "Emre"), "hl");
        line(esc((D.major || "") + " · " + (D.school || "")));
        line(esc([D.year, D.college].filter(Boolean).join(" · ")));
        line("I build real projects, chase ideas beyond code, and write down what I learn.");
      },
      whoami: function () { C.about(); },
      projects: function () {
        projects.forEach(function (p, i) {
          var name = p.url ? link(p.url, p.name) : esc(p.name);
          line((i + 1) + ". " + name + ' <span class="tag">' + esc(p.status) + "</span>");
          line('<span class="dim">   ' + esc(p.summary) + "</span>");
        });
        line('<span class="dim">Type</span> open 1 <span class="dim">to open a project blog.</span>');
      },
      open: function (arg) {
        var p = projects[parseInt(arg, 10) - 1] || projects.filter(function (x) { return arg && x.name.toLowerCase().indexOf(arg.toLowerCase()) === 0; })[0];
        if (!p) return line("Which one? Try open 1.", "err");
        if (!p.url) return line(esc(p.name) + " has no blog page yet. Soon.", "dim");
        line("Opening " + esc(p.name) + "...", "ok"); setTimeout(function () { window.location.href = p.url; }, reduceMotion ? 0 : 500);
      },
      skills: function () { (D.skills || []).forEach(function (g) { line('<span class="hl">' + esc(g.group) + "</span>  " + esc(g.items.join(" · "))); }); },
      til: function () {
        var p = posts[0]; if (!p) return line("No posts yet.");
        line(link(p.url, p.title) + ' <span class="dim">' + esc(p.date) + "</span>");
        (p.learned || []).slice(0, 3).forEach(function (l) { line('<span class="ok">+</span> ' + esc(l)); });
      },
      blog: function () { posts.slice(0, 3).forEach(function (p) { line(link(p.url, p.title) + ' <span class="dim">' + esc(p.date) + "</span>"); }); line(link("/blog/", "All posts →")); },
      gpa: async function () {
        var g = parseFloat(D.gpa) || 0, n = 24, f = Math.round(g / 4 * n), p = line("");
        for (var i = 0; i <= f; i++) { p.innerHTML = '[<span class="ok">' + "█".repeat(i) + "</span>" + '<span class="dim">' + "░".repeat(n - i) + "</span>] " + (g * i / f).toFixed(2) + " / 4.00"; await wait(28); }
        line("Honors College, and climbing.", "dim");
      },
      contact: function () {
        socials.forEach(function (s) { var mail = s.url.indexOf("mailto:") === 0; line('<span class="dim">' + esc(s.name) + "</span>  " + link(s.url, mail ? s.url.slice(7) : s.url.replace(/^https?:\/\/(www\.)?/, ""), !mail)); });
      },
      socials: function () { C.contact(); },
      ls: function (arg) {
        if (arg && arg.indexOf("projects") === 0) return C.projects();
        line('<span class="hl">projects/</span>  <span class="hl">blog/</span>  about.txt  todo.txt  secret.txt');
      },
      cat: function (arg) { if (files[arg]) return files[arg](); if (arg === "projects/" || arg === "blog/") return line("cat: " + esc(arg) + " is a folder. Try ls " + esc(arg), "err"); line("cat: " + esc(arg || "") + ": no such file. Try ls.", "err"); },
      cd: function (arg) { if (arg === "blog" || arg === "blog/") { window.location.href = "/blog/"; return; } if (arg === "projects" || arg === "projects/") { window.location.href = "/projects/"; return; } line("You are already home.", "dim"); },
      pwd: function () { line("/home/emre"); },
      date: function () { line(esc(new Date().toString())); },
      echo: function (arg) { line(esc(arg || "")); },
      history: function () { hist.forEach(function (h, i) { line('<span class="dim">' + (i + 1) + "</span>  " + esc(h)); }); },
      clear: function () { out.innerHTML = ""; },
      fortune: function () { line(esc(fortunes[Math.floor(Math.random() * fortunes.length)]), "hl"); },
      mavs: function () {
        line(" __  __     _    __     __    _   _  ____", "art");
        line("|  \\/  |   / \\   \\ \\   / /   | | | ||  _ \\", "art");
        line("| |\\/| |  / _ \\   \\ \\ / /    | | | || |_) |", "art");
        line("| |  | | / ___ \\   \\ V /     | |_| ||  __/", "art");
        line("|_|  |_|/_/   \\_\\   \\_/       \\___/ |_|", "art");
        goMavs();
      },
      coffee: async function () {
        line("    ( (", "art"); line("     ) )", "art"); line("  ........", "art"); line("  |      |]", "art"); line("  \\      /", "art"); line("   `----'", "art");
        var p = line(""), n = 20;
        for (var i = 0; i <= n; i++) { p.innerHTML = "Brewing [" + '<span class="hl">' + "#".repeat(i) + "</span>" + ".".repeat(n - i) + "] " + Math.round(i / n * 100) + "%"; await wait(70); }
        line("Coffee ready. Productivity +20%.", "ok");
      },
      sudo: async function (arg) {
        if (/^hire\s+emre/i.test(arg || "")) {
          await typeLine("[sudo] password for recruiter: ********", "dim", 30);
          await wait(250);
          line("Access granted. Great choice.", "ok"); award("hire");
          var li = social("linkedin"), mail = social("email") || social("school") || social("mail"), gh = social("github");
          if (li) line("→ " + link(li.url, "Connect on LinkedIn", true));
          if (mail) line("→ " + link(mail.url, "Send me an email"));
          if (gh) line("→ " + link(gh.url, "See my code on GitHub", true));
          goMavs();
          return;
        }
        line("Nice try. This incident will be reported to the Mavericks.", "err");
      },
      rm: function () { line("Permission denied. This website is my baby.", "err"); },
      vim: function () { line("You are now stuck in vim forever. Just kidding. Type :q to... oh wait.", "dim"); },
      exit: async function () {
        tw.classList.add("bye"); await wait(900); tw.classList.remove("bye"); line("I tried to leave, but I missed you. Welcome back.", "dim");
      },
      theme: function (arg) {
        var want = null;
        if ((arg || "").trim()) { want = Theme.parse(arg); if (!want) return line("Themes: " + Theme.list.map(function (k) { return cmdLink("theme " + Theme.names[k]); }).join("  ") + '. Just ' + cmdLink("theme") + " goes to the next one.", "err"); }
        if (want && want === Theme.get()) return line("Already on " + Theme.names[want] + ". Try " + Theme.list.filter(function (k) { return k !== want; }).map(function (k) { return cmdLink("theme " + Theme.names[k]); }).join("  "), "dim");
        var t = Theme.set(want, "terminal", tw);
        line("Theme: " + Theme.names[t] + ' <span class="dim">(the whole site changed too)</span>', "ok");
      },
      matrix: async function () {
        if (reduceMotion || !fx.getContext) return line("The Matrix is resting (reduced motion is on).", "dim");
        var r = body.getBoundingClientRect();
        fx.classList.add("on");
        await matrixRain(fx, r.width, r.height, 3200);
        fx.classList.remove("on");
        line("Wake up, Neo... you are on Emre's website.", "ok"); award("matrix");
      },
      snake: function () { startSnake(); award("snake"); }
    };
    C.daily = function () {
      if (!Byte) return line("The daily byte lives on the home page.", "dim");
      var q = Byte.today(), done = Byte.done(), st = Byte.state();
      line("Daily byte #" + q.num + ' <span class="tag">' + esc(q.lang) + "</span>", "hl");
      esc(q.code).split("\n").forEach(function (l) { line('<span class="code">' + (l || " ") + "</span>"); });
      if (done) {
        line("You already answered today: " + (st.ok ? '<span class="ok">correct</span>' : '<span class="err">not quite</span>') + ". The answer is " + L[q.answer] + ". " + esc(q.why), "dim");
        return;
      }
      line(q.options.map(function (o, i) { return cmdLink("answer " + L[i]) + ' <span class="dim">' + esc(o) + "</span>"; }).join("   "));
    };
    C.answer = function (arg) {
      if (!Byte) return line("The daily byte lives on the home page.", "dim");
      var i = L.indexOf((arg || "").trim().toUpperCase().charAt(0));
      if (i < 0 || i >= Byte.today().options.length) return line("Answer with a letter, like " + cmdLink("answer A") + ".", "err");
      var r = Byte.submit(i);
      if (r.again) return line("One answer a day! Come back tomorrow.", "dim");
      if (r.s.ok) line("Correct! 🎉 Streak: " + r.s.streak, "ok"); else line("Not quite. It's " + L[r.q.answer] + ".", "err");
      line(esc(r.q.why), "dim");
    };
    C.badges = function () {
      var s = badgeState();
      line(badgeCount() + " of " + BADGES.length + " badges", "hl");
      BADGES.forEach(function (b) { line((s[b[0]] ? b[1] + " " + esc(b[2]) : '<span class="dim">🔒 ' + esc(b[2]) + " · " + esc(b[3]) + "</span>")); });
    };
    C.me = function () {
      var v = store("emre-visits") || { days: [] }, b = Byte ? Byte.state() : {}, best = +(localStorage.getItem("tw-snake") || 0), r = store("emre-read") || [];
      line("Your stats on this site", "hl");
      line('<span class="dim">days visited</span>   ' + (v.days || []).length);
      line('<span class="dim">badges</span>         ' + badgeCount() + " / " + BADGES.length);
      line('<span class="dim">byte streak</span>    ' + (b.streak || 0) + (b.best ? ' <span class="dim">(best ' + b.best + ")</span>" : ""));
      line('<span class="dim">snake best</span>     ' + best);
      line('<span class="dim">pages read</span>     ' + r.length);
      line('<span class="dim">Saved in your browser only. Nothing is sent anywhere.</span>');
    };
    C.search = function () { openSearch(); };
    C.hire = function () { C.sudo("hire emre"); };
    var names = Object.keys(C).concat(["sudo hire emre", "cat about.txt", "cat secret.txt"]);

    function dist(a, b) {
      var m = [], i, j; for (i = 0; i <= a.length; i++) { m[i] = [i]; } for (j = 0; j <= b.length; j++) m[0][j] = j;
      for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      return m[a.length][b.length];
    }
    async function run(raw) {
      var c = raw.trim(); if (!c) return;
      if (game) return;
      echo(c); hist.push(c); hpos = hist.length;
      var parts = c.split(/\s+/), name = parts[0].toLowerCase(), arg = parts.slice(1).join(" ");
      if (name.charAt(0) === ":") { line("This is not vim, but I like your style.", "dim"); return; }
      var f = C[name];
      if (!f) {
        var best = null, bd = 3; Object.keys(C).forEach(function (k) { var d = dist(name, k); if (d < bd) { bd = d; best = k; } });
        line("command not found: " + esc(name) + (best ? ". Did you mean " + cmdLink(best) + "?" : ". Try " + cmdLink("help") + "."), "err");
        return;
      }
      busy = true; input.disabled = true; award("hello");
      try { await f(arg); } catch (e) { line("Oops, that broke: " + esc(e.message), "err"); }
      busy = false; input.disabled = false;
      if (matchMedia("(hover: hover)").matches) input.focus({ preventScroll: true });
    }

    form.addEventListener("submit", function (e) { e.preventDefault(); if (busy) return; var v = input.value; input.value = ""; run(v); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowUp" && !game) { if (hpos > 0) { hpos--; input.value = hist[hpos]; } e.preventDefault(); }
      else if (e.key === "ArrowDown" && !game) { if (hpos < hist.length - 1) { hpos++; input.value = hist[hpos]; } else { hpos = hist.length; input.value = ""; } e.preventDefault(); }
      else if (e.key === "Tab") {
        var v = input.value.toLowerCase(); if (!v) return;
        var m = names.filter(function (n) { return n.indexOf(v) === 0; });
        if (m.length === 1) { input.value = m[0]; e.preventDefault(); }
        else if (m.length > 1) { line(m.map(cmdLink).join("  "), "dim"); e.preventDefault(); }
      } else if (e.key === "l" && e.ctrlKey) { C.clear(); e.preventDefault(); }
    });
    function clickCmd(e) {
      var b = e.target.closest("[data-cmd]"); if (!b || busy) return;
      if (game) stopSnake();
      run(b.getAttribute("data-cmd"));
    }
    out.addEventListener("click", clickCmd);
    document.getElementById("tw-chips").addEventListener("click", clickCmd);
    body.addEventListener("click", function (e) { if (!e.target.closest("a, button, input") && window.getSelection().toString() === "" && matchMedia("(hover: hover)").matches) input.focus({ preventScroll: true }); });
    document.addEventListener("emre-theme", function (e) { if (started && e.detail && e.detail.from === "nav") line('<span class="dim">Theme: ' + esc(Theme.names[e.detail.theme] || e.detail.theme) + " (from the button up top)</span>"); });
    // Switching into the green (retro) theme starts the matrix by itself, once per switch (never on page load).
    document.addEventListener("emre-theme", function (e) {
      if (!e.detail || e.detail.theme !== "retro" || reduceMotion || game) return;
      setTimeout(function () {
        if (game) return;
        var r = tw.getBoundingClientRect(), seen = r.top < innerHeight * 0.75 && r.bottom > innerHeight * 0.25;
        if (seen) { (function go() { if (busy) return setTimeout(go, 120); run("matrix"); })(); }
        else matrixOverlay();
      }, 650);
    });

    /* --- matrix rain: in the terminal, or over the whole page --- */
    function matrixRain(canvas, w, h, ms) {
      var ctx = canvas.getContext("2d"), dpr = Math.min(window.devicePixelRatio || 1, 2), green = Theme.get() === "retro";
      canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var fs = 14, cols = Math.ceil(w / fs), drops = [], chars = "アカサタナハマヤラワ0123456789EMRE<>/{}MAVS";
      var pal = green ? ["#d6ff5d", "#5dff9b", "#c8ffd9"] : ["#F58025", "#7BAFD4", "#d6e8f6"], fade = green ? "rgba(3,18,11,.18)" : "rgba(2,16,30,.18)";
      for (var i = 0; i < cols; i++) drops[i] = Math.random() * -20;
      var msg = neoLine(canvas.parentNode || body, canvas.id === "matrix-overlay");
      var t0 = performance.now(), stop = false, quit = function () { stop = true; };
      addEventListener("keydown", quit); addEventListener("pointerdown", quit);
      return new Promise(function (done) {
        (function f(now) {
          ctx.fillStyle = fade; ctx.fillRect(0, 0, w, h);
          ctx.font = fs + "px monospace";
          for (var i = 0; i < cols; i++) {
            ctx.fillStyle = Math.random() < 0.06 ? pal[0] : (Math.random() < 0.5 ? pal[1] : pal[2]);
            ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * fs, drops[i] * fs);
            if (drops[i] * fs > h && Math.random() > 0.95) drops[i] = 0;
            drops[i] += 0.5;
          }
          if (!stop && now - t0 < ms) requestAnimationFrame(f);
          else {
            removeEventListener("keydown", quit); removeEventListener("pointerdown", quit); msg.close();
            setTimeout(function () { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); }, 400);
            done();
          }
        })(t0);
      });
    }
    // "Wake up, Neo..." typed out in the middle of the rain, then faded away
    function neoLine(host, fixed) {
      var el = document.createElement("div"), text = "Wake up, Neo...", i = 0, timer = null;
      el.className = "neo-msg" + (fixed ? " fixed" : ""); el.setAttribute("aria-hidden", "true");
      el.innerHTML = '<span class="neo-box"><span class="neo-t"></span><span class="neo-c"></span></span>';
      (fixed ? document.body : host).appendChild(el);
      var t = el.querySelector(".neo-t") || el.children[0];
      requestAnimationFrame(function () { el.classList.add("on"); });
      setTimeout(function () { timer = setInterval(function () { i++; if (t) t.textContent = text.slice(0, i); if (i >= text.length) clearInterval(timer); }, 85); }, 350);
      return { close: function () { clearInterval(timer); el.classList.remove("on"); setTimeout(function () { try { el.remove(); } catch (e) {} }, 500); } };
    }
    function matrixOverlay() {
      if (document.getElementById("matrix-overlay")) return;
      var cv = document.createElement("canvas");
      cv.id = "matrix-overlay"; cv.setAttribute("aria-hidden", "true");
      document.body.appendChild(cv);
      requestAnimationFrame(function () { cv.classList.add("on"); });
      matrixRain(cv, innerWidth, innerHeight, 3200).then(function () {
        cv.classList.remove("on"); setTimeout(function () { cv.remove(); }, 450);
      });
    }

    /* --- snake --- */
    var GW = 22, GH = 12;
    function startSnake() {
      var pre = line("", "snake"), best = +(localStorage.getItem("tw-snake") || 0);
      game = { pre: pre, s: [[6, 6], [5, 6], [4, 6]], d: [1, 0], nd: [1, 0], food: null, score: 0, best: best, t: 0 };
      placeFood(); pad.hidden = false; input.blur(); body.classList.add("gaming");
      line('<span class="dim">Arrow keys or WASD to move, swipe on a phone. Q quits.</span>');
      draw(); game.t = setInterval(tick, 125);
    }
    function placeFood() { do { game.food = [Math.floor(Math.random() * GW), Math.floor(Math.random() * GH)]; } while (game.s.some(function (c) { return c[0] === game.food[0] && c[1] === game.food[1]; })); }
    function draw() {
      var g = game, rows = [];
      rows.push("┌" + "──".repeat(GW) + "┐");
      for (var y = 0; y < GH; y++) {
        var r = "│";
        for (var x = 0; x < GW; x++) {
          var k = g.s.findIndex(function (c) { return c[0] === x && c[1] === y; });
          r += k === 0 ? '<b class="sh">██</b>' : k > 0 ? '<b class="sb">██</b>' : (g.food[0] === x && g.food[1] === y ? '<b class="sf">◆ </b>' : "  ");
        }
        rows.push(r + "│");
      }
      rows.push("└" + "──".repeat(GW) + "┘");
      rows.push('<span class="hl">score ' + g.score + '</span>   best ' + Math.max(g.best, g.score));
      g.pre.innerHTML = rows.join("\n"); scroll();
    }
    function tick() {
      var g = game; g.d = g.nd;
      var h = [g.s[0][0] + g.d[0], g.s[0][1] + g.d[1]];
      if (h[0] < 0 || h[1] < 0 || h[0] >= GW || h[1] >= GH || g.s.some(function (c) { return c[0] === h[0] && c[1] === h[1]; })) return over();
      g.s.unshift(h);
      if (h[0] === g.food[0] && h[1] === g.food[1]) { g.score++; placeFood(); if (g.score % 5 === 0) { clearInterval(g.t); g.t = setInterval(tick, Math.max(60, 125 - g.score * 4)); } } else g.s.pop();
      draw();
    }
    function over() {
      var g = game; stopSnake();
      if (g.score >= 10) award("snake10");
      if (g.score > g.best) { localStorage.setItem("tw-snake", g.score); line("Game over. New best: " + g.score + "!", "ok"); if (g.score >= 10) goMavs(); }
      else line("Game over. Score " + g.score + ". Type " + cmdLink("snake") + " to play again.", "hl");
    }
    function stopSnake() { if (!game) return; clearInterval(game.t); game = null; pad.hidden = true; body.classList.remove("gaming"); }
    function steer(k) {
      if (!game) return false;
      var m = { ArrowUp: [0, -1], w: [0, -1], ArrowDown: [0, 1], s: [0, 1], ArrowLeft: [-1, 0], a: [-1, 0], ArrowRight: [1, 0], d: [1, 0] }[k];
      if (k === "q" || k === "Escape") { var sc = game.score; stopSnake(); line("Quit. Score " + sc + ".", "dim"); return true; }
      if (m && !(m[0] === -game.d[0] && m[1] === -game.d[1])) game.nd = m;
      return !!m;
    }
    document.addEventListener("keydown", function (e) { if (game && steer(e.key.length === 1 ? e.key.toLowerCase() : e.key)) e.preventDefault(); });
    pad.addEventListener("click", function (e) { var b = e.target.closest("[data-k]"); if (b) steer(b.getAttribute("data-k")); });
    var sx = 0, sy = 0;
    body.addEventListener("touchstart", function (e) { if (game) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; } }, { passive: true });
    body.addEventListener("touchend", function (e) {
      if (!game) return; var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
      steer(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "ArrowRight" : "ArrowLeft") : (dy > 0 ? "ArrowDown" : "ArrowUp"));
    }, { passive: true });

    /* --- intro, once the terminal is on screen --- */
    var started = false;
    async function intro() {
      if (started) return; started = true;
      var p = line('<span class="ps"><span class="u">emre</span>@<span class="h">uta</span>:~$</span> ', "cmd"), cmd = "whoami";
      for (var i = 1; i <= cmd.length; i++) { p.innerHTML = '<span class="ps"><span class="u">emre</span>@<span class="h">uta</span>:~$</span> ' + cmd.slice(0, i) + '<span class="caret"></span>'; await wait(90); }
      p.innerHTML = '<span class="ps"><span class="u">emre</span>@<span class="h">uta</span>:~$</span> ' + cmd;
      await wait(200); C.about(); hist.push("whoami"); hpos = 1;
      await wait(300); line('<span class="dim">New here? Type a command and press Enter, or tap one:</span>');
      line(["help", "about", "projects", "snake", "sudo hire emre"].map(cmdLink).join("  "));
      var pending = null; try { pending = sessionStorage.getItem("emre-run"); sessionStorage.removeItem("emre-run"); } catch (e) {}
      if (pending && C[pending.split(" ")[0]]) { await wait(400); run(pending); }
    }
    window.__runCmd = async function (c) {
      tw.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      if (!started) await intro();
      if (game) stopSnake();
      await wait(350); run(c);
    };
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { o.disconnect(); intro(); } }, { threshold: 0.3 }).observe(tw);
    else intro();
  })();

  /* ---------- Learning heatmap + streak ---------- */
  var heat = document.getElementById("heatmap");
  if (heat) {
    var counts = JSON.parse(heat.getAttribute("data-counts") || "{}");
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var weeks = window.innerWidth < 560 ? 16 : 26;
    var start = new Date(today);
    start.setDate(start.getDate() - (weeks - 1) * 7 - start.getDay());
    for (var d = new Date(start); d <= today; d.setDate(d.getDate() + 1)) {
      var key = ymd(d), n = counts[key] || 0;
      var cell = document.createElement("i");
      cell.setAttribute("data-l", n === 0 ? 0 : n === 1 ? 1 : n === 2 ? 2 : n <= 4 ? 3 : 4);
      cell.title = key + ": " + (n ? n + (n > 1 ? " things written" : " thing written") : "nothing written");
      if (key === ymd(today)) cell.className = "today";
      heat.appendChild(cell);
    }
    heat.scrollLeft = heat.scrollWidth;
    var streak = 0, cur = new Date(today);
    if (!counts[ymd(cur)]) cur.setDate(cur.getDate() - 1);
    while (counts[ymd(cur)]) { streak++; cur.setDate(cur.getDate() - 1); }
    var st = document.getElementById("streak");
    if (st) st.textContent = streak;
  }

  /* ---------- Blog filter ---------- */
  var filters = document.getElementById("filters");
  if (filters) {
    var apply = function (tag) {
      Array.prototype.forEach.call(filters.querySelectorAll(".chip"), function (b) {
        b.classList.toggle("active", b.getAttribute("data-tag") === tag);
      });
      Array.prototype.forEach.call(document.querySelectorAll(".day"), function (day) {
        var visible = 0;
        Array.prototype.forEach.call(day.querySelectorAll(".post-item"), function (item) {
          var show = tag === "all" || (" " + item.getAttribute("data-tags") + " ").indexOf(" " + tag + " ") !== -1;
          item.classList.toggle("hidden", !show);
          if (show) visible++;
        });
        day.classList.toggle("hidden", visible === 0);
      });
    };
    filters.addEventListener("click", function (e) {
      var b = e.target.closest(".chip");
      if (!b) return;
      var tag = b.getAttribute("data-tag");
      apply(tag);
      window.history.replaceState(null, "", tag === "all" ? location.pathname : "#" + tag);
    });
    var initial = decodeURIComponent(location.hash.slice(1));
    if (initial && filters.querySelector('[data-tag="' + initial.replace(/"/g, "") + '"]')) apply(initial);
  }

  /* ---------- Motion: reveals, parallax, sticky statement, nav ---------- */
  var root = document.documentElement;
  var nav = document.getElementById("nav");
  var hero = document.getElementById("hero");
  var statement = document.getElementById("statement");
  var stText = document.getElementById("statement-text");
  var words = [];

  if (stText) {
    var raw = stText.textContent.trim().split(/\s+/);
    stText.setAttribute("aria-label", stText.textContent.trim());
    stText.innerHTML = raw.map(function (w) {
      var hl = /^(engineer|real|beyond|learn|internships|research)/i.test(w) ? " hl" : "";
      return "<span class='w" + hl + "' aria-hidden='true'>" + esc(w) + "</span>";
    }).join(" ");
    words = Array.prototype.slice.call(stText.querySelectorAll(".w"));
  }

  if (reduceMotion) {
    document.body.classList.add("no-motion");
    words.forEach(function (w) { w.classList.add("on"); });
  } else {
    document.body.classList.add("js-motion");
  }

  var ticking = false;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    var vh = window.innerHeight || 1;
    if (nav) nav.classList.toggle("scrolled", y > 12);
    if (reduceMotion) return;
    var doc = Math.max(1, document.documentElement.scrollHeight - vh);
    root.style.setProperty("--scroll", (y / doc).toFixed(4));
    if (hero) {
      var h = Math.min(1, Math.max(0, y / (hero.offsetHeight * 1.1 || vh)));
      hero.style.setProperty("--hero", h.toFixed(3));
    }
    if (statement && words.length) {
      var r = statement.getBoundingClientRect();
      var span = Math.max(1, r.height - vh * 0.6);
      var p = Math.min(1, Math.max(0, (vh * 0.55 - r.top) / span));
      var lit = Math.round(p * words.length);
      for (var i = 0; i < words.length; i++) words[i].classList.toggle("on", i < lit);
    }
  }
  function requestTick() {
    if (!ticking) { ticking = true; window.requestAnimationFrame(function () { ticking = false; onScroll(); }); }
  }
  window.addEventListener("scroll", requestTick, { passive: true });
  window.addEventListener("resize", requestTick);
  onScroll();

  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    var groups = [".section", ".card", ".skill-group", ".post-item", ".stats > *", ".day", ".page-head", ".article > header", ".related"];
    groups.forEach(function (sel) {
      var list = document.querySelectorAll(sel);
      Array.prototype.forEach.call(list, function (el) {
        if (el.closest(".hero") || el.classList.contains("reveal")) return;
        var sibs = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
        el.style.setProperty("--i", Math.min(sibs, 6));
        el.classList.add("reveal");
        io.observe(el);
      });
    });
  }
})();
