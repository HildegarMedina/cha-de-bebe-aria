(() => {
  "use strict";
  const translations = {
    "pt": {
        "skip": "Ir para o convite",
        "brand": "Chá da Aria",
        "headerNote": "UM ARCO-ÍRIS DE AMOR PARA A NOSSA MENINA",
        "eyebrow": "VEM AÍ O CHÁ DE BEBÊ DA NOSSA MENINA",
        "titleLine1": "Uma menina.",
        "titleLine2": "Um arco-íris.",
        "titleLine3": "Muito amor!",
        "intro": "Nossa pequena Aria merece uma festa de todas as cores!\nVem celebrar esse comecinho com abraços, risadas e carinho.",
        "detailsButton": "Ver os detalhes",
        "littleNote": "Tem um lugarzinho especial para você.",
        "cardOverline": "um pouquinho do céu vem aí",
        "cardEvent": "Chá de bebê da",
        "cardCaption": "pequena no tamanho, infinita no amor.",
        "eventMonth": "DEZEMBRO DE 2026",
        "rainbowAlt": "Arco-íris rosa, pêssego, amarelo, verde e lilás com nuvenzinhas sorridentes",
        "artSticker": "você faz parte\ndessa história",
        "artHandnote": "feito de amor!",
        "detailsLabel": "UM DIA PARA GUARDAR NO CORAÇÃO",
        "pendingLabel": "12 de dezembro · um encontro com carinho",
        "dateLabel": "QUANDO",
        "dateValue": "Dezembro de 2026",
        "timeLabel": "QUE HORAS",
        "timeValue": "Sem pressa de ser feliz",
        "timeNote": "Horário a confirmar",
        "locationLabel": "ONDE",
        "directionsButton": "Como chegar",
        "betweenNote": "O melhor presente é ter você pertinho.",
        "loveOverline": "vem que vai ter amor de todas as cores!",
        "loveTitle": "Um chá de bebê, um montão de amor e uma menina muito esperada.",
        "loveDescription": "Entre abraços, sorrisos e todas as cores do arco-íris, vamos celebrar a chegada da nossa pequena Aria. Vai ser lindo ter você aqui.",
        "footerNote": "Feito de amor. E de todas as cores.",
        "sendLove": "Espalhar um pouquinho de amor",
        "loveSent": "Um pouquinho de amor deixa tudo mais bonito!",
        "pageTitle": "Chá da Aria · Um encontro cheio de amor",
        "pageDescription": "Um encontro cheio de cor, carinho e amor. Venha celebrar a chegada da Aria em dezembro de 2026."
    },
    "es": {
        "skip": "Ir a la invitación",
        "brand": "Chá de Aria",
        "headerNote": "UN ARCOÍRIS DE AMOR PARA NUESTRA NIÑA",
        "eyebrow": "¡LLEGA EL BABY SHOWER DE NUESTRA NIÑA!",
        "titleLine1": "Una niña.",
        "titleLine2": "Un arcoíris.",
        "titleLine3": "¡Mucho amor!",
        "intro": "¡Nuestra pequeña Aria merece una fiesta de todos los colores!\nVen a celebrar este comienzo con abrazos, risas y cariño.",
        "detailsButton": "Ver los detalles",
        "littleNote": "Hay un lugarcito especial para ti.",
        "cardOverline": "un pedacito de cielo está por llegar",
        "cardEvent": "Baby shower de",
        "cardCaption": "pequeña en tamaño, infinita en amor.",
        "eventMonth": "DICIEMBRE DE 2026",
        "rainbowAlt": "Arcoíris rosa, melocotón, amarillo, verde y lila con nubecitas sonrientes",
        "artSticker": "eres parte de\nesta historia",
        "artHandnote": "¡hecho de amor!",
        "detailsLabel": "UN DÍA PARA GUARDAR EN EL CORAZÓN",
        "pendingLabel": "12 de diciembre · un encuentro con cariño",
        "dateLabel": "CUÁNDO",
        "dateValue": "Diciembre de 2026",
        "timeLabel": "A QUÉ HORA",
        "timeValue": "Sin prisa por ser felices",
        "timeNote": "Horario por confirmar",
        "locationLabel": "DÓNDE",
        "directionsButton": "Cómo llegar",
        "betweenNote": "El mejor regalo es tenerte cerquita.",
        "loveOverline": "¡ven, habrá amor de todos los colores!",
        "loveTitle": "Un baby shower, un montón de amor y una niña muy esperada.",
        "loveDescription": "Entre abrazos, sonrisas y todos los colores del arcoíris, celebraremos la llegada de nuestra pequeña Aria. Será precioso tenerte aquí.",
        "footerNote": "Hecho de amor. Y de todos los colores.",
        "sendLove": "Repartir un poquito de amor",
        "loveSent": "¡Un poquito de amor lo hace todo más bonito!",
        "pageTitle": "Chá de Aria · Un encuentro lleno de amor",
        "pageDescription": "Un encuentro lleno de color, cariño y amor. Ven a celebrar la llegada de Aria en diciembre de 2026."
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
        $("#event-date").textContent = new Intl.DateTimeFormat(document.documentElement.lang, { day:"numeric",month:"long",year:"numeric",timeZone:"UTC" }).format(day);
        $("#calendar-label").textContent = new Intl.DateTimeFormat(document.documentElement.lang, { weekday:"long",timeZone:"UTC" }).format(day);
        $(".card-month").textContent = new Intl.DateTimeFormat(document.documentElement.lang, { day:"numeric",month:"long",year:"numeric",timeZone:"UTC" }).format(day).toLocaleUpperCase(language);
      }
    }
    const address = (config.address || "").split("\n");
    if (address[0]) $("#event-venue").textContent = config.venue || address[0];
    $("#event-address").textContent = (config.venue ? address : address.slice(1)).join("\n");
    if (remember) { try { localStorage.setItem("aria-language",language); } catch { /* Optional language preference. */ } }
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
  const art=$(".hero-art"),card=$("#invitation-card");
  art.addEventListener("pointermove",event=>{
    if(motion.matches || event.pointerType!=="mouse") return;
    const rect=art.getBoundingClientRect();
    const x=(event.clientX-rect.left)/rect.width-.5,y=(event.clientY-rect.top)/rect.height-.5;
    card.style.transform=`perspective(1000px) rotate(7deg) rotateY(${x*7}deg) rotateX(${-y*5}deg)`;
  });
  art.addEventListener("pointerleave",()=>{card.style.transform=""});
  const requested=new URLSearchParams(location.search).get("lang"), preference=saved();
  const device=(navigator.languages?.[0]||navigator.language||"pt").toLowerCase().startsWith("es")?"es":"pt";
  setLanguage(["es","pt"].includes(requested)?requested:["es","pt"].includes(preference)?preference:device);
  setTimeout(()=>celebrate(false),650);
})();
