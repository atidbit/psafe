(function () {
  "use strict";

  var DATA = window.PSAFE_TOOLKIT;
  var KEYS = {
    favorites: "psafe.toolkit.favorites",
    habit: "psafe.toolkit.habit",
    assessments: "psafe.toolkit.assessments",
    a2hs: "psafe.toolkit.a2hsDismissed"
  };

  var state = {
    tab: "coach",
    filter: "all",
    habitOffset: 0,
    checkAnswers: {},
    lastResult: null
  };

  function $(id) {
    return document.getElementById(id);
  }

  function loadJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (err) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function formatDate(iso) {
    var parts = String(iso || "").split("-");
    if (parts.length !== 3) return iso;
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
  }

  function todayISO() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }

  function dayOfYear(date) {
    var start = new Date(date.getFullYear(), 0, 0);
    return Math.floor((date - start) / 86400000);
  }

  function hideToast() {
    var el = $("toast");
    if (!el) return;
    el.hidden = true;
    clearTimeout(toast._t);
  }

  function toast(message) {
    var el = $("toast");
    el.textContent = message;
    el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () {
      el.hidden = true;
    }, 1800);
  }

  function scriptById(id) {
    return DATA.scripts.find(function (s) { return s.id === id; });
  }

  function favorites() {
    var list = loadJSON(KEYS.favorites, []);
    return Array.isArray(list) ? list : [];
  }

  function setFavorites(list) {
    saveJSON(KEYS.favorites, list);
  }

  function habitStore() {
    var store = loadJSON(KEYS.habit, { checkins: [] });
    if (!store || !Array.isArray(store.checkins)) return { checkins: [] };
    return store;
  }

  function assessments() {
    var list = loadJSON(KEYS.assessments, []);
    return Array.isArray(list) ? list : [];
  }

  function setTab(tab) {
    state.tab = tab;
    document.querySelectorAll(".panel").forEach(function (panel) {
      panel.hidden = panel.getAttribute("data-panel") !== tab;
    });
    document.querySelectorAll(".tab").forEach(function (btn) {
      if (btn.getAttribute("data-tab") === tab) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });
    hideToast();
    if (tab === "coach") renderCoach();
    if (tab === "habit") renderHabit();
    if (tab === "check") renderCheck();
    if (history.replaceState) {
      history.replaceState(null, "", "#" + tab);
    } else {
      location.hash = tab;
    }
    window.scrollTo(0, 0);
  }

  function renderPills() {
    var row = $("coach-pills");
    row.innerHTML = "";
    DATA.categories.forEach(function (cat) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pill";
      btn.textContent = cat.label;
      btn.setAttribute("aria-pressed", state.filter === cat.id ? "true" : "false");
      btn.addEventListener("click", function () {
        state.filter = cat.id;
        renderCoach();
      });
      row.appendChild(btn);
    });
  }

  function filteredScripts() {
    var favs = favorites();
    if (state.filter === "all") return DATA.scripts.slice();
    if (state.filter === "favorites") {
      return DATA.scripts.filter(function (s) { return favs.indexOf(s.id) !== -1; });
    }
    return DATA.scripts.filter(function (s) { return s.category === state.filter; });
  }

  function categoryLabel(id) {
    var cat = DATA.categories.find(function (c) { return c.id === id; });
    return cat ? cat.label : id;
  }

  function renderCoach() {
    renderPills();
    var list = filteredScripts();
    var favs = favorites();
    var status = $("coach-status");
    if (state.filter === "favorites") {
      status.textContent = list.length
        ? list.length + " saved script" + (list.length === 1 ? "" : "s")
        : "No favorites yet. Tap Save on a script you want close at hand.";
    } else {
      status.textContent = list.length + " script" + (list.length === 1 ? "" : "s");
    }

    var root = $("coach-list");
    root.innerHTML = "";
    if (!list.length) {
      var empty = document.createElement("p");
      empty.className = "empty";
      empty.textContent = "Nothing in this filter yet.";
      root.appendChild(empty);
      return;
    }

    list.forEach(function (script) {
      var card = document.createElement("article");
      card.className = "card";
      card.id = "script-" + script.id;
      var saved = favs.indexOf(script.id) !== -1;
      card.innerHTML =
        "<h3></h3>" +
        "<p class='meta'></p>" +
        "<p class='situation'></p>" +
        "<div class='block try'><h4>Try saying</h4><p class='try-text'></p></div>" +
        "<div class='block skip'><h4>Skip saying</h4><p class='skip-text'></p></div>" +
        "<div class='block'><h4>Why it helps</h4><p class='why-text'></p></div>" +
        "<div class='card-actions'>" +
        "<button type='button' class='btn copy-btn'>Copy try saying</button>" +
        "<button type='button' class='star-btn fav-btn' aria-pressed='" + (saved ? "true" : "false") + "'>" +
        (saved ? "Saved" : "Save") +
        "</button></div>";
      card.querySelector("h3").textContent = script.title;
      card.querySelector(".meta").textContent = categoryLabel(script.category);
      card.querySelector(".situation").textContent = script.situation;
      card.querySelector(".try-text").textContent = script.trySaying;
      card.querySelector(".skip-text").textContent = script.skipSaying;
      card.querySelector(".why-text").textContent = script.why;
      card.querySelector(".copy-btn").addEventListener("click", function () {
        copyText(script.trySaying);
      });
      card.querySelector(".fav-btn").addEventListener("click", function () {
        toggleFavorite(script.id);
      });
      root.appendChild(card);
    });
  }

  function toggleFavorite(id) {
    var list = favorites();
    var idx = list.indexOf(id);
    if (idx === -1) list.push(id);
    else list.splice(idx, 1);
    setFavorites(list);
    renderCoach();
    toast(idx === -1 ? "Saved to favorites" : "Removed from favorites");
  }

  function copyText(text) {
    function done() { toast("Copied"); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () {
        fallbackCopy(text);
        done();
      });
    } else {
      fallbackCopy(text);
      done();
    }
  }

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    try { document.execCommand("copy"); } catch (err) {}
    document.body.removeChild(area);
  }

  function currentHabit() {
    var habits = DATA.habits;
    var index = (dayOfYear(new Date()) + state.habitOffset) % habits.length;
    if (index < 0) index += habits.length;
    return habits[index];
  }

  function todayCheckin() {
    var today = todayISO();
    return habitStore().checkins.find(function (c) { return c.date === today; }) || null;
  }

  function renderHabit() {
    var habit = currentHabit();
    var checkin = todayCheckin();
    var store = habitStore();
    var root = $("habit-card");
    var dateLabel = new Date().toLocaleDateString(undefined, {
      weekday: "long",
      month: "long",
      day: "numeric"
    });

    root.innerHTML =
      "<article class='card habit-card'>" +
      "<p class='habit-kicker'></p>" +
      "<h3></h3>" +
      "<p class='practice'></p>" +
      "<p class='reflect'><strong>A question to sit with:</strong> <span></span></p>" +
      "<label class='note-label' for='habit-note'>Optional note for yourself</label>" +
      "<textarea id='habit-note' maxlength='400' placeholder='A sentence is enough. This stays on your device.'></textarea>" +
      "<div class='card-actions'>" +
      "<button type='button' class='btn' id='habit-done'></button>" +
      "<button type='button' class='btn btn-secondary' id='habit-another'>Show another card</button>" +
      "</div></article>";

    root.querySelector(".habit-kicker").textContent = dateLabel;
    root.querySelector("h3").textContent = habit.title;
    root.querySelector(".practice").textContent = habit.practice;
    root.querySelector(".reflect span").textContent = habit.reflect;
    var note = $("habit-note");
    if (checkin && checkin.note) note.value = checkin.note;
    var doneBtn = $("habit-done");
    doneBtn.textContent = checkin ? "Checked in today" : "Done today";
    doneBtn.disabled = false;
    doneBtn.addEventListener("click", function () {
      saveHabitCheckin(habit, note.value.trim());
    });
    $("habit-another").addEventListener("click", function () {
      state.habitOffset += 1;
      renderHabit();
    });

    var uniqueDays = {};
    store.checkins.forEach(function (c) { uniqueDays[c.date] = true; });
    var count = Object.keys(uniqueDays).length;
    var history = $("habit-history");
    var recent = store.checkins.slice().sort(function (a, b) {
      return a.date < b.date ? 1 : -1;
    }).slice(0, 8);

    history.innerHTML =
      "<h3>Your local check-ins</h3>" +
      "<div class='stat-row'>" +
      "<div class='stat'><strong>" + count + "</strong> day" + (count === 1 ? "" : "s") + " checked in</div>" +
      "<div class='stat'><strong>" + (checkin ? "Yes" : "Not yet") + "</strong> today</div>" +
      "</div>" +
      "<p class='lede'>This is a private record, not a score. Missing a day does not erase the days you showed up.</p>" +
      "<ul class='history-list' id='habit-history-list'></ul>";

    var ul = $("habit-history-list");
    if (!recent.length) {
      var li = document.createElement("li");
      li.className = "empty";
      li.textContent = "No check-ins yet. When you try a habit, tap Done today.";
      ul.appendChild(li);
    } else {
      recent.forEach(function (item) {
        var li = document.createElement("li");
        var title = document.createElement("strong");
        title.textContent = formatDate(item.date) + " · " + item.title;
        li.appendChild(title);
        if (item.note) {
          var p = document.createElement("p");
          p.textContent = item.note;
          li.appendChild(p);
        }
        ul.appendChild(li);
      });
    }
  }

  function saveHabitCheckin(habit, note) {
    var store = habitStore();
    var today = todayISO();
    store.checkins = store.checkins.filter(function (c) { return c.date !== today; });
    store.checkins.push({
      date: today,
      habitId: habit.id,
      title: habit.title,
      note: note || ""
    });
    saveJSON(KEYS.habit, store);
    renderHabit();
    toast("Checked in for today");
  }

  function renderCheck() {
    var root = $("check-root");
    if (state.lastResult) {
      renderCheckResult(state.lastResult);
      return;
    }

    var html = "<p class='disclaimer'>Answer for yourself as a team lead. There are no right scores. Use this to notice where a small next step might help.</p>";
    DATA.assessment.items.forEach(function (item, index) {
      html += "<article class='card q-card' data-qid='" + item.id + "'>" +
        "<p class='meta'>Item " + (index + 1) + " of " + DATA.assessment.items.length + " · " + item.dimension + "</p>" +
        "<p class='prompt'></p>" +
        "<div class='scale' role='group' aria-label='" + item.dimension + "'></div>" +
        "<p class='scale-legend'><span>Rarely</span><span>Almost always</span></p>" +
        "</article>";
    });
    html += "<div class='card-actions'><button type='button' class='btn' id='check-submit'>See my reflection</button></div>";
    html += "<div id='check-history'></div>";
    root.innerHTML = html;

    DATA.assessment.items.forEach(function (item) {
      var card = root.querySelector("[data-qid='" + item.id + "']");
      card.querySelector(".prompt").textContent = item.prompt;
      var scale = card.querySelector(".scale");
      DATA.assessment.scale.forEach(function (opt) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "scale-btn";
        btn.textContent = String(opt.value);
        btn.setAttribute("aria-label", opt.label);
        btn.setAttribute("aria-pressed", state.checkAnswers[item.id] === opt.value ? "true" : "false");
        btn.title = opt.label;
        btn.addEventListener("click", function () {
          state.checkAnswers[item.id] = opt.value;
          scale.querySelectorAll(".scale-btn").forEach(function (b) {
            b.setAttribute("aria-pressed", "false");
          });
          btn.setAttribute("aria-pressed", "true");
        });
        scale.appendChild(btn);
      });
    });

    $("check-submit").addEventListener("click", submitCheck);
    renderCheckHistory();
  }

  function submitCheck() {
    var missing = DATA.assessment.items.filter(function (item) {
      return !state.checkAnswers[item.id];
    });
    if (missing.length) {
      toast("Please answer all 8 items");
      var first = document.querySelector("[data-qid='" + missing[0].id + "']");
      if (first) first.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    var dims = DATA.assessment.items.map(function (item) {
      return {
        id: item.id,
        dimension: item.dimension,
        score: state.checkAnswers[item.id],
        coachId: item.coachId
      };
    });
    var total = dims.reduce(function (sum, d) { return sum + d.score; }, 0);
    var avg = total / dims.length;
    var result = {
      date: todayISO(),
      at: new Date().toISOString(),
      average: Math.round(avg * 10) / 10,
      dimensions: dims
    };
    var list = assessments();
    list.push(result);
    saveJSON(KEYS.assessments, list);
    state.lastResult = result;
    renderCheck();
  }

  function summaryCopy(avg) {
    if (avg >= 4) {
      return "You described a fairly steady pattern of safety-building habits. Keep the ones that already feel natural, and pick one place to stay curious.";
    }
    if (avg >= 3) {
      return "You described a mixed picture, which is common. A couple of habits may already be strong. One or two may be worth a closer look this week.";
    }
    return "You described several places that still feel hard. That is useful information, not a verdict. Start with one conversation, not a full overhaul.";
  }

  function nextSteps(result) {
    var sorted = result.dimensions.slice().sort(function (a, b) { return a.score - b.score; });
    var picks = [];
    sorted.forEach(function (d) {
      if (picks.length >= 2) return;
      if (picks.indexOf(d.coachId) === -1) picks.push(d.coachId);
    });
    return picks.map(scriptById).filter(Boolean);
  }

  function renderCheckResult(result) {
    var root = $("check-root");
    var steps = nextSteps(result);
    root.innerHTML =
      "<article class='card summary'>" +
      "<h3>Your reflection</h3>" +
      "<div class='stat-row'><div class='stat'><strong>" + result.average.toFixed(1) + "</strong> average of 5</div>" +
      "<div class='stat'><strong>" + formatDate(result.date) + "</strong> saved on this device</div></div>" +
      "<div class='bar' aria-hidden='true'><span style='width:" + (result.average / 5 * 100) + "%'></span></div>" +
      "<p>" + summaryCopy(result.average) + "</p>" +
      "<p class='disclaimer'>This is an informal personal reflection, not a clinical or validated diagnostic, and not a rating of your team.</p>" +
      "</article>" +
      "<article class='card'><h3>By dimension</h3><div id='dim-list'></div></article>" +
      "<article class='card'><h3>Suggested next steps</h3><ol class='next-steps' id='next-steps'></ol></article>" +
      "<div class='card-actions'><button type='button' class='btn btn-secondary' id='check-again'>Take it again</button></div>" +
      "<div id='check-history'></div>";

    var dimRoot = $("dim-list");
    result.dimensions.forEach(function (d) {
      var wrap = document.createElement("div");
      wrap.className = "dim";
      wrap.innerHTML = "<strong><span></span><span>" + d.score + " / 5</span></strong>" +
        "<div class='bar' aria-hidden='true'><span style='width:" + (d.score / 5 * 100) + "%'></span></div>";
      wrap.querySelector("span").textContent = d.dimension;
      dimRoot.appendChild(wrap);
    });

    var ol = $("next-steps");
    steps.forEach(function (script) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#coach";
      a.textContent = script.title;
      a.addEventListener("click", function (event) {
        event.preventDefault();
        state.filter = "all";
        setTab("coach");
        setTimeout(function () {
          var card = document.getElementById("script-" + script.id);
          if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 50);
      });
      li.appendChild(a);
      var p = document.createElement("p");
      p.textContent = script.trySaying;
      li.appendChild(p);
      ol.appendChild(li);
    });

    $("check-again").addEventListener("click", function () {
      state.lastResult = null;
      state.checkAnswers = {};
      renderCheck();
    });
    renderCheckHistory();
  }

  function renderCheckHistory() {
    var root = $("check-history");
    if (!root) return;
    var list = assessments().slice().reverse();
    root.innerHTML = "<h3>Past check-ins on this device</h3>";
    if (!list.length) {
      var p = document.createElement("p");
      p.className = "empty";
      p.textContent = "No saved reflections yet.";
      root.appendChild(p);
      return;
    }
    var ul = document.createElement("ul");
    ul.className = "history-list";
    list.slice(0, 8).forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = formatDate(item.date) + " · average " + Number(item.average).toFixed(1) + " / 5";
      ul.appendChild(li);
    });
    root.appendChild(ul);
  }

  function isIosSafari() {
    var ua = navigator.userAgent || "";
    var iOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    var webkit = /WebKit/.test(ua);
    var notOther = !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
    return iOS && webkit && notOther;
  }

  function isStandalone() {
    return window.navigator.standalone === true ||
      window.matchMedia("(display-mode: standalone)").matches;
  }

  function setupA2HS() {
    var banner = $("a2hs");
    var dismissed = localStorage.getItem(KEYS.a2hs) === "1";
    if (isIosSafari() && !isStandalone() && !dismissed) {
      banner.hidden = false;
    }
    $("a2hs-dismiss").addEventListener("click", function () {
      banner.hidden = true;
      localStorage.setItem(KEYS.a2hs, "1");
    });
  }

  function resetAll() {
    Object.keys(KEYS).forEach(function (k) {
      localStorage.removeItem(KEYS[k]);
    });
    state.filter = "all";
    state.habitOffset = 0;
    state.checkAnswers = {};
    state.lastResult = null;
    $("a2hs").hidden = true;
    setTab(state.tab);
    toast("Local data cleared");
  }

  function setupReset() {
    var dialog = $("reset-dialog");
    $("reset-data").addEventListener("click", function () {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else if (window.confirm("Reset local data on this device?")) resetAll();
    });
    dialog.addEventListener("close", function () {
      if (dialog.returnValue === "confirm") resetAll();
    });
  }

  function registerSW() {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/toolkit/sw.js", { scope: "/toolkit/" }).catch(function () {
      /* Offline install is optional; the app still works online. */
    });
  }

  function init() {
    document.querySelectorAll(".tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setTab(btn.getAttribute("data-tab"));
      });
    });
    setupA2HS();
    setupReset();
    registerSW();
    var hash = (location.hash || "").replace("#", "");
    if (hash === "habit" || hash === "check" || hash === "coach") setTab(hash);
    else setTab("coach");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
