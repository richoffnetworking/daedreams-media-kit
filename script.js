(function () {
  "use strict";
  var C = window.SITE_CONFIG || {};
  var M = C.media || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var has = function (v) { return v !== null && v !== undefined && String(v).trim() !== ""; };
  var fmt = function (n) { return typeof n === "number" ? n.toLocaleString("en-US") : String(n); };
  function h(tag, attrs, kids) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") e.textContent = attrs[k];
      else if (k === "class") e.className = attrs[k];
      else e.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { e.appendChild(c); });
    return e;
  }
  // Only show an image once it really loads (never a broken image).
  function safeImg(src, alt, onFail) {
    var i = new Image();
    i.alt = alt || ""; i.loading = "lazy"; i.decoding = "async";
    i.onerror = function () { if (onFail) onFail(i); else i.remove(); };
    i.src = src;
    return i;
  }

  // Sharpest available YouTube thumbnail: custom image -> 1280x720 -> 480x360 fallback.
  function ytImg(id, custom, onFail) {
    var steps = [];
    if (custom) steps.push(custom);
    steps.push("https://i.ytimg.com/vi/" + id + "/maxresdefault.jpg", "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg");
    var n = 0, i = new Image();
    i.alt = ""; i.loading = "lazy"; i.decoding = "async";
    function next() { n++; if (n < steps.length) i.src = steps[n]; else if (onFail) onFail(i); else i.remove(); }
    i.onerror = next;
    i.onload = function () { if (i.naturalWidth && i.naturalWidth <= 120 && n < steps.length - 1) next(); };
    i.src = steps[0];
    return i;
  }

  document.documentElement.classList.add("js");
  $("#yr").textContent = new Date().getFullYear();

  /* ---------- Virgin Voyages toggle ---------- */
  var q = new URLSearchParams(location.search).get("brand");
  var vv = !!(C.sections && C.sections.virginVoyages);
  if (q === "virgin" || q === "vv") vv = true;
  if (q === "general" || q === "off") vv = false;
  $("#virgin").hidden = !vv;
  if (!vv) $$('[data-needs="vv"]').forEach(function (a) { a.hidden = true; });

  /* ---------- Nav ---------- */
  var nav = $("#nav"), burger = $("#burger"), menu = $("#menu");
  function onScroll() { nav.classList.toggle("scrolled", window.scrollY > 40); }
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
  function closeMenu() { menu.classList.remove("open"); nav.classList.remove("menu-open"); burger.setAttribute("aria-expanded", "false"); document.body.style.overflow = ""; }
  burger.addEventListener("click", function () {
    var o = menu.classList.toggle("open");
    nav.classList.toggle("menu-open", o);
    burger.setAttribute("aria-expanded", o);
    document.body.style.overflow = o ? "hidden" : "";
  });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", closeMenu); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeMenu(); closeModal(); } });

  /* ---------- Hero media ---------- */
  var hero = $(".hero"), hImg = $("#heroImg"), hVid = $("#heroVideo");
  function heroHasMedia() { hero.classList.add("has-media"); nav.classList.add("on-media"); }
  if (has(M.heroPoster)) {
    var test = new Image();
    test.onload = function () { hImg.src = M.heroPoster; hImg.hidden = false; heroHasMedia(); };
    test.src = M.heroPoster;
  }
  var small = window.matchMedia("(max-width:760px)").matches;
  var reduce = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
  var saveData = navigator.connection && navigator.connection.saveData;
  if (has(M.heroVideo) && !small && !reduce && !saveData) {
    hVid.src = M.heroVideo;
    if (has(M.heroPoster)) hVid.poster = M.heroPoster;
    hVid.addEventListener("canplay", function () { hVid.hidden = false; heroHasMedia(); hVid.play().catch(function () {}); }, { once: true });
    hVid.addEventListener("error", function () { hVid.hidden = true; });
  }

  /* ---------- Reveal + count-up ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("in"); io.unobserve(e.target);
      if (e.target.dataset.count !== undefined) countUp(e.target);
      $$("[data-count]", e.target).forEach(countUp);
    });
  }, { threshold: .15 }) : null;
  function observe(el) { if (io) io.observe(el); else el.classList.add("in"); }
  function countUp(el) {
    if (el.dataset.done) return; el.dataset.done = 1;
    var end = parseFloat(el.dataset.count), dec = +el.dataset.dec || 0, suf = el.dataset.suffix || "", pre = el.dataset.prefix || "";
    if (reduce) { el.textContent = pre + fmtN(end, dec) + suf; return; }
    var t0 = performance.now(), D = 1600;
    (function step(t) {
      var p = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + fmtN(end * e, dec) + suf;
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }
  function fmtN(n, d) { return n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }); }
  $$(".reveal").forEach(observe);
  // hero strip from config
  (C.heroStats || []).filter(function (s) { return has(s.value); }).forEach(function (s) {
    var strong = h("strong", { text: (s.prefix || "") + s.value + (s.suffix || "") });
    strong.dataset.count = s.value; strong.dataset.dec = s.dec || 0;
    if (s.suffix) strong.dataset.suffix = s.suffix;
    if (s.prefix) strong.dataset.prefix = s.prefix;
    $("#heroStrip").appendChild(h("div", {}, [strong, h("span", { text: s.label })]));
    observe(strong);
  });
  if (!$("#heroStrip").children.length) $("#heroStrip").hidden = true;
  $("#heroStrip").style.setProperty("--cols", $("#heroStrip").children.length || 1);

  /* ---------- Meet Dae photos ---------- */
  (function () {
    var wrap = $("#meetPhotos"), n = 0;
    function show(src, imgSel, figSel) {
      if (!has(src)) return;
      var img = $(imgSel);
      img.onload = function () { $(figSel).hidden = false; wrap.hidden = false; n++; $("#meetGrid").classList.remove("no-photos"); if (n === 1) wrap.classList.add("only-one"); else wrap.classList.remove("only-one"); };
      img.onerror = function () {};
      img.src = src;
    }
    $("#meetGrid").classList.add("no-photos");
    show(M.portrait, "#portraitImg", "#portraitFig");
    show(M.candid, "#candidImg", "#candidFig");
  })();

  /* ---------- Analytics ---------- */
  var A = C.analytics || {};
  function statCard(s, big) {
    var isNum = typeof s.value === "number";
    var strong = h("strong", { text: isNum ? "0" : String(s.value) });
    if (isNum) { strong.dataset.count = s.value; if (s.prefix) strong.dataset.prefix = s.prefix; if (s.suffix) strong.dataset.suffix = s.suffix; }
    var d = h("div", { class: "stat reveal" }, [strong, h("span", { text: s.label })]);
    if (has(s.note)) d.appendChild(h("small", { text: s.note }));
    observe(d);
    return d;
  }
  (A.featured || []).filter(function (s) { return has(s.value); }).forEach(function (s) { $("#statsFeatured").appendChild(statCard(s)); });
  var more = (A.more || []).filter(function (s) { return has(s.value); });
  if (more.length) {
    $("#moreWrap").hidden = false;
    more.forEach(function (s) { $("#statsMore").appendChild(statCard(s)); });
    $("#moreBtn").addEventListener("click", function () {
      var open = $("#statsMore").hidden;
      $("#statsMore").hidden = !open;
      this.setAttribute("aria-expanded", open);
      this.textContent = open ? "Hide exact figures" : "View exact figures";
      if (open) $$("#statsMore .reveal").forEach(function (e) { e.classList.add("in"); $$("[data-count]", e).forEach(countUp); countUp(e.querySelector("strong")); });
    });
  }
  if (has(A.footprintTitle)) $("#footprintTitle").textContent = A.footprintTitle;
  if (has(A.footprintTagline)) $("#footprintTag").textContent = A.footprintTagline; else $("#footprintTag").hidden = true;
  if (has(A.disclaimer)) $("#statsNote").textContent = A.disclaimer;

  var opt = (C.optionalMetrics || []).filter(function (m) { return has(m.value); });
  if (opt.length) { $("#optionalWrap").hidden = false; opt.forEach(function (m) { $("#statsOptional").appendChild(statCard(m)); }); }

  var AU = C.audience || {}, groups = [["Gender", AU.gender], ["Age Ranges", AU.ageRanges], ["Top Cities", AU.topCities], ["Top Countries", AU.topCountries]]
    .filter(function (g) { return g[1] && g[1].length; });
  if (groups.length) {
    $("#audienceWrap").hidden = false;
    groups.forEach(function (g) {
      var box = h("div", { class: "reveal" }, [h("h4", { text: g[0] })]);
      g[1].forEach(function (r) {
        var b = h("div", { class: "bar" }, [h("span", { text: r.label + (has(r.value) ? " — " + r.value + "%" : "") })]);
        if (has(r.value)) { var i = h("i"); i.style.width = Math.min(100, +r.value) + "%"; b.appendChild(i); }
        box.appendChild(b);
      });
      $("#audGrid").appendChild(box); observe(box);
      if (io) io.observe(box); box.addEventListener("transitionend", function () {}, { once: true });
      setTimeout(function () { $$(".bar", box).forEach(function (b) { b.classList.add("in"); }); }, 600);
    });
    if (has(AU.source)) $("#audSource").textContent = "Source: " + AU.source;
  }
  var tv = (C.topVideos || []).filter(function (v) { return has(v.title) && has(v.url); });
  if (tv.length) {
    $("#topVWrap").hidden = false;
    tv.forEach(function (v) {
      var li = h("li");
      li.appendChild(h("a", { href: v.url, target: "_blank", rel: "noopener noreferrer", text: v.title }));
      var bits = [v.platform, has(v.views) ? fmt(v.views) + " views" : ""].filter(has).join(" · ");
      if (bits) li.appendChild(document.createTextNode(" — " + bits));
      $("#topVList").appendChild(li);
    });
  }

  /* ---------- Community + mastermind galleries ---------- */
  function gallery(list, target, cls) {
    var ok = false;
    (list || []).filter(function (p) { return p && has(p.src); }).forEach(function (p) {
      var fig = h("figure", { class: "reveal" });
      var img = safeImg(p.src, p.alt || "Daedreams community moment", function () { fig.remove(); });
      img.onload = function () { target.hidden = false; };
      fig.appendChild(img); target.appendChild(fig); observe(fig); ok = true;
    });
    return ok;
  }
  gallery(M.community, $("#communityGallery"));
  var mm = $("#mmMedia");
  gallery(M.masterminds, mm);
  if (has(M.mastermindVideo)) {
    var v = h("video", { muted: "", loop: "", playsinline: "", preload: "none", "aria-label": "Destination mastermind highlights" });
    v.muted = true; v.src = M.mastermindVideo;
    v.addEventListener("loadeddata", function () { mm.hidden = false; mm.appendChild(v); v.play().catch(function () {}); }, { once: true });
    v.preload = "metadata";
  }

  /* ---------- YouTube ---------- */
  var Y = C.youtube || {}, ytStats = (A.youtube || []).filter(function (s) { return has(s.value); }),
      ytVids = (Y.videos || []).filter(function (v) { return v && /^[\w-]{11}$/.test(v.id || ""); });
  var F = Y.featured && /^[\w-]{11}$/.test(Y.featured.id || "") ? Y.featured : null;
  if (ytStats.length || ytVids.length || F) {
    $("#youtube").hidden = false;
    ytStats.forEach(function (s) { $("#ytStats").appendChild(statCard(s)); });
    if (!ytStats.length) $("#ytStats").hidden = true;
    if (F) {
      var fw = $("#ytFeature"); fw.hidden = false;
      var fth = h("div", { class: "yt-frame", role: "button", tabindex: "0", "aria-label": "Play video: " + F.title });
      fth.appendChild(ytImg(F.id, F.thumb, function (i) { i.hidden = true; }));
      fth.appendChild(h("span", { class: "play" }));
      function playF() {
        if (F.embed === false) { window.open("https://www.youtube.com/watch?v=" + F.id, "_blank", "noopener"); return; }
        if (fth.dataset.on) return; fth.dataset.on = 1;
        fth.removeAttribute("role"); fth.removeAttribute("tabindex");
        fth.textContent = "";
        fth.appendChild(h("iframe", { src: "https://www.youtube-nocookie.com/embed/" + F.id + "?autoplay=1&rel=0&playsinline=1", title: F.title, allow: "autoplay; encrypted-media; picture-in-picture; fullscreen", allowfullscreen: "", referrerpolicy: "strict-origin-when-cross-origin" }));
      }
      fth.addEventListener("click", playF);
      fth.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); playF(); } });
      fw.appendChild(h("p", { class: "eyebrow gold", text: "Featured long-form story" }));
      fw.appendChild(fth);
      fw.appendChild(h("h3", { text: F.title }));
      if (F.embed === false) fw.appendChild(h("p", { class: "fine", text: "Opens on YouTube." }));
      observe(fw);
    }
    var G = Y.growth;
    if (G && G.rows && G.rows.length) {
      var gw = $("#ytGrowth"), max = Math.max.apply(null, G.rows.map(function (r) { return r.value; }));
      gw.hidden = false;
      gw.appendChild(h("h3", { text: G.title || "Subscriber growth" }));
      G.rows.forEach(function (r) {
        var bar = h("i"); bar.style.width = Math.max(4, r.value / max * 100) + "%";
        gw.appendChild(h("div", { class: "grow-row" }, [
          h("div", { class: "grow-top" }, [h("span", { text: r.label }), h("b", { text: fmt(r.value) })]),
          h("div", { class: "grow-track" }, [bar])
        ]));
      });
      if (has(G.source)) gw.appendChild(h("p", { class: "fine", text: "Source: " + G.source + "." }));
      observe(gw);
    }
    var playing = null;
    ytVids.forEach(function (v) {
      var thumb = h("div", { class: "vthumb" });
      var img = ytImg(v.id, v.thumb, function (i) { thumb.insertBefore(h("div", { class: "plat", text: "YouTube" }), thumb.firstChild); i.hidden = true; });
      thumb.appendChild(img); thumb.appendChild(h("span", { class: "play" }));
      var meta = h("div", { class: "vmeta" }, [h("b", { text: v.title }), h("span", { text: "YouTube" + (has(v.views) ? " · " + v.views + " views" : "") })]);
      var card = h("div", { class: "vcard reveal" }, [thumb, meta]);
      thumb.setAttribute("role", "button"); thumb.setAttribute("tabindex", "0"); thumb.setAttribute("aria-label", "Play video: " + v.title);
      function play() {
        if (thumb.playing) return;
        if (playing && playing.restore) playing.restore();
        var f = h("iframe", { src: "https://www.youtube-nocookie.com/embed/" + v.id + "?autoplay=1&rel=0&playsinline=1", title: v.title, allow: "autoplay; encrypted-media; picture-in-picture; fullscreen", allowfullscreen: "", referrerpolicy: "strict-origin-when-cross-origin" });
        var kids = Array.prototype.slice.call(thumb.childNodes);
        thumb.textContent = ""; thumb.appendChild(f); thumb.playing = true;
        thumb.removeAttribute("role"); thumb.removeAttribute("tabindex");
        thumb.restore = function () { thumb.textContent = ""; kids.forEach(function (k) { thumb.appendChild(k); }); thumb.playing = false; thumb.setAttribute("role", "button"); thumb.setAttribute("tabindex", "0"); };
        playing = thumb;
      }
      thumb.addEventListener("click", play);
      thumb.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); play(); } });
      $("#ytVideos").appendChild(card); observe(card);
    });
    if (!ytVids.length) $("#ytVideos").hidden = true;
    if (has(Y.channelUrl)) $("#ytChannel").href = Y.channelUrl; else $(".yt-link").hidden = true;
  } else { $$('[data-needs="yt"]').forEach(function (a) { a.hidden = true; }); }

  /* ---------- Videos ---------- */
  var videos = (C.videos || []).filter(function (v) { return v && has(v.title) && (has(v.url) || has(v.mp4)); });
  var reel = C.showreel || {};
  var hasReel = has(reel.mp4) || has(reel.url);
  if (videos.length || hasReel) $("#featured").hidden = false;
  else $$('[data-needs="videos"]').forEach(function (a) { a.hidden = true; });

  function parse(url) {
    if (!has(url)) return null;
    var m;
    if ((m = url.match(/instagram\.com\/(?:[\w.]+\/)?(reel|reels|p|tv)\/([\w-]+)/i))) return { type: "Instagram", embed: "https://www.instagram.com/" + (m[1] === "reels" ? "reel" : m[1]) + "/" + m[2] + "/embed" };
    if ((m = url.match(/tiktok\.com\/.*\/video\/(\d+)/i))) return { type: "TikTok", embed: "https://www.tiktok.com/embed/v2/" + m[1] };
    if ((m = url.match(/youtube\.com\/shorts\/([\w-]+)/i)) || (m = url.match(/youtu\.be\/([\w-]+)/i)) || (m = url.match(/youtube\.com\/watch\?v=([\w-]+)/i))) return { type: "YouTube", embed: "https://www.youtube.com/embed/" + m[1] + "?autoplay=1&rel=0&playsinline=1" };
    return { type: "Link" };
  }
  var modal = $("#modal"), stage = $("#modalStage"), lastFocus;
  function openVideo(v) {
    var p = parse(v.url), src = has(v.mp4) ? "mp4" : (p && p.embed ? "embed" : "");
    if (!src) { window.open(v.url, "_blank", "noopener"); return; }
    stage.innerHTML = "";
    if (src === "mp4") {
      var el = h("video", { controls: "", playsinline: "", autoplay: "" }); el.src = v.mp4; if (has(v.poster)) el.poster = v.poster; stage.appendChild(el);
    } else {
      var f = h("iframe", { src: p.embed, title: v.title, allow: "autoplay; encrypted-media; picture-in-picture; fullscreen", allowfullscreen: "", referrerpolicy: "strict-origin-when-cross-origin" });
      stage.appendChild(f);
    }
    var link = $("#modalLink");
    if (has(v.url)) { link.href = v.url; link.hidden = false; } else link.hidden = true;
    lastFocus = document.activeElement; modal.hidden = false; document.body.style.overflow = "hidden"; $("#modalX").focus();
  }
  function closeModal() {
    if (modal.hidden) return;
    stage.innerHTML = ""; modal.hidden = true; document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  $("#modalX").addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });

  if (hasReel) {
    var rb = $("#showreel"); rb.hidden = false;
    if (has(reel.mp4)) {
      var rv = h("video", { controls: "", preload: "none", playsinline: "", "aria-label": reel.title || "Travel showreel" }); rv.src = reel.mp4;
      if (has(reel.poster)) rv.poster = reel.poster; rb.appendChild(rv);
      rv.addEventListener("play", function () { stage.innerHTML = ""; });
    } else {
      var btn = h("button", { class: "reel-btn", "aria-label": "Play " + (reel.title || "travel showreel") });
      if (has(reel.poster)) btn.appendChild(safeImg(reel.poster, ""));
      btn.appendChild(h("span", { class: "play" }));
      btn.addEventListener("click", function () { openVideo({ title: reel.title || "Showreel", url: reel.url }); });
      rb.appendChild(btn);
    }
    rb.appendChild(h("h3", { text: reel.title || "Travel Showreel" }));
  }

  var cats = ["all", "travel", "lifestyle", "wellness", "community", "entrepreneurship"], current = "all";
  function renderVideos() {
    var g = $("#videoGrid"); g.innerHTML = "";
    videos.filter(function (v) { return current === "all" || (v.category || "").toLowerCase() === current; }).forEach(function (v) {
      var p = parse(v.url), plat = v.platform || (has(v.mp4) ? "MP4" : p && p.type !== "Link" ? p.type : "Video");
      var thumb = h("div", { class: "vthumb" });
      if (has(v.poster)) thumb.appendChild(safeImg(v.poster, "", function (i) { i.remove(); thumb.insertBefore(h("div", { class: "plat", text: plat }), thumb.firstChild); }));
      else thumb.appendChild(h("div", { class: "plat", text: plat }));
      thumb.appendChild(h("span", { class: "play" }));
      var meta = h("div", { class: "vmeta" }, [h("b", { text: v.title }), h("span", { text: [plat, has(v.views) ? fmt(v.views) + " views" : ""].filter(has).join(" · ") })]);
      var card = h("button", { class: "vcard", "aria-label": "Play video: " + v.title }, [thumb, meta]);
      card.addEventListener("click", function () { openVideo(v); });
      g.appendChild(card);
    });
  }
  if (videos.length) {
    var present = cats.filter(function (c) { return c === "all" || videos.some(function (v) { return (v.category || "").toLowerCase() === c; }); });
    var fb = $("#filters");
    present.forEach(function (c) {
      var b = h("button", { role: "tab", "aria-selected": c === "all", "data-c": c, text: c });
      b.addEventListener("click", function () { setFilter(c); }); fb.appendChild(b);
    });
    if (present.length < 3) fb.hidden = true;
    renderVideos();
  } else { $("#filters").hidden = true; }
  function setFilter(c) {
    current = c; renderVideos();
    $$("#filters button").forEach(function (b) { b.setAttribute("aria-selected", b.dataset.c === c); });
  }

  /* ---------- Pillars ---------- */
  var P = M.pillars || {};
  $$(".pillar").forEach(function (p) {
    var src = P[p.dataset.key];
    if (has(src)) {
      var i = safeImg(src, "", null);
      i.onload = function () { p.querySelector(".pimg").appendChild(i); p.classList.add("has-img"); };
    }
    var cat = p.dataset.cat;
    if (videos.some(function (v) { return (v.category || "").toLowerCase() === cat; })) {
      var b = h("button", { class: "go", text: "Watch " + p.querySelector("h3").textContent + " →" });
      b.addEventListener("click", function () { setFilter(cat); $("#featured").scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); });
      p.querySelector(".pbody").appendChild(b);
    }
  });
  var ex = $("#exploreBtn");
  if (!$("#youtube").hidden) ex.setAttribute("href", "#youtube"); else if (videos.length || hasReel) ex.setAttribute("href", "#featured"); else ex.setAttribute("href", "#pillars");

  /* ---------- Socials ---------- */
  var S = C.social || {};
  var list = [
    ["Instagram", S.instagram, S.instagram],
    ["TikTok", S.tiktok, S.tiktok],
    ["YouTube", S.youtube, S.youtube],
    ["Rich Off Networking™", S.richOffNetworking, null],
    ["Dae’s Great Escape", S.travel, null]
  ];
  list.forEach(function (r) {
    var s = r[1]; if (!s || !has(s.url)) return;
    var a = h("a", { class: "scard reveal", href: s.url, target: "_blank", rel: "noopener noreferrer" }, [
      h("small", { text: r[0] }), h("b", { text: has(s.handle) ? s.handle : "Visit" })
    ]);
    if (r[2] && has(r[2].count)) a.appendChild(h("span", { text: fmt(r[2].count) + " " + (r[2].countLabel || "followers") }));
    $("#socialGrid").appendChild(a); observe(a);
  });

  /* ---------- Contact ---------- */
  var K = C.contact || {}, cb = $("#contactBtns");
  if (has(K.email)) {
    cb.appendChild(h("a", { class: "btn btn-solid", href: "mailto:" + K.email + "?subject=" + encodeURIComponent("Collaboration inquiry — Daedreams"), text: "Collaboration Inquiry" }));
    cb.appendChild(h("a", { class: "btn btn-line", href: "mailto:" + K.email, text: K.email }));
  }
  if (has(K.instagramDM)) cb.appendChild(h("a", { class: "btn " + (has(K.email) ? "btn-line" : "btn-solid"), href: K.instagramDM, target: "_blank", rel: "noopener noreferrer", text: "Instagram Direct Message" }));
  if (has(K.mediaKitPdf)) cb.appendChild(h("a", { class: "btn btn-line", href: K.mediaKitPdf, download: "", text: "Download Media Kit (PDF)" }));
  var cn = $("#contactNote"); cn.textContent = has(K.email) ? "For partnership inquiries, email or send a direct message on Instagram." : "For partnership inquiries, send a direct message on Instagram."; cn.hidden = false;
})();
