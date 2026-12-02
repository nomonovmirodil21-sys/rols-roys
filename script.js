/* =========================================================
   ROLLS-ROYCE — portfolio loyiha | script.js
   Funksiyalar: navbar, yon menyu, ro‘yxatdan o‘tish/login,
   avtomobil kartalari, batafsil oyna, Buy Now (demo),
   galereya + lightbox, qidiruv, forma tekshiruvi, scroll animatsiya
   ========================================================= */
(() => {
  "use strict";

  /* ---------- Yordamchi funksiyalar ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); return true; }
      catch (e) { return false; }
    },
    remove(key) {
      try { localStorage.removeItem(key); } catch (e) { /* e'tiborsiz */ }
    }
  };

  /* =========================================================
     1. MA'LUMOTLAR
     ========================================================= */
  const CARS = [
    {
      id: "phantom",
      name: "Rolls-Royce Phantom",
      badge: "Flagman sedan",
      ev: false,
      short: "Brendning flagmani: qo‘lda yig‘ilgan hashamat va ‘Magic Carpet Ride’ yengilligi.",
      power: "6.75 L twin-turbo V12 · 563 ot kuchi · 900 N·m",
      highlights: ["Starlight Headliner shifti", "Planar osma tizimi", "Qalin tovush izolyatsiyasi"],
      d: {
        exterior: "Tik panjara, uzun kapot va orqaga surilgan salon — Phantom’ning an’anaviy silueti. Alyuminiy ‘Architecture of Luxury’ platformasi, orqa eshiklar esa ‘coach door’ shaklida orqaga ochiladi.",
        interior: "Qo‘lda tikilgan teri, tabiiy yog‘och va metall bezaklar. ‘Gallery’ — asboblar paneli ostidagi shisha ichida buyurtma san’at asari joylashadi.",
        comfort: "Orqa yo‘lovchilar uchun keng joy, har bir o‘rindiq uchun alohida iqlim nazorati va deyarli jim salon. Planar osma yo‘l notekisligini yumshatadi.",
        tech: "Laserli faralar, head-up displey, faol kruiz-nazorat, to‘rt g‘ildirakli rul va raqamli asboblar paneli.",
        safety: "To‘qnashuvdan ogohlantirish, ko‘r nuqta nazorati, Night Vision (tungi ko‘rish), 360° kameralar va yo‘lak ushlab turish yordamchisi.",
        power: "6.75 litrli twin-turbo V12, 563 ot kuchi va 900 N·m moment. 8 pog‘onali avtomat uzatma pog‘onani GPS ma’lumotiga ko‘ra oldindan tanlaydi."
      },
      specs: [["Dvigatel", "6.75 L twin-turbo V12"], ["Quvvat", "563 hp (571 PS)"], ["Moment", "900 N·m"], ["0–100 km/soat", "≈ 5.3 s"], ["Uzatma", "8 pog‘onali avtomat"], ["Yuritma", "Orqa g‘ildirak"], ["Uzunligi", "≈ 5 762 mm"]]
    },
    {
      id: "ghost",
      name: "Rolls-Royce Ghost",
      badge: "Sedan",
      ev: false,
      short: "Haydovchi uchun yaratilgan Rolls-Royce: ‘Post Opulence’ minimalizmi va sokin quvvat.",
      power: "6.75 L twin-turbo V12 · 563 ot kuchi · 850 N·m",
      highlights: ["To‘liq yuritma, 4 g‘ildirakli rul", "Planar osma", "Illuminated Fascia"],
      d: {
        exterior: "Toza, bezaksiz chiziqlar va qo‘lda payvandlangan yagona yuza. Yoritiladigan Pantheon panjara (variant) va tik turuvchi Spirit of Ecstasy.",
        interior: "Yozuvlarsiz toza panel, qo‘lda tikilgan teri va chuqur yog‘och. ‘Illuminated Fascia’ asboblar panelida yulduzli yorug‘lik hosil qiladi.",
        comfort: "Yuqori darajadagi shovqin izolyatsiyasi, Planar osma va yo‘lni oldindan skanerlovchi ‘Flagbearer’ kamerasi silliq yurishni ta’minlaydi.",
        tech: "Starlight Headliner, head-up displey, raqamli asboblar paneli, to‘rt g‘ildirakli rul va faol kruiz-nazorat.",
        safety: "Yo‘lak ushlab turish, ko‘r nuqta va to‘qnashuv ogohlantirishi, 360° kamera hamda masofa saqlovchi kruiz-nazorat.",
        power: "6.75 litrli twin-turbo V12, 563 ot kuchi, 850 N·m moment; 8 pog‘onali avtomat va to‘liq yuritma."
      },
      specs: [["Dvigatel", "6.75 L twin-turbo V12"], ["Quvvat", "563 hp (571 PS)"], ["Moment", "850 N·m"], ["0–100 km/soat", "≈ 4.8 s"], ["Uzatma", "8 pog‘onali avtomat"], ["Yuritma", "To‘liq (AWD)"], ["Uzunligi", "≈ 5 546 mm"]]
    },
    {
      id: "cullinan",
      name: "Rolls-Royce Cullinan",
      badge: "SUV",
      ev: false,
      short: "Brendning birinchi SUV’i: shaharda ham, yo‘ldan tashqarida ham ‘Effortless, Everywhere’.",
      power: "6.75 L twin-turbo V12 · 563 ot kuchi · 850 N·m",
      highlights: ["‘Everywhere’ rejimi tugmasi", "To‘liq yuritma, 4 g‘ildirakli rul", "Ixtiyoriy ‘Viewing Suite’"],
      d: {
        exterior: "Baland va monumental siluet; orqa qismi uch bo‘limli (three-box) tuzilishda — yuk bo‘limi salondan shisha bilan ajratilgan.",
        interior: "Qo‘lda tikilgan teri, tabiiy yog‘och va ikki xil o‘rindiq tartibi: uch kishilik yoki ikkita alohida o‘rindiq (Individual Seats).",
        comfort: "Havo osma, jimjit salon va kuchli iqlim nazorati. Yuk bo‘limida ixtiyoriy ‘Viewing Suite’ o‘rindiqlari ochiladi.",
        tech: "‘Everywhere’ tugmasi yo‘l sharoitiga moslashadi, 4 g‘ildirakli rul, head-up displey va yuqori sifatli audio tizim.",
        safety: "Faol kruiz-nazorat, ko‘r nuqta va to‘qnashuv ogohlantirishi, Night Vision, 360° kameralar.",
        power: "6.75 litrli twin-turbo V12, 563 ot kuchi, 850 N·m moment; 8 pog‘onali avtomat va to‘liq yuritma."
      },
      specs: [["Dvigatel", "6.75 L twin-turbo V12"], ["Quvvat", "563 hp (571 PS)"], ["Moment", "850 N·m"], ["0–100 km/soat", "≈ 5.2 s"], ["Uzatma", "8 pog‘onali avtomat"], ["Yuritma", "To‘liq (AWD)"], ["Uzunligi", "≈ 5 341 mm"]]
    },
    {
      id: "spectre",
      name: "Rolls-Royce Spectre",
      badge: "Elektr kupe",
      ev: true,
      short: "Birinchi to‘liq elektr Rolls-Royce: jimjitlik, ravon tezlanish va yangi davr.",
      power: "Ikki elektr motor · 577 ot kuchi · 900 N·m",
      highlights: ["≈ 102 kWh batareya", "WLTP bo‘yicha 530 km gacha", "Starlight Doors"],
      d: {
        exterior: "Ikki eshikli uzun kupe, yoritiladigan tik panjara va aerodinamik silliq yuza (≈ 0.25 Cd). Orqa o‘ralgan ‘coach door’ eshiklar yo‘lovchiga qulaylik beradi.",
        interior: "‘Starlight Doors’ — eshik panellaridagi yulduzli yoritish, qo‘lda tikilgan teri va yog‘och. Salon yengil va keng.",
        comfort: "Elektr yurishning jimjitligi va Planar osma ‘uchib borayotgandek’ his beradi. Salon iqlimi oldindan sozlanadi.",
        tech: "Rolls-Royce’ning ‘Spirit’ axborot tizimi, raqamli asboblar paneli, 4 g‘ildirakli rul va 195 kW gacha DC tez zaryadlash.",
        safety: "To‘qnashuvdan ogohlantirish, ko‘r nuqta nazorati, yo‘lak ushlab turish, 360° kameralar va faol kruiz-nazorat.",
        power: "Ikki elektr motor jami ≈ 577 ot kuchi va 900 N·m moment beradi. ≈ 102 kWh batareya, WLTP bo‘yicha ≈ 530 km gacha yurish masofasi."
      },
      specs: [["Tizim", "Ikki elektr motor (AWD)"], ["Quvvat", "577 hp (585 PS)"], ["Moment", "900 N·m"], ["0–100 km/soat", "≈ 4.5 s"], ["Batareya", "≈ 102 kWh"], ["Masofa (WLTP)", "≈ 530 km gacha"], ["Uzunligi", "≈ 5 475 mm"]]
    },
    {
      id: "blackbadge",
      name: "Rolls-Royce Black Badge",
      badge: "Black Badge",
      ev: false,
      short: "Brendning qorong‘i, jasur tomoni: Ghost va Cullinan’ning kuchaytirilgan Black Badge variantlari.",
      power: "6.75 L twin-turbo V12 · 592 ot kuchi · 900 N·m",
      highlights: ["Qora xrom detallar", "Kuchaytirilgan V12", "Teskari ranglardagi RR emblemasi"],
      d: {
        exterior: "Qora xromlangan elementlar, qora Spirit of Ecstasy va teskari ranglardagi ‘RR’ emblemasi — Black Badge’ning asosiy belgisi.",
        interior: "Qora teri, texnik tolali (technical fibre) bezaklar va qorong‘i metall detallar sport ruhidagi salonni yaratadi.",
        comfort: "Hashamat saqlanadi, ammo uzatma va osma biroz jadalroq sozlangan; ‘Low’ tugmasi uzatmani tezkorroq qiladi.",
        tech: "Kuchaytirilgan dvigatel, qayta sozlangan uzatma va tormoz, shuningdek Ghost/Cullinan’ning barcha zamonaviy tizimlari.",
        safety: "Faol kruiz-nazorat, ko‘r nuqta va to‘qnashuv ogohlantirishi, 360° kameralar va Night Vision.",
        power: "6.75 litrli twin-turbo V12, ≈ 592 ot kuchi (600 PS) va 900 N·m moment; 8 pog‘onali avtomat, to‘liq yuritma."
      },
      specs: [["Dvigatel", "6.75 L twin-turbo V12"], ["Quvvat", "≈ 592 hp (600 PS)"], ["Moment", "900 N·m"], ["0–100 km/soat", "≈ 4.8–5.0 s"], ["Uzatma", "8 pog‘onali avtomat"], ["Yuritma", "To‘liq (AWD)"], ["Variantlar", "Ghost, Cullinan, Spectre"]]
    },
    {
      id: "phantomewb",
      name: "Rolls-Royce Phantom Extended",
      badge: "Uzaytirilgan baza",
      ev: false,
      short: "Orqa o‘rindiqda mutlaq erkinlik: Phantom’ning uzaytirilgan bazali varianti.",
      power: "6.75 L twin-turbo V12 · 563 ot kuchi · 900 N·m",
      highlights: ["Baza ≈ 220 mm uzunroq", "Orqa yo‘lovchilar uchun ko‘proq joy", "Ixtiyoriy ‘Privacy Suite’"],
      d: {
        exterior: "Standart Phantom’dan ≈ 220 mm uzun kuzov: orqa eshiklar kengroq, siluet yanada cho‘zilgan va viqorli.",
        interior: "Orqa qatorda ortiqcha oyoq joyi, ixtiyoriy ‘Privacy Suite’ (oldingi va orqa qismni ajratuvchi bo‘lim) va qo‘lda ishlangan bezaklar.",
        comfort: "Eng yuqori darajadagi orqa o‘rindiq qulayligi: keng joy, jimjitlik va Planar osma.",
        tech: "Laserli faralar, head-up displey, faol kruiz-nazorat va to‘rt g‘ildirakli rul.",
        safety: "To‘qnashuvdan ogohlantirish, Night Vision, 360° kameralar, ko‘r nuqta nazorati.",
        power: "6.75 litrli twin-turbo V12, 563 ot kuchi, 900 N·m moment; 8 pog‘onali avtomat."
      },
      specs: [["Dvigatel", "6.75 L twin-turbo V12"], ["Quvvat", "563 hp (571 PS)"], ["Moment", "900 N·m"], ["0–100 km/soat", "≈ 5.4 s"], ["Uzatma", "8 pog‘onali avtomat"], ["Yuritma", "Orqa g‘ildirak"], ["Uzunligi", "≈ 5 982 mm"]]
    }
  ];

  /* Rasm manbalari:
     1) files  — Wikimedia Commons’dagi aniq fayl nomlari
     2) wiki   — Wikipedia maqolasining bosh rasmi (API)
     3) search — Wikimedia Commons qidiruvi (API)
     4) SVG zaxira rasm (hech narsa yuklanmasa) */
  const IMG = {
    phantom: { label: "ROLLS-ROYCE PHANTOM", alt: "Rolls-Royce Phantom VIII oldindan ko‘rinishi", caption: "Phantom",
      files: ["2019 Rolls-Royce Phantom V12 Automatic 6.75.jpg", "Rolls-Royce Phantom VIII 001.jpg"],
      wiki: "Rolls-Royce_Phantom_VIII", search: "Rolls-Royce Phantom VIII" },
    ghost: { label: "ROLLS-ROYCE GHOST", alt: "Rolls-Royce Ghost sedani", caption: "Ghost",
      files: ["2021 Rolls-Royce Ghost V12 Automatic 6.75.jpg"],
      wiki: "Rolls-Royce_Ghost_(2020)", search: "Rolls-Royce Ghost 2021" },
    cullinan: { label: "ROLLS-ROYCE CULLINAN", alt: "Rolls-Royce Cullinan SUV", caption: "Cullinan",
      files: ["2018 Rolls-Royce Cullinan.jpg"],
      wiki: "Rolls-Royce_Cullinan", search: "Rolls-Royce Cullinan" },
    spectre: { label: "ROLLS-ROYCE SPECTRE", alt: "Rolls-Royce Spectre elektr kupe", caption: "Spectre",
      files: ["Rolls-Royce Spectre IAA 2023 1X7A0752.jpg"],
      wiki: "Rolls-Royce_Spectre", search: "Rolls-Royce Spectre" },
    blackbadge: { label: "ROLLS-ROYCE BLACK BADGE", alt: "Rolls-Royce Black Badge avtomobili", caption: "Black Badge",
      files: [], wiki: "", search: "Rolls-Royce Black Badge" },
    phantomewb: { label: "ROLLS-ROYCE PHANTOM EXTENDED", alt: "Rolls-Royce Phantom uzaytirilgan bazali varianti", caption: "Phantom Extended",
      files: ["Geneva International Motor Show 2018, Le Grand-Saconnex (1X7A9741).jpg"],
      wiki: "", search: "Rolls-Royce Phantom Extended Wheelbase" },
    spirit: { label: "SPIRIT OF ECSTASY", alt: "Rolls-Royce Spirit of Ecstasy haykalchasi", caption: "Spirit of Ecstasy",
      files: [], wiki: "Spirit_of_Ecstasy", search: "Rolls-Royce Spirit of Ecstasy" },
    silverghost: { label: "SILVER GHOST", alt: "Tarixiy Rolls-Royce Silver Ghost", caption: "Silver Ghost",
      files: [], wiki: "Rolls-Royce_Silver_Ghost", search: "Rolls-Royce Silver Ghost" },
    phantom1: { label: "PHANTOM I", alt: "1927-yilgi Rolls-Royce Phantom I", caption: "Phantom I (1927)",
      files: ["1927 Rolls Royce Phantom I Windovers Limousine (43903386944).jpg"],
      wiki: "Rolls-Royce_Phantom_I", search: "Rolls-Royce Phantom I" }
  };
  Object.keys(IMG).forEach((key) => { IMG[key].key = key; });

  const GALLERY = ["phantom", "ghost", "cullinan", "spectre", "blackbadge", "phantomewb", "spirit", "silverghost", "phantom1"];

  const SECTIONS = [
    { id: "home", name: "Home", keywords: "bosh sahifa" },
    { id: "models", name: "Models", keywords: "modellar avtomobillar collection" },
    { id: "about", name: "About Us", keywords: "tarix history biz haqimizda" },
    { id: "gallery", name: "Gallery", keywords: "galereya rasmlar" },
    { id: "features", name: "Features", keywords: "xususiyatlar" },
    { id: "contact", name: "Contact", keywords: "aloqa telegram" }
  ];

  /* =========================================================
     2. RASMLARNI YUKLASH VA ZAXIRA MEXANIZMI
     ========================================================= */
  const loadedUrl = {};   // key -> ishlagan URL
  const apiCache = {};    // key -> Promise<string[]>

  function svgFallback(label) {
    const safe = String(label).replace(/[<>&"']/g, "");
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1c1a14"/><stop offset="1" stop-color="#060606"/></linearGradient></defs>' +
      '<rect width="1200" height="750" fill="url(#g)"/>' +
      '<path d="M170 500V470Q175 430 300 420L420 345Q470 305 560 300H760Q840 305 900 345L990 420Q1050 428 1050 480V500Z" fill="none" stroke="#c9a24b" stroke-width="3" opacity=".75"/>' +
      '<circle cx="340" cy="500" r="55" fill="#060606" stroke="#c9a24b" stroke-width="3"/>' +
      '<circle cx="880" cy="500" r="55" fill="#060606" stroke="#c9a24b" stroke-width="3"/>' +
      '<text x="600" y="640" text-anchor="middle" font-family="Georgia,serif" font-size="38" letter-spacing="8" fill="#c9a24b">' + safe + "</text></svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function commonsFileUrl(name) {
    return "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(name.replace(/ /g, "_")) + "?width=1400";
  }

  async function getJSON(url, timeoutMs = 9000) {
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
    try {
      const res = await fetch(url, ctrl ? { signal: ctrl.signal } : undefined);
      if (!res.ok) throw new Error("HTTP " + res.status);
      return await res.json();
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  async function wikiLeadImage(title) {
    const data = await getJSON("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(title));
    const out = [];
    if (data && data.thumbnail && data.thumbnail.source) {
      out.push(data.thumbnail.source.replace(/\/\d+px-/, "/1280px-"));
      out.push(data.thumbnail.source);
    }
    if (data && data.originalimage && data.originalimage.source) out.push(data.originalimage.source);
    return out;
  }

  async function commonsSearch(query) {
    const url = "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=10" +
      "&gsrsearch=" + encodeURIComponent(query + " filetype:bitmap") + "&prop=imageinfo&iiprop=url|mime&iiurlwidth=1400";
    const data = await getJSON(url);
    const pages = Object.values((data && data.query && data.query.pages) || {}).sort((a, b) => (a.index || 0) - (b.index || 0));
    return pages
      .filter((p) => {
        const info = p.imageinfo && p.imageinfo[0];
        return info && /jpeg/i.test(info.mime || "") && !/logo|diagram|engine|chassis|dashboard|map|stamp|coin|poster/i.test(p.title || "");
      })
      .map((p) => p.imageinfo[0].thumburl || p.imageinfo[0].url);
  }

  function fetchApiSources(item) {
    if (!apiCache[item.key]) {
      const jobs = [];
      if (item.wiki) jobs.push(wikiLeadImage(item.wiki));
      if (item.search) jobs.push(commonsSearch(item.search));
      apiCache[item.key] = Promise.all(jobs.map((j) => j.catch(() => [])))
        .then((lists) => Array.from(new Set(lists.flat())))
        .catch(() => []);
    }
    return apiCache[item.key];
  }

  /* Rasmni elementga biriktiradi: fayl -> API -> SVG zaxira */
  function attachImage(img, item) {
    if (!img || !item) return;
    clearTimeout(img._rrTimer);
    img.classList.remove("is-loaded");
    delete img.dataset.fallback;
    img.alt = item.alt;

    const queue = item.files.map(commonsFileUrl);
    let apiTried = false;
    let token = (img._rrToken = (img._rrToken || 0) + 1);

    const useFallback = () => {
      img.dataset.fallback = "1";
      img.onerror = null;
      img.src = svgFallback(item.label);
    };

    const tryNext = async () => {
      if (token !== img._rrToken) return;
      clearTimeout(img._rrTimer);
      if (!queue.length && !apiTried) {
        apiTried = true;
        const extra = await fetchApiSources(item);
        if (token !== img._rrToken) return;
        queue.push(...extra);
      }
      if (!queue.length) { useFallback(); return; }
      img.src = queue.shift();
      img._rrTimer = setTimeout(() => {
        if (token === img._rrToken && !img.dataset.fallback && !(img.complete && img.naturalWidth)) tryNext();
      }, 9000);
    };

    img.onload = () => {
      if (token !== img._rrToken) return;
      clearTimeout(img._rrTimer);
      img.classList.add("is-loaded");
      if (!img.dataset.fallback) loadedUrl[item.key] = img.currentSrc || img.src;
    };
    img.onerror = tryNext;

    if (loadedUrl[item.key]) {
      img.src = loadedUrl[item.key];
    } else {
      tryNext();
    }
  }

  /* =========================================================
     3. UI YORDAMCHILARI: toast, modal, qatlamlar
     ========================================================= */
  function toast(message, type = "success") {
    const box = $("#toasts");
    if (!box) return;
    const el = document.createElement("div");
    el.className = "toast " + (type === "success" ? "" : type);
    el.setAttribute("role", "status");
    el.textContent = message;
    box.appendChild(el);
    setTimeout(() => {
      el.classList.add("is-leaving");
      setTimeout(() => el.remove(), 450);
    }, 4200);
  }

  const openLayers = [];
  const lastFocus = new Map();

  function syncScrollLock() {
    document.body.classList.toggle("no-scroll", openLayers.length > 0);
  }

  function openModal(el, focusSel) {
    if (!el) return;
    clearTimeout(el._closeTimer);
    lastFocus.set(el, document.activeElement);
    el.hidden = false;
    requestAnimationFrame(() => {
      el.classList.add("is-open");
      const target = (focusSel && $(focusSel, el)) || $(".modal-x", el);
      if (target) target.focus({ preventScroll: true });
    });
    if (!openLayers.includes(el)) openLayers.push(el);
    syncScrollLock();
  }

  function closeModal(el) {
    if (!el || el.hidden) return;
    el.classList.remove("is-open");
    const i = openLayers.indexOf(el);
    if (i > -1) openLayers.splice(i, 1);
    syncScrollLock();
    el._closeTimer = setTimeout(() => { el.hidden = true; }, 380);
    const prev = lastFocus.get(el);
    if (prev && typeof prev.focus === "function") prev.focus({ preventScroll: true });
  }

  /* ---------- Yon menyu ---------- */
  const sidePanel = $("#sidePanel");
  const scrim = $("#scrim");

  function openMenu() {
    closeMobileNav();
    sidePanel.classList.add("is-open");
    scrim.classList.add("is-open");
    sidePanel.setAttribute("aria-hidden", "false");
    if (!openLayers.includes(sidePanel)) openLayers.push(sidePanel);
    syncScrollLock();
    const first = $(".side-link", sidePanel);
    if (first) first.focus({ preventScroll: true });
  }
  function closeMenu() {
    if (!sidePanel.classList.contains("is-open")) return;
    sidePanel.classList.remove("is-open");
    scrim.classList.remove("is-open");
    sidePanel.setAttribute("aria-hidden", "true");
    const i = openLayers.indexOf(sidePanel);
    if (i > -1) openLayers.splice(i, 1);
    syncScrollLock();
  }

  /* ---------- Mobil navigatsiya (hamburger) ---------- */
  const hamburger = $("#hamburger");
  const navLinks = $("#navLinks");
  function closeMobileNav() {
    navLinks.classList.remove("is-open");
    hamburger.classList.remove("is-open");
    hamburger.setAttribute("aria-expanded", "false");
  }
  hamburger.addEventListener("click", () => {
    const open = navLinks.classList.toggle("is-open");
    hamburger.classList.toggle("is-open", open);
    hamburger.setAttribute("aria-expanded", String(open));
  });

  /* =========================================================
     4. NAVBAR: scroll holati, aktiv havola, silliq scroll
     ========================================================= */
  const navbar = $("#navbar");
  let ticking = false;

  function onScroll() {
    navbar.classList.toggle("is-scrolled", window.scrollY > 40);
    let current = SECTIONS[0].id;
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el && el.getBoundingClientRect().top <= 140) current = s.id;
    });
    $$(".nav-link[data-section]").forEach((a) => a.classList.toggle("is-active", a.dataset.section === current));
    ticking = false;
  }
  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });

  function scrollToId(id) {
    const target = document.getElementById(id);
    if (!target) return;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    try { history.replaceState(null, "", "#" + id); } catch (e) { /* file:// da bo‘lishi mumkin */ }
  }

  /* =========================================================
     5. AVTOMOBIL KARTALARI
     ========================================================= */
  function renderCars() {
    const grid = $("#carGrid");
    grid.innerHTML = CARS.map((c, i) => `
      <article class="car-card reveal" style="--d:${(i % 3) * 0.08}s" data-id="${c.id}">
        <div class="car-media">
          <img data-car-img="${c.id}" alt="" loading="lazy" decoding="async">
          <span class="car-tag">${c.badge}</span>
        </div>
        <div class="car-body">
          <h3>${c.name}</h3>
          <p class="car-desc">${c.short}</p>
          <p class="car-power"><i class="fa-solid ${c.ev ? "fa-bolt" : "fa-gears"}"></i>${c.power}</p>
          <ul class="car-feats">${c.highlights.map((h) => `<li><i class="fa-solid fa-diamond"></i>${h}</li>`).join("")}</ul>
          <div class="car-actions">
            <button type="button" class="btn btn-ghost" data-action="open-detail" data-car="${c.id}">Batafsil ma’lumot</button>
            <button type="button" class="btn btn-buy" data-action="open-buy" data-car="${c.id}">Buy Now</button>
          </div>
        </div>
      </article>`).join("");

    $$("img[data-car-img]", grid).forEach((img) => attachImage(img, IMG[img.dataset.carImg]));
  }

  /* ---------- Batafsil oyna ---------- */
  function openDetail(id) {
    const c = CARS.find((x) => x.id === id);
    if (!c) return;
    closeMenu();
    const secs = [
      ["fa-car-side", "Tashqi dizayn", c.d.exterior],
      ["fa-couch", "Salon dizayni", c.d.interior],
      ["fa-feather", "Komfort", c.d.comfort],
      ["fa-microchip", "Texnologiyalar", c.d.tech],
      ["fa-shield-halved", "Xavfsizlik tizimlari", c.d.safety],
      [c.ev ? "fa-bolt" : "fa-gears", c.ev ? "Elektr tizimi" : "Dvigatel", c.d.power]
    ];
    $("#detailBody").innerHTML = `
      <div class="detail-grid">
        <div class="detail-aside">
          <div class="detail-media"><img id="detailImg" alt=""></div>
          <div class="detail-aside-body">
            <h3 style="margin-bottom:.6rem">Texnik xususiyatlar</h3>
            <table class="spec-table"><tbody>
              ${c.specs.map((s) => `<tr><th scope="row">${s[0]}</th><td>${s[1]}</td></tr>`).join("")}
            </tbody></table>
            <p class="spec-note">Qiymatlar taxminiy; bozor va yil bo‘yicha farq qilishi mumkin.</p>
          </div>
        </div>
        <div class="detail-main">
          <h2>${c.name}</h2>
          <p class="detail-sub">${c.short}</p>
          <div class="detail-sections">
            ${secs.map((s) => `<div class="detail-sec"><i class="fa-solid ${s[0]}"></i><div><h3>${s[1]}</h3><p>${s[2]}</p></div></div>`).join("")}
          </div>
          <div class="detail-actions">
            <button type="button" class="btn btn-buy" data-action="open-buy" data-car="${c.id}">Buy Now</button>
            <button type="button" class="btn btn-ghost" data-close>Yopish</button>
          </div>
        </div>
      </div>`;
    attachImage($("#detailImg"), IMG[c.id]);
    openModal($("#detailModal"));
  }

  /* =========================================================
     6. FORMA TEKSHIRUVI
     ========================================================= */
  const rules = {
    required: (v) => (v ? "" : "Bu maydon to‘ldirilishi shart."),
    name: (v) => {
      if (!v) return "Bu maydon to‘ldirilishi shart.";
      if (v.length < 2) return "Kamida 2 ta belgi kiriting.";
      if (!/^[\p{L}\s'’‘`-]+$/u.test(v)) return "Faqat harflardan foydalaning.";
      return "";
    },
    email: (v) => {
      if (!v) return "Email kiriting.";
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Email formati noto‘g‘ri (masalan: ism@mail.com).";
    },
    phone: (v) => {
      if (!v) return "Telefon raqamini kiriting.";
      const digits = v.replace(/\D/g, "");
      if (!/^\+?[\d\s()-]+$/.test(v)) return "Telefon raqamida faqat raqam, +, bo‘sh joy va () - bo‘lishi mumkin.";
      return digits.length >= 9 && digits.length <= 15 ? "" : "Telefon raqami 9–15 ta raqamdan iborat bo‘lsin.";
    },
    password: (v) => {
      if (!v) return "Parol kiriting.";
      if (v.length < 8) return "Parol kamida 8 ta belgidan iborat bo‘lsin.";
      if (!/[A-Za-z]/.test(v) || !/\d/.test(v)) return "Parolda kamida bitta harf va bitta raqam bo‘lsin.";
      return "";
    },
    message: (v) => (v.length >= 10 ? "" : "Xabar kamida 10 ta belgidan iborat bo‘lsin."),
    optional: () => ""
  };

  function setFieldError(input, msg) {
    const field = input.closest(".field");
    const out = field && $(".field-error", field);
    if (field) field.classList.toggle("has-error", Boolean(msg));
    if (out) out.textContent = msg || "";
    if (msg) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
  }

  /* schema: { inputName: ruleName } — xato bo‘lsa false qaytaradi */
  function validateForm(form, schema) {
    let firstBad = null;
    Object.keys(schema).forEach((name) => {
      const input = form.elements[name];
      if (!input) return;
      const raw = input.value;
      const value = name === "password" ? raw : raw.trim();
      const msg = rules[schema[name]](value);
      setFieldError(input, msg);
      if (msg && !firstBad) firstBad = input;
    });
    if (firstBad) firstBad.focus();
    return !firstBad;
  }

  function clearFormErrors(form) {
    $$(".field", form).forEach((f) => {
      f.classList.remove("has-error");
      const out = $(".field-error", f);
      if (out) out.textContent = "";
    });
    $$("[aria-invalid]", form).forEach((i) => i.removeAttribute("aria-invalid"));
  }

  document.addEventListener("input", (e) => {
    if (e.target.closest && e.target.closest(".field.has-error")) setFieldError(e.target, "");
  });

  /* =========================================================
     7. RO‘YXATDAN O‘TISH VA LOGIN (demo, LocalStorage)
     ========================================================= */
  const authModal = $("#authModal");
  const registerForm = $("#registerForm");
  const loginForm = $("#loginForm");

  async function hashPassword(password, email) {
    const data = email.toLowerCase() + "::" + password;
    try {
      if (window.crypto && window.crypto.subtle && window.TextEncoder) {
        const buf = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(data));
        return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
      }
    } catch (e) { /* zaxira usulga o‘tamiz */ }
    let h = 5381;
    for (let i = 0; i < data.length; i++) h = ((h << 5) + h + data.charCodeAt(i)) | 0;
    return "x" + (h >>> 0).toString(16);
  }

  function showAuthTab(tab) {
    const isRegister = tab === "register";
    registerForm.hidden = !isRegister;
    loginForm.hidden = isRegister;
    $("#authTitle").textContent = isRegister ? "Register" : "Login";
    $$(".tab", authModal).forEach((t) => {
      const active = t.dataset.tab === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    clearFormErrors(registerForm);
    clearFormErrors(loginForm);
  }

  function openAuth(tab) {
    closeMenu();
    closeMobileNav();
    showAuthTab(tab);
    openModal(authModal, tab === "register" ? "#rFirst" : "#lEmail");
  }

  function currentUser() {
    const email = store.get("rr_session", null);
    if (!email) return null;
    return store.get("rr_users", []).find((u) => u.email === email) || null;
  }

  function renderUser() {
    const user = currentUser();
    const area = $("#userArea");
    const regBtn = $("#registerBtn");
    $$(".nav-mobile-only").forEach((b) => {
      b.textContent = user ? "Logout" : "Register";
      b.dataset.action = user ? "logout" : "open-register";
    });
    if (user) {
      area.hidden = false;
      area.innerHTML = "";
      const name = document.createElement("span");
      name.className = "user-name";
      name.textContent = "Salom, " + user.first;
      const out = document.createElement("button");
      out.type = "button";
      out.className = "btn btn-outline btn-sm";
      out.dataset.action = "logout";
      out.textContent = "Logout";
      area.append(name, out);
      regBtn.hidden = true;
    } else {
      area.hidden = true;
      area.innerHTML = "";
      regBtn.hidden = false;
    }
  }

  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const ok = validateForm(registerForm, { first: "name", last: "name", email: "email", phone: "phone", password: "password" });
    if (!ok) return;

    const f = registerForm.elements;
    const email = f.email.value.trim().toLowerCase();
    const users = store.get("rr_users", []);
    if (users.some((u) => u.email === email)) {
      setFieldError(f.email, "Bu email allaqachon ro‘yxatdan o‘tgan. Login qiling.");
      f.email.focus();
      return;
    }
    users.push({
      first: f.first.value.trim(),
      last: f.last.value.trim(),
      email,
      phone: f.phone.value.trim(),
      passHash: await hashPassword(f.password.value, email),
      createdAt: new Date().toISOString()
    });
    if (!store.set("rr_users", users)) {
      toast("Brauzer ma’lumotni saqlashga ruxsat bermadi (LocalStorage o‘chiq).", "error");
      return;
    }
    store.set("rr_session", email);
    registerForm.reset();
    closeModal(authModal);
    renderUser();
    toast("Muvaffaqiyatli ro‘yxatdan o‘tdingiz! Xush kelibsiz, " + users[users.length - 1].first + ".");
  });

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!validateForm(loginForm, { email: "email", password: "required" })) return;
    const f = loginForm.elements;
    const email = f.email.value.trim().toLowerCase();
    const user = store.get("rr_users", []).find((u) => u.email === email);
    if (!user) {
      setFieldError(f.email, "Bunday email topilmadi. Avval ro‘yxatdan o‘ting.");
      f.email.focus();
      return;
    }
    const hash = await hashPassword(f.password.value, email);
    if (hash !== user.passHash) {
      setFieldError(f.password, "Parol noto‘g‘ri.");
      f.password.focus();
      return;
    }
    store.set("rr_session", email);
    loginForm.reset();
    closeModal(authModal);
    renderUser();
    toast("Xush kelibsiz, " + user.first + "!");
  });

  function logout() {
    store.remove("rr_session");
    renderUser();
    closeMobileNav();
    toast("Akkauntdan chiqdingiz.", "info");
  }

  /* Parolni ko‘rsatish / yashirish */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-toggle-pass]");
    if (!btn) return;
    const input = $("input", btn.parentElement);
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    btn.innerHTML = show ? '<i class="fa-regular fa-eye-slash"></i>' : '<i class="fa-regular fa-eye"></i>';
    btn.setAttribute("aria-label", show ? "Parolni yashirish" : "Parolni ko‘rsatish");
  });

  /* =========================================================
     8. BUY NOW — DEMO BUYURTMA
     ========================================================= */
  const buyModal = $("#buyModal");
  const buyForm = $("#buyForm");

  function fillCarSelect() {
    $("#bCar").innerHTML = '<option value="">Avtomobilni tanlang</option>' +
      CARS.map((c) => `<option value="${c.id}">${c.name}</option>`).join("");
  }

  function openBuy(carId) {
    closeMenu();
    closeModal($("#detailModal"));
    clearFormErrors(buyForm);
    buyForm.hidden = false;
    $("#buySuccess").hidden = true;
    $(".demo-banner", buyModal).hidden = false;
    buyForm.elements.car.value = carId || "";
    const user = currentUser();
    if (user) {
      if (!buyForm.elements.name.value) buyForm.elements.name.value = user.first + " " + user.last;
      if (!buyForm.elements.email.value) buyForm.elements.email.value = user.email;
      if (!buyForm.elements.phone.value) buyForm.elements.phone.value = user.phone;
    }
    openModal(buyModal, "#bName");
  }

  buyForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = validateForm(buyForm, { name: "name", phone: "phone", email: "email", car: "required", message: "optional" });
    if (!ok) return;
    const f = buyForm.elements;
    const car = CARS.find((c) => c.id === f.car.value);
    const orderId = "DEMO-" + Date.now().toString(36).toUpperCase();
    const orders = store.get("rr_demo_orders", []);
    orders.push({ id: orderId, name: f.name.value.trim(), phone: f.phone.value.trim(), email: f.email.value.trim(), car: car ? car.name : "", message: f.message.value.trim(), createdAt: new Date().toISOString() });
    store.set("rr_demo_orders", orders);

    $("#buySuccessText").textContent =
      "“" + (car ? car.name : "Avtomobil") + "” uchun demo so‘rovingiz saqlandi (" + orderId + "). " +
      "Bu portfolio loyiha — haqiqiy buyurtma yuborilmadi, to‘lov olinmadi va avtomobil sotib olinmadi.";
    buyForm.hidden = true;
    $(".demo-banner", buyModal).hidden = true;
    $("#buySuccess").hidden = false;
    buyForm.reset();
    toast("Demo so‘rov saqlandi.", "info");
  });

  /* =========================================================
     9. ALOQA FORMASI
     ========================================================= */
  const contactForm = $("#contactForm");
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateForm(contactForm, { name: "name", email: "email", message: "message" })) return;
    const f = contactForm.elements;
    const list = store.get("rr_messages", []);
    list.push({ name: f.name.value.trim(), email: f.email.value.trim(), message: f.message.value.trim(), createdAt: new Date().toISOString() });
    store.set("rr_messages", list);
    contactForm.reset();
    toast("Xabaringiz saqlandi. Rahmat!");
  });

  /* =========================================================
     10. GALEREYA VA LIGHTBOX
     ========================================================= */
  const lightbox = $("#lightbox");
  const lbImg = $("#lbImg");
  let lbIndex = 0;

  function renderGallery() {
    const grid = $("#galleryGrid");
    grid.innerHTML = GALLERY.map((key, i) => `
      <button type="button" class="gallery-item reveal" style="--d:${(i % 3) * 0.08}s" data-index="${i}" aria-label="${IMG[key].caption} rasmini kattalashtirish">
        <img data-gal="${key}" alt="" loading="lazy" decoding="async">
        <span class="gallery-cap">${IMG[key].caption}</span>
      </button>`).join("");
    $$("img[data-gal]", grid).forEach((img) => attachImage(img, IMG[img.dataset.gal]));
  }

  function showLightbox(i) {
    lbIndex = (i + GALLERY.length) % GALLERY.length;
    const item = IMG[GALLERY[lbIndex]];
    attachImage(lbImg, item);
    $("#lbCaption").textContent = item.caption;
    $("#lbCount").textContent = (lbIndex + 1) + " / " + GALLERY.length;
  }

  function openLightbox(i) {
    showLightbox(i);
    openModal(lightbox, "#lbNext");
  }

  $("#lbPrev").addEventListener("click", () => showLightbox(lbIndex - 1));
  $("#lbNext").addEventListener("click", () => showLightbox(lbIndex + 1));

  /* =========================================================
     11. QIDIRUV
     ========================================================= */
  const searchModal = $("#searchModal");
  const searchInput = $("#searchInput");
  const searchResults = $("#searchResults");

  function runSearch(term) {
    const q = term.trim().toLowerCase();
    const items = [
      ...CARS.map((c) => ({ type: "car", id: c.id, title: c.name, sub: c.badge, hay: (c.name + " " + c.badge + " " + c.short + " " + c.power).toLowerCase() })),
      ...SECTIONS.map((s) => ({ type: "section", id: s.id, title: s.name, sub: "Bo‘lim", hay: (s.name + " " + s.keywords).toLowerCase() }))
    ];
    const found = q ? items.filter((it) => it.hay.includes(q)) : items.filter((it) => it.type === "car");
    searchResults.innerHTML = "";
    if (!found.length) {
      const li = document.createElement("li");
      li.className = "search-empty";
      li.textContent = "“" + term.trim() + "” bo‘yicha hech narsa topilmadi.";
      searchResults.appendChild(li);
      return;
    }
    found.slice(0, 10).forEach((it) => {
      const li = document.createElement("li");
      const b = document.createElement("button");
      b.type = "button";
      b.dataset.kind = it.type;
      b.dataset.id = it.id;
      const t = document.createElement("span");
      t.textContent = it.title;
      const s = document.createElement("small");
      s.textContent = it.sub;
      b.append(t, s);
      li.appendChild(b);
      searchResults.appendChild(li);
    });
  }

  searchInput.addEventListener("input", () => runSearch(searchInput.value));
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const first = $("button", searchResults);
      if (first) first.click();
    }
  });
  searchResults.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    closeModal(searchModal);
    if (b.dataset.kind === "car") openDetail(b.dataset.id);
    else setTimeout(() => scrollToId(b.dataset.id), 120);
  });

  function openSearch() {
    closeMobileNav();
    searchInput.value = "";
    runSearch("");
    openModal(searchModal, "#searchInput");
  }

  /* =========================================================
     12. GLOBAL HODISALAR (event delegation)
     ========================================================= */
  document.addEventListener("click", (e) => {
    /* modal yopish: X tugmasi yoki tashqi fon */
    const closer = e.target.closest("[data-close]");
    if (closer) {
      closeModal(closer.closest(".modal"));
      return;
    }

    /* tablar (Register / Login) */
    const tabBtn = e.target.closest("[data-tab]");
    if (tabBtn) { showAuthTab(tabBtn.dataset.tab); return; }

    /* harakat tugmalari */
    const actionEl = e.target.closest("[data-action]");
    if (actionEl) {
      const car = actionEl.dataset.car;
      switch (actionEl.dataset.action) {
        case "open-register": openAuth("register"); break;
        case "open-login": openAuth("login"); break;
        case "open-menu": openMenu(); break;
        case "close-menu": closeMenu(); break;
        case "open-search": openSearch(); break;
        case "open-detail": openDetail(car); break;
        case "open-buy": openBuy(car); break;
        case "logout": logout(); break;
        default: break;
      }
      return;
    }

    /* galereya rasmi */
    const gal = e.target.closest(".gallery-item");
    if (gal) { openLightbox(Number(gal.dataset.index)); return; }

    /* ichki havolalar (#section) */
    const link = e.target.closest('a[href^="#"]');
    if (link) {
      const id = link.getAttribute("href").slice(1);
      if (id && document.getElementById(id)) {
        e.preventDefault();
        closeMenu();
        closeMobileNav();
        scrollToId(id);
      }
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && openLayers.length) {
      const top = openLayers[openLayers.length - 1];
      if (top === sidePanel) closeMenu(); else closeModal(top);
      return;
    }
    if (!lightbox.hidden && lightbox.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") showLightbox(lbIndex - 1);
      if (e.key === "ArrowRight") showLightbox(lbIndex + 1);
    }
  });

  /* Lightbox: telefonda surish (swipe) */
  let touchX = null;
  lightbox.addEventListener("touchstart", (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
  lightbox.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) showLightbox(lbIndex + (dx < 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });

  /* Katta ekranga o‘tganda mobil menyu yopilsin */
  window.addEventListener("resize", () => { if (window.innerWidth > 1024) closeMobileNav(); });

  /* =========================================================
     13. SCROLL ANIMATSIYA
     ========================================================= */
  function initReveal() {
    const items = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    items.forEach((el) => io.observe(el));
  }

  /* =========================================================
     14. ISHGA TUSHIRISH
     ========================================================= */
  function init() {
    $("#year").textContent = String(new Date().getFullYear());
    renderCars();
    renderGallery();
    fillCarSelect();
    renderUser();
    attachImage($("#heroImg"), IMG.phantom);
    initReveal();
    onScroll();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
