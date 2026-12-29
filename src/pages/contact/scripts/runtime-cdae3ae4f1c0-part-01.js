
(function () {
  "use strict";

  var WEBHOOK = "https://n8n.srv1278657.hstgr.cloud/webhook/bookconsulting";

  var form    = document.getElementById("cn-form");
  var doneEl  = document.getElementById("cn-done");
  var doneMsg = document.getElementById("cn-done-msg");
  var btn     = document.getElementById("cn-submit");
  var label   = document.getElementById("cn-btn-label");
  var icon    = document.getElementById("cn-btn-icon");
  var status  = document.getElementById("cn-status");

  /* ================= popup plumbing ================= */

  function openPop(pop, trigger) {
    pop.hidden = false;
    document.body.classList.add("pop-open");
    if (trigger) {
      trigger.setAttribute("aria-expanded", "true");
      pop.__trigger = trigger;
    }
    var card = pop.querySelector(".pop__card");
    if (card) card.focus();
  }

  function closePop(pop) {
    pop.hidden = true;
    if (!document.querySelector(".pop:not([hidden])")) {
      document.body.classList.remove("pop-open");
    }
    if (pop.__trigger) {
      pop.__trigger.setAttribute("aria-expanded", "false");
      pop.__trigger.focus();
      pop.__trigger = null;
    }
  }

  Array.prototype.forEach.call(document.querySelectorAll(".pop"), function (pop) {
    pop.addEventListener("click", function (e) {
      if (e.target.closest("[data-close]") || e.target.closest("[data-done]")) closePop(pop);
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      Array.prototype.forEach.call(document.querySelectorAll(".pop:not([hidden])"), closePop);
    }
  });

  /* ================= region & currency ================= */

  var TZ = "local time";
  try { TZ = Intl.DateTimeFormat().resolvedOptions().timeZone || "local time"; } catch (e) {}

  // Budget tiers per currency. Values stay compact for the webhook payload.
  var TIERS = {
    INR: [
      ["", "Prefer not to say"],
      ["< ₹20k", "Under ₹20,000"],
      ["₹20k–₹50k", "₹20,000 – ₹50,000"],
      ["₹50k–₹1L", "₹50,000 – ₹1,00,000"],
      ["₹1L–₹3L", "₹1,00,000 – ₹3,00,000"],
      ["₹3L+", "₹3,00,000+"]
    ],
    USD: [
      ["", "Prefer not to say"],
      ["< $500", "Under $500"],
      ["$500–$1k", "$500 – $1,000"],
      ["$1k–$5k", "$1,000 – $5,000"],
      ["$5k–$15k", "$5,000 – $15,000"],
      ["$15k+", "$15,000+"]
    ]
  };

  var region = { country: "", currency: "USD", source: "timezone" };
  var budgetDirty = false; // once the visitor picks a tier, don't swap tiers under them

  var budgetSel = form.elements.budget;
  budgetSel.addEventListener("change", function () { budgetDirty = true; });

  function renderBudget(currency) {
    var tiers = TIERS[currency] || TIERS.USD;
    budgetSel.innerHTML = "";
    tiers.forEach(function (t) {
      var o = document.createElement("option");
      o.value = t[0];
      o.textContent = t[1];
      budgetSel.appendChild(o);
    });
    budgetSel.selectedIndex = 0;
  }

  function applyRegion(r, fromCache) {
    region = r;
    if (!budgetDirty) renderBudget(r.currency);
    form.elements.phone.placeholder = r.currency === "INR"
      ? "+91 98765 43210"
      : "+1 555 000 1234";
    if (!fromCache) {
      try { sessionStorage.setItem("cn_region", JSON.stringify(r)); } catch (e) {}
    }
  }

  function fetchCountry(url) {
    return fetch(url, { cache: "no-store" })
      .then(function (res) { if (!res.ok) throw new Error("http " + res.status); return res.json(); })
      .then(function (j) {
        var cc = j && j.country_code;
        if (!cc || (j.success === false)) throw new Error("no country");
        return cc;
      });
  }

  function tzLooksIndian() {
    return TZ === "Asia/Kolkata" || TZ === "Asia/Calcutta";
  }

  function detectRegion() {
    var cached = null;
    try { cached = JSON.parse(sessionStorage.getItem("cn_region") || "null"); } catch (e) {}

    if (cached && (cached.currency === "INR" || cached.currency === "USD")) {
      applyRegion(cached, true);
    } else {
      // instant best guess from the clock while the IP lookup is in flight
      applyRegion({
        country: tzLooksIndian() ? "IN" : "",
        currency: tzLooksIndian() ? "INR" : "USD",
        source: "timezone"
      });
    }

    // confirm with a keyless IP geolocation service, one fallback
    fetchCountry("https://ipwho.is/")
      .catch(function () { return fetchCountry("https://ipapi.co/json/"); })
      .then(function (cc) {
        applyRegion({ country: cc, currency: cc === "IN" ? "INR" : "USD", source: "ip" });
      })
      .catch(function () { /* offline or blocked: keep the timezone guess */ });
  }

  /* ================= service picker ================= */

  var svcPop    = document.getElementById("svc-pop");
  var svcPick   = document.getElementById("svc-pick");
  var svcLabel  = document.getElementById("svc-pick-label");
  var svcLogo   = document.getElementById("svc-pick-logo");
  var svcHidden = document.getElementById("f-service");
  var svcDetailWrap = document.getElementById("svc-detail-wrap");
  var svcDetailInput = document.getElementById("f-service-detail");
  var svcRows   = Array.prototype.slice.call(svcPop.querySelectorAll(".opt"));

  function selectService(value, logoSrc, labelText) {
    svcHidden.value = value;
    svcLabel.textContent = labelText;
    svcLabel.classList.remove("pick__label--empty");
    if (logoSrc) svcLogo.src = logoSrc;

    svcRows.forEach(function (row) {
      var isSel = row.getAttribute("data-value") === value;
      row.classList.toggle("opt--sel", isSel);
      row.setAttribute("aria-pressed", isSel ? "true" : "false");
    });

    var isCustom = value === "Custom Request";
    svcDetailWrap.hidden = !isCustom;
    if (!isCustom) svcDetailInput.value = "";
    if (isCustom) svcDetailInput.focus();
  }

  svcPick.addEventListener("click", function () {
    if (svcPop.hidden) openPop(svcPop, svcPick);
  });

  svcRows.forEach(function (row) {
    row.addEventListener("click", function () {
      selectService(
        row.getAttribute("data-value"),
        row.getAttribute("data-logo"),
        row.querySelector(".opt__label").textContent
      );
      closePop(svcPop);
    });
  });

  /* ================= date & time picker ================= */

  var SLOT_GROUPS = [
    { label: "Morning",   hours: [9, 10, 11] },
    { label: "Afternoon", hours: [12, 13, 14, 15, 16] },
    { label: "Evening",   hours: [17, 18, 19] }
  ];

  var cal = {
    vy: new Date().getFullYear(),
    vm: new Date().getMonth(),
    sel: null // { y, m, d, h, min } — h/min null until a time is picked
  };

  var whenPop    = document.getElementById("when-pop");
  var whenPick   = document.getElementById("when-pick");
  var whenLabel  = document.getElementById("when-pick-label");
  var whenHidden = document.getElementById("f-when");
  var calGrid    = document.getElementById("cal-grid");
  var calSlots   = document.getElementById("cal-slots");
  var calSum     = document.getElementById("cal-sum");
  var calMonth   = document.getElementById("cal-month");
  var calPrev    = document.getElementById("cal-prev");
  var calNext    = document.getElementById("cal-next");
  var calClear   = document.getElementById("cal-clear");
  var calCustom  = document.getElementById("cal-custom");

  document.getElementById("cal-tz").textContent = TZ;

  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  function niceDate(s) {
    return new Date(s.y, s.m, s.d)
      .toLocaleDateString("en", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  }

  function renderCal() {
    calMonth.textContent = new Date(cal.vy, cal.vm, 1)
      .toLocaleDateString("en", { month: "long", year: "numeric" });

    // never navigate to a month before the current one
    var nowM = new Date();
    calPrev.disabled = cal.vy * 12 + cal.vm <= nowM.getFullYear() * 12 + nowM.getMonth();

    var frag = document.createDocumentFragment();
    var lead = (new Date(cal.vy, cal.vm, 1).getDay() + 6) % 7; // Monday-first
    for (var p = 0; p < lead; p++) {
      var padEl = document.createElement("span");
      padEl.className = "cal__pad";
      frag.appendChild(padEl);
    }

    var daysInMonth = new Date(cal.vy, cal.vm + 1, 0).getDate();
    var today = new Date();
    today.setHours(0, 0, 0, 0);

    for (var d = 1; d <= daysInMonth; d++) {
      (function (day) {
        var dt = new Date(cal.vy, cal.vm, day);
        var b = document.createElement("button");
        b.type = "button";
        b.className = "cal__day";
        b.textContent = day;
        b.setAttribute("aria-label", dt.toLocaleDateString("en",
          { weekday: "long", day: "numeric", month: "long", year: "numeric" }));

        if (+dt === +today) b.classList.add("cal__day--today");
        if (dt < today) b.disabled = true; // past days are off-limits

        var isSel = cal.sel && cal.sel.y === cal.vy && cal.sel.m === cal.vm && cal.sel.d === day;
        if (isSel) { b.classList.add("cal__day--sel"); b.setAttribute("aria-pressed", "true"); }
        else b.setAttribute("aria-pressed", "false");

        b.addEventListener("click", function () {
          cal.sel = { y: cal.vy, m: cal.vm, d: day, h: null, min: null };
          calCustom.value = "";
          renderCal();
          updateWhen();
        });
        frag.appendChild(b);
      })(d);
    }

    calGrid.innerHTML = "";
    calGrid.appendChild(frag);
    renderSlots();
  }

  function renderSlots() {
    if (!cal.sel) {
      calSlots.innerHTML = '<p class="slot-empty">Pick a date above to see suggested times — or set any custom time below.</p>';
      return;
    }

    // on today's date, keep at least an hour of lead time
    var nowS = new Date();
    var isToday = cal.sel.y === nowS.getFullYear() && cal.sel.m === nowS.getMonth() && cal.sel.d === nowS.getDate();
    var minHour = isToday ? nowS.getHours() + 1 : -1;

    var frag = document.createDocumentFragment();
    SLOT_GROUPS.forEach(function (g) {
      var group = document.createElement("div");
      group.className = "slot-group";

      var lab = document.createElement("span");
      lab.className = "slot-group__lab";
      lab.textContent = g.label;
      group.appendChild(lab);
