(() => {
  "use strict";
  const translations = {
    "pt": {
        "skip": "Ir para o convite",
        "brand": "Chá da Aria",
        "headerNote": "UM ARCO-ÍRIS DE AMOR PARA A NOSSA MENINA",
        "eyebrow": "Chegou o dia de celebrar",
        "titleLine1": "O chá de bebê da",
        "titleLine2": "nossa bebê arco-íris",
        "titleLine3": "Aria",
        "intro": "Estamos à espera da sua chegada e queremos compartilhar nossa alegria em uma celebração com pessoas especiais como vocês são para nós.",
        "detailsButton": "Ver os detalhes",
        "littleNote": "Tem um lugarzinho especial para você.",
        "cardOverline": "um pouquinho do céu vem aí",
        "cardEvent": "Chá de bebê da",
        "cardCaption": "pequena no tamanho, infinita no amor.",
        "rainbowAlt": "Arco-íris rosa, pêssego, amarelo, verde e lilás com nuvenzinhas sorridentes",
        "artSticker": "Queremos que você faça parte desta história",
        "artHandnote": "feito de amor!",
        "detailsLabel": "UM DIA PARA GUARDAR NO CORAÇÃO",
        "dateLabel": "QUANDO",
        "calendarButton": "Adicionar ao calendário",
        "dateValue": "Sábado, 12 de dezembro de 2026",
        "timePrefix": "Às",
        "timeValue": "Às 16:00",
        "locationLabel": "ONDE",
        "directionsButton": "Como chegar",
        "betweenNote": "O melhor presente é ter você pertinho.",
        "loveOverline": "Venha aproveitar este dia com a gente.",
        "loveTitle": "Um chá de bebê, um montão de amor e uma menina muito esperada.",
        "loveDescription": "Entre abraços, sorrisos e todas as cores do arco-íris, vamos celebrar a chegada da nossa pequena Aria. Vai ser lindo ter você aqui.",
        "footerNote": "Feito de amor. E de todas as cores.",
        "sendLove": "Espalhar um pouquinho de amor",
        "loveSent": "Um pouquinho de amor deixa tudo mais bonito!",
        "pageTitle": "Chá da Aria · Um encontro cheio de amor",
        "pageDescription": "Um encontro cheio de cor, carinho e amor. Venha celebrar a chegada da Aria."
    },
    "es": {
        "skip": "Ir a la invitación",
        "brand": "Baby shower de Aria",
        "headerNote": "UN ARCOÍRIS DE AMOR PARA NUESTRA NIÑA",
        "eyebrow": "Llegó el día de celebrar",
        "titleLine1": "El baby shower de",
        "titleLine2": "nuestra bebé arcoíris",
        "titleLine3": "Aria",
        "intro": "Estamos a la espera de su llegada y queremos compartir nuestra alegría en una celebración con personas especiales como lo son ustedes para nosotros.",
        "detailsButton": "Ver los detalles",
        "littleNote": "Hay un lugarcito especial para ti.",
        "cardOverline": "un pedacito de cielo está por llegar",
        "cardEvent": "Baby shower de",
        "cardCaption": "pequeña en tamaño, infinita en amor.",
        "rainbowAlt": "Arcoíris rosa, melocotón, amarillo, verde y lila con nubecitas sonrientes",
        "artSticker": "Queremos que formes parte de esta historia",
        "artHandnote": "¡hecho de amor!",
        "detailsLabel": "UN DÍA PARA GUARDAR EN EL CORAZÓN",
        "dateLabel": "CUÁNDO",
        "calendarButton": "Añadir al calendario",
        "dateValue": "Sábado, 12 de diciembre de 2026",
        "timePrefix": "A las",
        "timeValue": "A las 4:00 p. m.",
        "locationLabel": "DÓNDE",
        "directionsButton": "Cómo llegar",
        "betweenNote": "El mejor regalo es tenerte cerquita.",
        "loveOverline": "Ven y disfruta de este día con nosotros.",
        "loveTitle": "Un baby shower, un montón de amor y una niña muy esperada.",
        "loveDescription": "Entre abrazos, sonrisas y todos los colores del arcoíris, celebraremos la llegada de nuestra pequeña Aria. Será precioso tenerte aquí.",
        "footerNote": "Hecho de amor. Y de todos los colores.",
        "sendLove": "Repartir un poquito de amor",
        "loveSent": "¡Un poquito de amor lo hace todo más bonito!",
        "pageTitle": "Baby shower de Aria · Un encuentro lleno de amor",
        "pageDescription": "Un encuentro lleno de color, cariño y amor. Ven a celebrar la llegada de Aria."
    }
};
  const config = window.ARIA_EVENT || {};
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let language = "pt";
  let toastTimer, confettiTimer;
  function saved() { try { return localStorage.getItem("aria-language"); } catch { return null; } }
  function t(key) { return translations[language][key] || key; }
  function setLanguage(next, remember = false) {
    language = next === "es" ? "es" : "pt";
    document.documentElement.lang = language === "es" ? "es" : "pt-BR";
    document.title = t("pageTitle");
    $('meta[name="description"]').content = t("pageDescription");
    $('meta[property="og:title"]').content = t("pageTitle");
    $('meta[property="og:description"]').content = t("pageDescription");
    $$("[data-i18n]").forEach(element => { element.textContent = t(element.dataset.i18n); });
    $$("[data-i18n-aria]").forEach(element => { element.setAttribute("aria-label", t(element.dataset.i18nAria)); });
    $$("[data-language]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.language === language)));
    $(".language-switch").setAttribute("aria-label", language === "es" ? "Elegir idioma" : "Escolher idioma");
    const iso = config.startsAt ? config.startsAt.slice(0, 10) : config.date;
    if (iso && /^\d{4}-\d{2}-\d{2}$/.test(iso)) {
      const day = new Date(iso + "T12:00:00Z");
      if (!Number.isNaN(day.getTime())) {
        const formattedDate = new Intl.DateTimeFormat(document.documentElement.lang, { weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"UTC" }).format(day);
        $("#event-date").textContent = formattedDate.charAt(0).toLocaleUpperCase(document.documentElement.lang) + formattedDate.slice(1);
      }
    }
    const startsAt = config.startsAt ? new Date(config.startsAt) : null;
    const hasTime = startsAt && !Number.isNaN(startsAt.getTime());
    $("#event-time").hidden = !hasTime;
    if (hasTime) {
      const time = new Intl.DateTimeFormat(document.documentElement.lang, { hour: "numeric", minute: "2-digit", hour12: language === "es", timeZone: config.timeZone || "America/Sao_Paulo" }).format(startsAt);
      $("#event-time").textContent = t("timePrefix") + " " + time;
    }
    const address = (config.address || "").split("\n");
    if (address[0]) $("#event-venue").textContent = config.venueTranslations?.[language] || config.venue || address[0];
    $("#event-address").textContent = (config.venue ? address : address.slice(1)).join("\n");
    updateCalendarLink();
    if (remember) { try { localStorage.setItem("aria-language",language); } catch { /* Optional language preference. */ } }
  }

  function calendarData() {
    const iso = config.startsAt ? config.startsAt.slice(0, 10) : config.date;
    const start = config.startsAt ? new Date(config.startsAt) : new Date(iso + "T00:00:00Z");
    if (Number.isNaN(start.getTime())) return null;
    const stamp = date => date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    let dates;
    if (config.startsAt) {
      dates = ["DTSTART:" + stamp(start)];
      const end = new Date(config.endsAt);
      if (config.endsAt && end > start) dates.push("DTEND:" + stamp(end));
    } else {
      const end = new Date(start);
      end.setUTCDate(end.getUTCDate() + 1);
      dates = ["DTSTART;VALUE=DATE:" + stamp(start).slice(0, 8), "DTEND;VALUE=DATE:" + stamp(end).slice(0, 8)];
    }
    return { iso, dates, stamp, title: t("brand"), description: [t("pageDescription"), config.mapsUrl].filter(Boolean).join("\n\n"), address: [config.venue, config.address].filter(Boolean).join(", ").replace(/\n/g, ", ") };
  }
  function updateCalendarLink() {
    const event = calendarData();
    const menu = $(".calendar-menu");
    menu.hidden = !event;
    if (!event) return;
    const dateValues = event.dates.map(line => line.slice(line.indexOf(":") + 1));
    if (dateValues.length === 1) dateValues.push(dateValues[0]);
    const params = new URLSearchParams({ action: "TEMPLATE", text: event.title, dates: dateValues.join("/"), details: event.description, location: event.address });
    if (config.timeZone) params.set("ctz", config.timeZone);
    $("#google-calendar").href = "https://calendar.google.com/calendar/render?" + params;
  }
  function downloadCalendar() {
    const event = calendarData();
    if (!event) return;
    const escape = value => value.replace(/\\/g, "\\\\").replace(/\r\n|\r|\n/g, "\\n").replace(/;/g, "\\;").replace(/,/g, "\\,");
    const fold = line => {
      const encoder = new TextEncoder();
      let result = "", size = 0;
      for (const char of line) {
        const bytes = encoder.encode(char).length;
        if (size + bytes > 75) { result += "\r\n "; size = 1; }
        result += char; size += bytes;
      }
      return result;
    };
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Cha da Aria//Calendar//" + language.toUpperCase(), "CALSCALE:GREGORIAN", "BEGIN:VEVENT", "UID:aria-" + event.iso + "@conectasolucoesweb.com", "DTSTAMP:" + event.stamp(new Date()), ...event.dates, "SUMMARY:" + escape(event.title), "DESCRIPTION:" + escape(event.description), "LOCATION:" + escape(event.address), "END:VEVENT", "END:VCALENDAR"];
    const url = URL.createObjectURL(new Blob([lines.map(fold).join("\r\n") + "\r\n"], { type: "text/calendar;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url; link.download = "aria-" + event.iso + ".ics";
    document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    $(".calendar-menu").open = false;
  }

  function directions() {
    let link;
    try { const url = new URL(config.mapsUrl || ""); if (["http:","https:"].includes(url.protocol)) link = url.href; } catch { /* Use the event address. */ }
    const address = [config.venue,config.address].filter(Boolean).join(", ");
    if (!link && address) link = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(address.replace(/\n/g, ", "));
    if (link) window.open(link,"_blank","noopener,noreferrer");
  }
  function celebrate(announce = true) {
    if (announce) {
      clearTimeout(toastTimer);
      $("#toast-text").textContent = t("loveSent");
      $("#toast").classList.add("visible");
      toastTimer = setTimeout(() => $("#toast").classList.remove("visible"),4000);
    }
    if (motion.matches) return;
    clearTimeout(confettiTimer);
    $("#confetti").replaceChildren();
    const colors = ["#e981a8","#f0aa79","#e6c05d","#87bca0","#af8bd6","#85b7d2"];
    for (let i=0;i<42;i++) {
      const piece=document.createElement("i"); piece.className="confetti-piece";
      piece.style.cssText=`left:${Math.random()*100}%;background:${colors[i%colors.length]};--duration:${2.6+Math.random()*2}s;--delay:${Math.random()*.7}s;--drift:${Math.random()*160-80}px;--spin:${Math.random()*900-450}deg;${i%3===0?"border-radius:50%;width:8px;height:8px":""}`;
      $("#confetti").append(piece);
    }
    confettiTimer=setTimeout(()=>$("#confetti").replaceChildren(),5500);
  }
  $$("[data-language]").forEach(button=>button.addEventListener("click",()=>setLanguage(button.dataset.language,true)));
  $$('[data-action="directions"]').forEach(button=>button.addEventListener("click",directions));
  $$('[data-action="love"]').forEach(button=>button.addEventListener("click",()=>celebrate()));
  $$('[data-action="calendar"]').forEach(button=>button.addEventListener("click",downloadCalendar));
  const art=$(".hero-art"),card=$("#invitation-card");
  art.addEventListener("pointermove",event=>{
    if(motion.matches || event.pointerType!=="mouse") return;
    const rect=art.getBoundingClientRect();
    const x=(event.clientX-rect.left)/rect.width-.5,y=(event.clientY-rect.top)/rect.height-.5;
    card.style.transform=`perspective(1000px) rotate(3deg) rotateY(${x*4}deg) rotateX(${-y*3}deg)`;
  });
  art.addEventListener("pointerleave",()=>{card.style.transform=""});
  const requested=new URLSearchParams(location.search).get("lang"), preference=saved();
  const device=(navigator.languages?.[0]||navigator.language||"pt").toLowerCase().startsWith("es")?"es":"pt";
  setLanguage(["es","pt"].includes(requested)?requested:["es","pt"].includes(preference)?preference:device);
  setTimeout(()=>celebrate(false),650);
})();
