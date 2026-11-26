/* ---------- rendering engine (content lives in TRIP / DECISIONS / BOOKINGS) ---------- */
(function () {
  "use strict";

  var HOME_ADDR = HOME.a;
  var STORE_KEY = "florida-trip-2026";
  var state = load();
  var tab = "plan";

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  function h(tag, attrs, kids) {
    var el = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      var v = attrs[k];
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "text") el.textContent = v;
      else if (k === "html") el.innerHTML = v;
      else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? "" : v);
    }
    (kids || []).forEach(function (c) { if (c != null && c !== false) el.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return el;
  }
  function rich(tag, cls, str) { return h(tag, { class: cls, html: fmt(str) }); }
  /* tiny inline markup: **bold**, [label](url). Content is authored here, not user input */
  function fmt(s) {
    return String(s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  }
  function mapsPlace(p) {
    return "https://maps.apple.com/?q=" + encodeURIComponent(p.n) + "&address=" + encodeURIComponent(p.a);
  }
  function mapsRoute(from, to, mode) {
    var flag = { walk: "w", drive: "d", bus: "r", boat: "r" }[mode] || "d";
    return "https://maps.apple.com/?saddr=" + encodeURIComponent(from) + "&daddr=" + encodeURIComponent(to) + "&dirflg=" + flag;
  }

  function pickOf(id) {
    var d = DECISIONS.find(function (x) { return x.id === id; });
    var s = state.picks[id];
    return (s && s.pick) || (d && d.rec);
  }
  function isChosen(id) { var s = state.picks[id]; return !!(s && s.pick); }
  function visible(item) {
    if (!item.when) return true;
    return Object.keys(item.when).every(function (id) {
      var want = item.when[id];
      var p = pickOf(id);
      return Array.isArray(want) ? want.indexOf(p) !== -1 : want === p;
    });
  }
  function bookingStatus(b) {
    if (b.fixed) return b.fixed;
    var s = state.books[b.id];
    return (s && s.status) || "todo";
  }

  /* ---------- chips ---------- */
  function lineChip(id) {
    return h("span", { class: "line", title: "Interstate " + id, text: String(id) });
  }
  function plaque(p) {
    return h("a", { class: "plaque", href: mapsPlace(p), target: "_blank", rel: "noopener", title: "Open in Maps: " + p.a }, [
      p.arr ? h("span", { class: "arr", text: p.arr }) : null,
      h("span", { class: "street", text: p.n })
    ]);
  }
  function statusPill(b) {
    var st = bookingStatus(b);
    var label = { todo: "To do", booked: "Booked", skip: "Skipped" }[st];
    return h("a", { class: "pill " + st, href: "#book", text: label });
  }

  /* ---------- decisions ---------- */
  function decisionCard(d, compact) {
    var cur = pickOf(d.id), chosen = isChosen(d.id);
    var wrap = h("section", { class: "decision" + (compact ? " compact" : ""), id: "d-" + d.id }, [
      h("div", { class: "dhead" }, [
        h("span", { class: "eyebrow", text: d.dayLabel + " · your call" }),
        h("h3", { text: d.title }),
        d.q ? rich("p", "dq", d.q) : null
      ])
    ]);
    var group = h("div", { class: "seg", role: "group", "aria-label": d.title });
    d.options.forEach(function (o) {
      var on = o.k === cur;
      var btn = h("button", {
        type: "button", id: "opt-" + d.id + "-" + o.k, class: "opt" + (on ? " on" : ""), "aria-pressed": on ? "true" : "false",
        onclick: function () { choose(d.id, o.k); }
      }, [
        h("span", { class: "ok", text: o.k }),
        h("span", { class: "otext" }, [
          h("span", { class: "olabel", text: o.label }),
          o.sub ? h("span", { class: "osub", text: o.sub }) : null
        ]),
        o.k === d.rec ? h("span", { class: "rec", text: "My pick" }) : null
      ]);
      group.appendChild(btn);
    });
    wrap.appendChild(group);
    var foot = h("p", { class: "dfoot" });
    foot.appendChild(h("span", { class: chosen ? "state chosen" : "state", text: chosen ? "Chosen: " + cur : "Not chosen yet · showing my pick (" + d.rec + ")" }));
    if (d.why) { foot.appendChild(document.createTextNode(" ")); foot.appendChild(h("span", { html: fmt(d.why) })); }
    wrap.appendChild(foot);
    return wrap;
  }

  /* ---------- saved on this device ---------- */
  function load() {
    try {
      var raw = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return { picks: raw.picks || {}, books: raw.books || {} };
    } catch (e) { return { picks: {}, books: {} }; }
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify({ picks: state.picks, books: state.books })); }
    catch (e) { flash("Couldn't save on this device."); }
  }
  function choose(id, k) {
    state.picks[id] = { pick: k, at: new Date().toISOString() };
    save(); render();
  }
  function setBooking(id, patch) {
    state.books[id] = Object.assign({ status: "todo", note: "" }, state.books[id] || {}, patch, { at: new Date().toISOString() });
    save(); render();
  }
  var toastTimer;
  function flash(msg) {
    var t = $("#toast"); t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.hidden = true; }, 3200);
  }

  /* ---------- timeline items ---------- */
  var KIND = { move: "Getting there", stop: "Stop", meal: "Eat", see: "Do", rest: "Rest", sparkle: "Moment", home: "Home base", prep: "Prep", disney: "Park" };
  var MODE = { walk: "Walk", drive: "Drive", bus: "Bus", boat: "Boat" };

  function itemRow(it) {
    var row = h("li", { class: "item k-" + it.k });
    var tc = h("div", { class: "tcol" }, [
      h("span", { class: "t", text: it.t || "" }),
      it.tz ? h("span", { class: "tz", text: it.tz }) : null
    ]);
    var body = h("div", { class: "ibody" });
    var top = h("div", { class: "itop" }, [ h("span", { class: "kind", text: KIND[it.k] || "" }) ]);
    if (it.book) { var b = BOOKINGS.find(function (x) { return x.id === it.book; }); if (b) top.appendChild(statusPill(b)); }
    body.appendChild(top);
    body.appendChild(h("h4", { text: it.title }));
    if (it.place) body.appendChild(plaque(it.place));
    if (it.go) {
      var g = it.go;
      var mv = h("p", { class: "go" }, [h("span", { class: "mode", text: (MODE[g.mode] || "Go") + (g.min ? " · " + g.min + " min" : "") })]);
      (g.lines || []).forEach(function (l) { mv.appendChild(lineChip(l)); });
      if (g.text) mv.appendChild(h("span", { class: "gtext", html: fmt(g.text) }));
      if (g.to) mv.appendChild(h("a", { class: "dir", href: mapsRoute(g.from || HOME_ADDR, g.to, g.mode), target: "_blank", rel: "noopener", text: "Directions" }));
      body.appendChild(mv);
    }
    (Array.isArray(it.body) ? it.body : it.body ? [it.body] : []).forEach(function (p) { body.appendChild(rich("p", "txt", p)); });
    if (it.steps) {
      var ol = h("ol", { class: "steps" });
      it.steps.forEach(function (s) { ol.appendChild(h("li", { html: fmt(s) })); });
      body.appendChild(ol);
    }
    if (it.meal) {
      var m = it.meal;
      var box = h("div", { class: "meal" });
      if (m.pick) box.appendChild(mealLine("Pick", m.pick));
      (m.alts || []).forEach(function (a) { box.appendChild(mealLine("Or", a)); });
      body.appendChild(box);
    }
    row.appendChild(tc); row.appendChild(body);
    return row;
  }
  function mealLine(label, m) {
    var line = h("div", { class: "mline" }, [h("span", { class: "mlabel", text: label })]);
    var right = h("div", { class: "mright" });
    right.appendChild(h("span", { class: "mname", text: m.n }));
    var meta = [m.price, m.book].filter(Boolean).join(" · ");
    if (meta) right.appendChild(h("span", { class: "mmeta", text: meta }));
    if (m.why) right.appendChild(rich("span", "mwhy", m.why));
    line.appendChild(right);
    return line;
  }

  /* ---------- views ---------- */
  function viewDay(day) {
    var v = h("article", { class: "day", "aria-labelledby": "h-" + day.id });
    v.appendChild(h("header", { class: "dayhead" }, [
      h("p", { class: "eyebrow", text: day.en + (day.tag ? " · " + day.tag : "") }),
      h("h2", { id: "h-" + day.id, class: "fr", text: day.fr }),
      day.summary ? rich("p", "lede", day.summary) : null
    ]));
    DECISIONS.filter(function (d) { return d.day === day.id; }).forEach(function (d) { v.appendChild(decisionCard(d)); });
    var ol = h("ol", { class: "timeline" });
    day.items.filter(visible).forEach(function (it) { ol.appendChild(itemRow(it)); });
    v.appendChild(ol);
    if (day.notes) {
      var n = h("aside", { class: "daynotes" }, [h("h3", { text: "Good to know" })]);
      var ul = h("ul");
      day.notes.forEach(function (x) { ul.appendChild(h("li", { html: fmt(x) })); });
      n.appendChild(ul); v.appendChild(n);
    }
    return v;
  }

  function viewPlan() {
    var v = h("article", { class: "day plan" });
    var Q = PLAN;
    v.appendChild(h("header", { class: "dayhead" }, [
      h("p", { class: "eyebrow", text: Q.eyebrow }),
      h("h2", { class: "fr", text: Q.title }),
      rich("p", "lede", Q.lede)
    ]));
    var g = h("section", { class: "block" }, [h("h3", { text: "The trip at a glance" })]);
    var tbl = h("div", { class: "glance" });
    TRIP.days.forEach(function (d) {
      tbl.appendChild(h("a", { class: "gl", href: "#" + d.id }, [
        h("span", { class: "gd", text: d.tab }),
        h("span", { class: "gt", html: fmt(d.glance || d.tag || "") })
      ]));
    });
    g.appendChild(tbl); v.appendChild(g);

    var ch = h("section", { class: "block" }, [h("h3", { text: "How it works" })]);
    var cl = h("ol", { class: "changes" });
    Q.points.forEach(function (c) {
      cl.appendChild(h("li", {}, [h("strong", { text: c.h }), rich("p", "", c.x)]));
    });
    ch.appendChild(cl); v.appendChild(ch);

    var cost = h("section", { class: "block" }, [h("h3", { text: "What it costs" })]);
    var kl = h("ul", { class: "keeps" });
    Q.costs.forEach(function (k) { kl.appendChild(h("li", { html: fmt(k) })); });
    cost.appendChild(kl); v.appendChild(cost);

    var dec = h("section", { class: "block" }, [h("h3", { text: Q.decisionsTitle }), rich("p", "sub", Q.decisionsIntro)]);
    DECISIONS.forEach(function (d) { dec.appendChild(decisionCard(d, true)); });
    v.appendChild(dec);

    var fl = h("section", { class: "block" }, [h("h3", { text: "Still to confirm" })]);
    var ful = h("ul", { class: "keeps" });
    Q.flags.forEach(function (k) { ful.appendChild(h("li", { html: fmt(k) })); });
    fl.appendChild(ful); v.appendChild(fl);
    return v;
  }

  function viewBook() {
    var v = h("article", { class: "day book" });
    var list = BOOKINGS;
    var done = list.filter(function (b) { var s = bookingStatus(b); return s === "booked" || s === "skip"; }).length;
    v.appendChild(h("header", { class: "dayhead" }, [
      h("p", { class: "eyebrow", text: "Bookings & to-dos" }),
      h("h2", { class: "fr", text: "To book" }),
      h("p", { class: "lede", text: done + " of " + list.length + " handled. Tick things off as you book them. Saved on this phone." }),
      h("div", { class: "meter", role: "img", "aria-label": done + " of " + list.length + " handled" }, [h("span", { style: "width:" + Math.round(100 * done / Math.max(1, list.length)) + "%" })])
    ]));
    BOOK_GROUPS.forEach(function (gr) {
      var items = list.filter(function (b) { return b.group === gr.id; });
      if (!items.length) return;
      var sec = h("section", { class: "block" }, [h("h3", { text: gr.title }), gr.sub ? rich("p", "sub", gr.sub) : null]);
      var ul = h("ul", { class: "books" });
      items.forEach(function (b) { ul.appendChild(bookRow(b)); });
      sec.appendChild(ul); v.appendChild(sec);
    });
    return v;
  }
  function bookRow(b) {
    var st = bookingStatus(b);
    var li = h("li", { class: "brow s-" + st, id: "b-" + b.id });
    var head = h("div", { class: "bhead" }, [
      h("div", { class: "btitle" }, [h("strong", { text: b.title }), b.forWhen ? h("span", { class: "bwhen", text: b.forWhen }) : null]),
      b.deadline ? h("span", { class: "bdead", text: b.deadline }) : null
    ]);
    li.appendChild(head);
    if (b.how) li.appendChild(rich("p", "bhow", b.how));
    if (b.fixed) { li.appendChild(h("p", { class: "bfixed", text: "Booked" })); return li; }
    var seg = h("div", { class: "bseg", role: "group", "aria-label": "Status for " + b.title });
    [["todo", "To do"], ["booked", "Done"], ["skip", "Skip"]].forEach(function (o) {
      seg.appendChild(h("button", {
        type: "button", id: "st-" + b.id + "-" + o[0], class: "bopt" + (st === o[0] ? " on" : ""), "aria-pressed": st === o[0] ? "true" : "false",
        onclick: function () { if (bookingStatus(b) !== o[0]) setBooking(b.id, { status: o[0] }); }
      }, [o[1]]));
    });
    li.appendChild(seg);
    var cur = (state.books[b.id] && state.books[b.id].note) || "";
    var inp = h("input", { type: "text", id: "note-" + b.id, class: "bnote", placeholder: "Note (confirmation number, who has it…)", value: cur, maxlength: "140", "aria-label": "Note for " + b.title });
    inp.addEventListener("change", function () {
      var val = inp.value.trim().slice(0, 140);
      var had = (state.books[b.id] && state.books[b.id].note) || "";
      if (val !== had) setBooking(b.id, { note: val });
    });
    li.appendChild(inp);
    return li;
  }

  function viewTips() {
    var v = h("article", { class: "day tips" });
    v.appendChild(h("header", { class: "dayhead" }, [
      h("p", { class: "eyebrow", text: TIPS.eyebrow }),
      h("h2", { class: "fr", text: TIPS.title }),
      rich("p", "lede", TIPS.lede)
    ]));
    TIPS.sections.forEach(function (s) {
      var sec = h("section", { class: "block" }, [h("h3", { text: s.h }), s.sub ? rich("p", "sub", s.sub) : null]);
      if (s.rows) {
        var dl = h("dl", { class: "rows" });
        s.rows.forEach(function (r) {
          var dt = h("dt", {}, [r.lines ? h("span", { class: "lineset" }, r.lines.map(lineChip)) : null, h("span", { text: r.k })]);
          dl.appendChild(dt); dl.appendChild(h("dd", { html: fmt(r.v) }));
        });
        sec.appendChild(dl);
      }
      if (s.list) {
        var ul = h("ul", { class: "keeps" });
        s.list.forEach(function (x) { ul.appendChild(h("li", { html: fmt(x) })); });
        sec.appendChild(ul);
      }
      v.appendChild(sec);
    });
    return v;
  }

  /* ---------- nav & shell ---------- */
  function tabs() {
    var t = [{ id: "plan", label: "Plan" }, { id: "book", label: "To book" }];
    TRIP.days.forEach(function (d) { t.push({ id: d.id, label: d.tab, special: d.special }); });
    t.push({ id: "tips", label: "Tips" });
    return t;
  }
  function renderNav() {
    var nav = $("#tabs"); nav.textContent = "";
    tabs().forEach(function (t) {
      var a = h("a", { href: "#" + t.id, class: "tab" + (t.id === tab ? " on" : "") + (t.special ? " sp" : ""), "aria-current": t.id === tab ? "page" : null, text: t.label });
      nav.appendChild(a);
    });
    var on = $(".tab.on", nav);
    if (on) nav.scrollLeft = Math.max(0, on.offsetLeft - (nav.clientWidth - on.offsetWidth) / 2);
  }
  var pendingRender = false;
  document.addEventListener("focusout", function () { if (pendingRender) { pendingRender = false; setTimeout(render, 0); } });
  function render() {
    var ae = document.activeElement;
    if (ae && ae.classList && ae.classList.contains("bnote")) { pendingRender = true; return; }
    var main = $("#view"); main.textContent = "";
    var day = TRIP.days.find(function (d) { return d.id === tab; });
    main.appendChild(tab === "plan" ? viewPlan() : tab === "book" ? viewBook() : tab === "tips" ? viewTips() : day ? viewDay(day) : viewPlan());
    renderNav();
    var cd = $("#countdown");
    if (cd) {
      var dep = Date.UTC(2026, 11, 25, 0, 0); /* 6:00 PM CT on Dec 24 */
      var days = Math.ceil((dep - Date.now()) / 86400000);
      cd.textContent = days > 1 ? days + " days until you pull out" : days === 1 ? "Leaving tomorrow" : days > -4 ? "Safe travels" : "";
    }
  }
  function fromHash() {
    var id = (location.hash || "").replace("#", "");
    var ok = tabs().some(function (t) { return t.id === id; });
    var next = ok ? id : "plan";
    if (next !== tab) { tab = next; render(); window.scrollTo(0, 0); }
    else render();
  }
  window.addEventListener("hashchange", fromHash);

  /* ---------- this device: other tabs, home screen hint, offline ---------- */
  window.addEventListener("storage", function (e) { if (e.key === STORE_KEY) { state = load(); render(); } });

  function installHint() {
    var ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    var standalone = navigator.standalone === true || (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches);
    var seen = false;
    try { seen = localStorage.getItem(STORE_KEY + ":hint") === "1"; } catch (e) {}
    if (!ios || standalone || seen) return;
    var bar = $("#install");
    bar.hidden = false;
    $("#install-x").addEventListener("click", function () {
      bar.hidden = true;
      try { localStorage.setItem(STORE_KEY + ":hint", "1"); } catch (e) {}
    });
  }
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("./sw.js").catch(function () {}); });
  }

  tab = (function () { var id = (location.hash || "").replace("#", ""); return tabs().some(function (t) { return t.id === id; }) ? id : "plan"; })();
  render();
  installHint();
})();
