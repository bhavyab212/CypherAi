
      var chips = document.createElement("div");
      chips.className = "slot-group__chips";
      g.hours.forEach(function (h) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "slot";
        b.textContent = pad2(h) + ":00";
        b.setAttribute("data-h", h);
        b.setAttribute("aria-pressed", (cal.sel && cal.sel.h === h && cal.sel.min == null) ? "true" : "false");
        if (h <= minHour) b.disabled = true;
        b.addEventListener("click", function () {
          cal.sel.h = h;
          cal.sel.min = null;
          calCustom.value = "";
          renderSlots();
          updateWhen();
        });
        chips.appendChild(b);
      });
      group.appendChild(chips);
      frag.appendChild(group);
    });

    calSlots.innerHTML = "";
    calSlots.appendChild(frag);
  }

  function fmtTime() {
    if (cal.sel.h == null) return "";
    if (cal.sel.min != null) return pad2(cal.sel.h) + ":" + pad2(cal.sel.min);
    return pad2(cal.sel.h) + ":00–" + pad2(cal.sel.h + 1) + ":00";
  }

  function updateWhen() {
    var triggerText = "Pick a date & time";
    var empty = true;

    if (cal.sel) {
      var ds = niceDate(cal.sel);
      if (cal.sel.h == null) {
        calSum.textContent = ds + " — now pick a time";
        triggerText = ds + " · pick a time";
      } else {
        var ts = fmtTime();
        calSum.textContent = "Selected: " + ds + " · " + ts;
        triggerText = ds + " · " + ts;
        whenHidden.value = ds + " at " + ts + " (" + TZ + ")";
        empty = false;
      }
    } else {
      calSum.textContent = "No date picked yet";
    }

    whenLabel.textContent = triggerText;
    whenLabel.classList.toggle("pick__label--empty", empty);
    if (empty) whenHidden.value = "";
  }

  whenPick.addEventListener("click", function () {
    if (whenPop.hidden) openPop(whenPop, whenPick);
  });

  calPrev.addEventListener("click", function () {
    cal.vm -= 1;
    if (cal.vm < 0) { cal.vm = 11; cal.vy -= 1; }
    renderCal();
  });
  calNext.addEventListener("click", function () {
    cal.vm += 1;
    if (cal.vm > 11) { cal.vm = 0; cal.vy += 1; }
    renderCal();
  });

  calCustom.addEventListener("change", function () {
    var v = calCustom.value; // "HH:MM" or ""
    if (!v) return;
    if (!cal.sel) {
      var t = new Date(); // no date yet: default to today
      cal.sel = { y: t.getFullYear(), m: t.getMonth(), d: t.getDate(), h: null, min: null };
    }
    var parts = v.split(":");
    cal.sel.h = parseInt(parts[0], 10);
    cal.sel.min = parseInt(parts[1], 10);
    renderCal(); // refresh day selection (today may be newly selected)
    updateWhen();
  });

  calClear.addEventListener("click", function () {
    cal.sel = null;
    calCustom.value = "";
    renderCal();
    updateWhen();
  });

  renderCal();
  updateWhen();

  /* ================= form logic ================= */

  function setErr(name, msg) {
    var box = form.querySelector('[data-err-for="' + name + '"]');
    var input = form.elements[name];
    if (box) box.textContent = msg || "";
    if (input) {
      if (msg) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    }
  }

  function validate(data) {
    var ok = true;
    setErr("name", ""); setErr("email", ""); setErr("message", "");
    if (!data.name || data.name.trim().length < 2) {
      setErr("name", "Please tell us your name."); ok = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email || "")) {
      setErr("email", "Enter a valid email address."); ok = false;
    }
    if (!data.message || data.message.trim().length < 10) {
      setErr("message", "A sentence or two about the work, please."); ok = false;
    }
    return ok;
  }

  function busy(on) {
    btn.disabled = on;
    label.textContent = on ? "Sending…" : "Book my consultation";
    if (on) {
      icon.style.display = "none";
      if (!document.getElementById("cn-spin")) {
        var s = document.createElement("span");
        s.className = "spin"; s.id = "cn-spin";
        btn.appendChild(s);
      }
    } else {
      icon.style.display = "";
      var sp = document.getElementById("cn-spin");
      if (sp) sp.remove();
    }
  }

  function succeed(msg) {
    if (msg) doneMsg.textContent = msg;
    form.style.display = "none";
    doneEl.style.display = "block";
    doneEl.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function fail(msg) {
    status.className = "status status--err";
    status.textContent = msg;
  }

  // Plain form POST into a hidden iframe. Not subject to CORS, so this still
  // delivers the lead when the browser blocks reading the fetch response.
  function fallbackPost(payload) {
    var f = document.createElement("form");
    f.method = "POST";
    f.action = WEBHOOK;
    f.target = "cn-sink";
    f.style.display = "none";
    Object.keys(payload).forEach(function (k) {
      var i = document.createElement("input");
      i.type = "hidden";
      i.name = k;
      i.value = typeof payload[k] === "string" ? payload[k] : JSON.stringify(payload[k]);
      f.appendChild(i);
    });
    document.body.appendChild(f);
    f.submit();
    setTimeout(function () { f.remove(); }, 2000);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.className = "status";
    status.textContent = "";

    var fd = new FormData(form);
    var data = {};
    fd.forEach(function (v, k) { data[k] = typeof v === "string" ? v.trim() : v; });

    // honeypot filled => silently pretend success, send nothing
    if (data._hp) { succeed(); return; }
    delete data._hp;

    if (!validate(data)) {
      var firstBad = form.querySelector('[aria-invalid="true"]');
      if (firstBad) firstBad.focus();
      return;
    }

    var params = new URLSearchParams(location.search);
    var payload = {
      name: data.name,
      email: data.email,
      company: data.company || "",
      phone: data.phone || "",
      service: data.service || "",
      serviceDetail: data.serviceDetail || "",
      budget: data.budget || "",
      preferredTime: data.preferredTime || "",
      message: data.message,
      country: region.country || "",
      currency: region.currency || "",
      timezone: TZ,
      source: params.get("from") || "contact page",
      sourcePath: params.get("path") || "",
      submittedAt: new Date().toISOString(),
      pageUrl: location.href,
      referrer: document.referrer || "",
      userAgent: navigator.userAgent
    };

    busy(true);

    fetch(WEBHOOK, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    })
      .then(function (res) {
        busy(false);
        if (res.ok) { succeed(); return; }
        // Reached the server but it rejected the request.
        fail("Something went wrong on our side (error " + res.status + "). Please email Aiwithpriyansh@gmail.com and we'll pick it up right away.");
      })
      .catch(function () {
        // Network/CORS blocked reading the response — deliver via form POST
        // instead, which cannot be read back, so report optimistically.
        busy(false);
        fallbackPost(payload);
        succeed("Thanks — your request is on its way. If you don't hear back within 24 hours, email Aiwithpriyansh@gmail.com and we'll follow up.");
      });
  });

  // Prefill the service picker when a CTA passes ?service=
  (function prefill() {
    var params = new URLSearchParams(location.search);
    var want = (params.get("service") || "").toLowerCase();
    if (!want) return;
    for (var i = 0; i < svcRows.length; i++) {
      var row = svcRows[i];
      if (row.hidden) continue;
      if (row.getAttribute("data-value").toLowerCase() === want) {
        selectService(
          row.getAttribute("data-value"),
          row.getAttribute("data-logo"),
          row.querySelector(".opt__label").textContent
        );
        return;
      }
    }
  })();

  detectRegion();

  // small debug/testing hook (harmless in production)
  window.__CN__ = {
    renderBudget: renderBudget,
    region: function () { return region; },
    cal: cal,
    selectService: selectService
  };
})();
