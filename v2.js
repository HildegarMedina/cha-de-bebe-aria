(() => {
  "use strict";

  const copy = {
    "pt": {
        "title": "Uma carta para você · Chá da Aria",
        "description": "Abra sua carta: o chá de bebê da Aria será em 12 de dezembro de 2026.",
        "whisper": "Uma cartinha para você.",
        "toYou": "Para você,",
        "addressNote": "que já faz parte da nossa história.",
        "sender": "com carinho, a família da Aria",
        "postage": "FEITO DE AMOR",
        "openHint": "Toque no coração para abrir a carta",
        "openEnvelope": "Abrir a carta do chá de bebê da Aria",
        "closeEnvelope": "Dobrar e guardar a carta",
        "opening": "Abrindo a sua carta…",
        "opened": "A carta está aberta. Um convite para o chá de bebê da Aria.",
        "closed": "A carta foi guardada no envelope. Você pode abri-la de novo.",
        "prelude": "um amor pequenininho vem aí",
        "event": "Chá de bebê da",
        "caption": "pequena no tamanho, infinita no amor.",
        "rainbow": "Arco-íris rosa, pêssego, amarelo, verde e lilás com duas nuvenzinhas",
        "salutation": "Oi, gente querida!",
        "message": "A nossa menina está chegando. E, antes dos primeiros passos, já queremos cercar a Aria de gente que vai caminhar com ela pela vida.",
        "invite": "Em dezembro, vamos celebrar o seu chá de bebê. Queremos você com a gente para viver esse comecinho.",
        "directions": "Como chegar",
        "signature": "Com carinho,\na família da Aria",
        "lastLine": "A gente já está contando os abraços."
    },
    "es": {
        "title": "Una carta para ti · Chá de Aria",
        "description": "Abre tu carta: el baby shower de Aria será el 12 de diciembre de 2026.",
        "whisper": "Una cartita para ti.",
        "toYou": "Para ti,",
        "addressNote": "que ya eres parte de nuestra historia.",
        "sender": "con cariño, la familia de Aria",
        "postage": "HECHO DE AMOR",
        "openHint": "Toca el corazón para abrir la carta",
        "openEnvelope": "Abrir la carta del baby shower de Aria",
        "closeEnvelope": "Doblar y guardar la carta",
        "opening": "Abriendo tu carta…",
        "opened": "La carta está abierta. Una invitación al baby shower de Aria.",
        "closed": "La carta está guardada en el sobre. Puedes volver a abrirla.",
        "prelude": "un amor pequeñito está por llegar",
        "event": "Baby shower de",
        "caption": "pequeña en tamaño, infinita en amor.",
        "rainbow": "Arcoíris rosa, melocotón, amarillo, verde y lila con dos nubecitas",
        "salutation": "¡Hola, gente querida!",
        "message": "Nuestra niña está por llegar. Y, antes de sus primeros pasos, queremos rodear a Aria de personas que la acompañarán por la vida.",
        "invite": "En diciembre celebraremos su baby shower. Nos encantaría tenerte cerca para compartir este comienzo.",
        "directions": "Cómo llegar",
        "signature": "Con cariño,\nla familia de Aria",
        "lastLine": "Ya estamos contando los abrazos."
    }
};

  const config = window.ARIA_EVENT || {};
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const scene = $("#envelope-scene");
  const stack = $("#letter-stack");
  const trigger = $("#open-envelope");
  let language = "pt";
  let transition = 0;
  let confettiCleanup;

  function getSaved(key) { try { return localStorage.getItem(key); } catch { return null; } }
  function save(key, value) { try { localStorage.setItem(key, value); } catch { /* The letter also works without storage. */ } }
  function t(key) { return copy[language][key] || key; }
  function validStart() {
    if (!config.startsAt) return null;
    const start = new Date(config.startsAt);
    return Number.isNaN(start.getTime()) ? null : start;
  }
  function eventDay() {
    const value = validStart() ? config.startsAt.slice(0, 10) : config.date;
    if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
    const parsed = new Date(value + "T12:00:00Z");
    return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value ? value : null;
  }
  function setLanguage(next, remember = false) {
    language = next === "es" ? "es" : "pt";
    document.documentElement.lang = language === "es" ? "es" : "pt-BR";
    document.title = t("title");
    $('meta[name="description"]').content = t("description");
    $('meta[property="og:title"]').content = t("title");
    $('meta[property="og:description"]').content = t("description");
    $$("[data-copy]").forEach(element => { element.textContent = t(element.dataset.copy); });
    $$("[data-label]").forEach(element => { element.setAttribute("aria-label", t(element.dataset.label)); });
    $$('[data-action="language"]').forEach(button => {
      button.textContent = language === "pt" ? "Leer en español" : "Ler em português";
      button.lang = language === "pt" ? "es" : "pt";
    });
    renderEvent();
    if (remember) save("aria-language", language);
  }
  function renderEvent() {
    const day = eventDay();
    if (day) $("#invitation-date").textContent = new Intl.DateTimeFormat(document.documentElement.lang, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(day + "T12:00:00Z"));
    const start = validStart();
    $("#invitation-time").hidden = !start;
    if (start) $("#invitation-time").textContent = config.timeZone
      ? new Intl.DateTimeFormat(document.documentElement.lang, { hour: "2-digit", minute: "2-digit", timeZone: config.timeZone }).format(start)
      : config.startsAt.slice(11, 16);
    const address = [config.venue, config.address].filter(Boolean).join("\n");
    if (address) $("#invitation-place").textContent = address;
    let link;
    try { const url = new URL(config.mapsUrl || ""); if (["https:", "http:"].includes(url.protocol)) link = url.href; } catch { /* Use the event address. */ }
    if (!link && address) link = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(address.replace(/\n/g, ", "));
    $("#letter-directions").hidden = !link;
    if (link) $("#letter-directions").href = link;
  }

  function later(callback, delay, token) {
    setTimeout(() => { if (transition === token) callback(); }, delay);
  }
  function openLetter() {
    if (document.body.dataset.view !== "closed") return;
    const token = ++transition;
    trigger.disabled = true;
    trigger.setAttribute("aria-expanded", "true");
    document.body.dataset.view = "opening";
    $("#opening-announcement").textContent = t("opening");
    later(() => {
      stack.hidden = false;
      scene.inert = true;
      scene.setAttribute("aria-hidden", "true");
      window.scrollTo(0, 0);
      document.body.dataset.view = "open";
      $("#invitation").focus({ preventScroll: true });
      $("#opening-announcement").textContent = t("opened");
      later(celebrate, motion.matches ? 0 : 180, token);
      later(() => { scene.hidden = true; }, motion.matches ? 0 : 800, token);
    }, motion.matches ? 0 : 850, token);
  }
  function closeLetter() {
    if (document.body.dataset.view !== "open") return;
    const token = ++transition;
    clearConfetti();
    document.body.dataset.view = "closing";
    later(() => {
      stack.hidden = true;
      scene.hidden = false;
      scene.inert = false;
      scene.removeAttribute("aria-hidden");
      trigger.disabled = false;
      trigger.setAttribute("aria-expanded", "false");
      document.body.dataset.view = "closed";
      window.scrollTo(0, 0);
      trigger.focus({ preventScroll: true });
      $("#opening-announcement").textContent = t("closed");
    }, motion.matches ? 0 : 250, token);
  }
  function clearConfetti() {
    clearTimeout(confettiCleanup);
    $("#letter-confetti").replaceChildren();
  }
  function celebrate() {
    if (motion.matches || document.body.dataset.view !== "open") return;
    clearConfetti();
    const colors = ["#d888a9", "#e5ab85", "#d7b96a", "#92b597", "#ac90c7", "#8cabc7"];
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 56; i++) {
      const piece = document.createElement("i");
      piece.className = `paper-confetti${i % 5 === 0 ? " is-heart" : ""}`;
      piece.style.cssText = `left:${Math.random() * 100}%;background:${colors[i % colors.length]};--duration:${3.5 + Math.random() * 1.7}s;--wait:${Math.random() * .65}s;--drift:${Math.random() * 220 - 110}px;--turn:${Math.random() * 800 - 400}deg`;
      fragment.append(piece);
    }
    $("#letter-confetti").append(fragment);
    confettiCleanup = setTimeout(clearConfetti, 6100);
  }
  motion.addEventListener("change", () => { if (motion.matches) clearConfetti(); });

  trigger.addEventListener("click", openLetter);
  const actions = { close: closeLetter, language: () => setLanguage(language === "pt" ? "es" : "pt", true) };
  $$("[data-action]").forEach(button => button.addEventListener("click", actions[button.dataset.action]));
  const requested = new URLSearchParams(location.search).get("lang");
  const saved = getSaved("aria-language");
  const device = (navigator.languages?.[0] || navigator.language || "pt").toLowerCase().startsWith("es") ? "es" : "pt";
  setLanguage(["es", "pt"].includes(requested) ? requested : ["es", "pt"].includes(saved) ? saved : device);
})();
