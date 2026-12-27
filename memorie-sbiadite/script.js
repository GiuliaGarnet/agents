(function () {
  const PHOTOS = [
    { cat: 'urbex', badge: 'Urbex · 1998', roll: 'Rullino 00', title: "Corridoio d'inverno", src: './images/hero_urbex_corridor.jpg', alt: 'Corridoio di una villa storica abbandonata al crepuscolo', desc: 'Intonaco scrostato e ombre lunghe in una villa dimenticata dalla fine del secolo.', memory: "Intonaco scrostato e tavole di legno coperte di polvere. La luce del crepuscolo entra dalle persiane socchiuse e disegna ombre lunghe lungo l'intero corridoio." },
    { cat: 'urbex', badge: 'Urbex · 1996', roll: 'Rullino 07', title: 'La scala della serra', src: './images/urbex_staircase.jpg', alt: 'Scala a chiocciola arrugginita in un edificio industriale abbandonato', desc: 'Ferro battuto coperto di ruggine e polvere sospesa nella luce del tardo pomeriggio.', memory: "Ferro battuto coperto di ruggine e vetri opachi. Nessuno sale questi gradini da quarant'anni, eppure l'aria conserva ancora l'eco dei passi." },
    { cat: 'natura-morta', badge: 'Natura morta · 1999', roll: 'Rullino 12', title: 'Ore ferme sul legno', src: './images/natura_morta_clock.jpg', alt: 'Orologio da tasca antico, rose appassite e boccetta di vetro su tavolo scuro', desc: 'Un orologio da tasca fermo, petali secchi e una boccetta di vetro nella penombra.', memory: 'Un orologio da tasca fermo alle cinque meno dieci, petali secchi e una boccetta scura. Oggetti lasciati su un tavolo come promemoria di un ritorno mai avvenuto.' },
    { cat: 'boschi', badge: 'Boschi · 2001', roll: 'Rullino 19', title: 'Faggi nella nebbia', src: './images/bosco_crepuscolo.jpg', alt: 'Bosco antico avvolto nella nebbia al crepuscolo', desc: 'Tra i tronchi contorti il crepuscolo dissolve i contorni dentro una foschia immobile.', memory: 'Tra i tronchi contorti il buio arriva prima che il cielo si spenga. La nebbia cancella i confini e lascia soltanto sagome silenziose.' },
    { cat: 'cimiteri', badge: 'Cimiteri · 1995', roll: 'Rullino 03', title: 'Custode di pietra', src: './images/cimitero_gotico.jpg', alt: 'Statua di angelo in pietra e cancelli in ferro in un cimitero gotico nella nebbia', desc: 'Scultura gotica consumata dal tempo tra cancelli antichi e ombre di cipressi.', memory: "Un angelo scolpito nella pietra consumata dalla pioggia, dietro cancelli in ferro battuto. Qui la memoria si affida al muschio e all'ombra dei cipressi." },
    { cat: 'natura-morta', badge: 'Natura morta · 2000', roll: 'Rullino 15', title: "Pagine d'autunno", src: './images/natura_morta_books.jpg', alt: "Libri antichi rilegati in pelle, foglie secche e candeliere d'argento al buio", desc: 'Volumi consunti, foglie essiccate e un candeliere spento vicino alla finestra.', memory: 'Volumi rilegati in pelle scura, foglie raccolte in un parco ormai spoglio e un candeliere spento. Piccole reliquie di serate trascorse in silenzio.' },
    { cat: 'boschi', badge: 'Boschi · 2002', roll: 'Rullino 21', title: 'Sentiero nel semi-buio', src: './images/bosco_sentiero.jpg', alt: 'Sentiero solitario nel bosco al crepuscolo tra pini scuri e pietre con muschio', desc: 'Un passaggio silenzioso tra pietre antiche e chiome fitte prima della notte.', memory: 'Un tracciato appena visibile sotto i pini, dove le pietre coperte di muschio segnano la strada di ritorno prima della notte.' },
    { cat: 'cimiteri', badge: 'Cimiteri · 1997', roll: 'Rullino 09', title: 'Volte del colonnato', src: './images/cimitero_colonnato.jpg', alt: 'Colonnato di un cimitero monumentale con archi in pietra e ombre profonde', desc: 'Archi in pietra e bassorilievi in marmo velati dalla luce radente del tramonto.', memory: "Archi in pietra che si ripetono in prospettiva fino a perdersi nell'ombra. Ogni lapide conserva un nome che il tempo rende sempre più lieve." }
  ];

  const grid = document.getElementById('portfolio-grid');
  const tabs = Array.from(document.querySelectorAll('.filter-tab'));
  const photoCount = document.getElementById('photo-count');
  const cards = PHOTOS.map(function (p, i) {
    const card = document.createElement('article');
    card.className = 'photo-card';
    card.dataset.category = p.cat;
    card.dataset.index = i;
    card.innerHTML =
      '<button type="button" class="photo-trigger">' +
      '<div class="photo-thumb">' +
      '<img src="' + p.src + '" loading="lazy" decoding="async" alt="' + p.alt + '">' +
      '<span class="material-symbols-outlined expand-icon" aria-hidden="true">open_in_full</span>' +
      '</div>' +
      '<div class="card-head"><h3>' + p.title + '</h3><span class="meta">' + p.badge + '</span></div>' +
      '<p class="muted">' + p.desc + '</p>' +
      '</button>';
    grid.appendChild(card);
    return card;
  });

  function applyFilter(filter) {
    let visible = 0;
    cards.forEach(function (card) {
      const match = filter === 'tutte' || card.dataset.category === filter;
      card.hidden = !match;
      if (match) visible += 1;
    });
    photoCount.textContent = visible === 1 ? '1 tavola visibile' : visible + ' tavole visibili';
    tabs.forEach(function (tab) {
      const active = tab.dataset.filter === filter;
      tab.setAttribute('aria-selected', String(active));
      tab.setAttribute('tabindex', active ? '0' : '-1');
      tab.classList.toggle('is-active', active);
    });
  }

  tabs.forEach(function (tab, idx) {
    tab.addEventListener('click', function () { applyFilter(tab.dataset.filter); });
    tab.addEventListener('keydown', function (e) {
      const map = { ArrowRight: (idx + 1) % tabs.length, ArrowLeft: (idx - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 };
      if (e.key in map) {
        e.preventDefault();
        tabs[map[e.key]].focus();
        applyFilter(tabs[map[e.key]].dataset.filter);
      }
    });
  });

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbErr = document.getElementById('lightbox-img-error');
  const lbTitle = document.getElementById('lightbox-title');
  const lbMeta = document.getElementById('lightbox-meta');
  const lbMemory = document.getElementById('lightbox-memory');
  const lbClose = document.getElementById('lightbox-close');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');
  const lbFocusables = [lbClose, lbPrev, lbNext];
  let visibleCards = [], currentIdx = 0, lastFocus = null;

  lbImg.addEventListener('error', function () { lbImg.hidden = true; lbErr.hidden = false; });

  function renderLightbox() {
    const p = PHOTOS[Number(visibleCards[currentIdx].dataset.index)];
    lbErr.hidden = true;
    lbImg.hidden = false;
    lbImg.src = p.src;
    lbImg.alt = p.alt;
    lbTitle.textContent = p.title;
    lbMeta.textContent = p.badge + ' · ' + p.roll;
    lbMemory.textContent = p.memory;
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lbImg.removeAttribute('src');
    document.body.classList.remove('no-scroll');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  grid.addEventListener('click', function (e) {
    const card = e.target.closest('.photo-card');
    if (!card) return;
    lastFocus = document.activeElement;
    visibleCards = cards.filter(function (c) { return !c.hidden; });
    currentIdx = visibleCards.indexOf(card);
    renderLightbox();
    lightbox.hidden = false;
    document.body.classList.add('no-scroll');
    lbClose.focus();
  });

  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', function () { currentIdx = (currentIdx - 1 + visibleCards.length) % visibleCards.length; renderLightbox(); });
  lbNext.addEventListener('click', function () { currentIdx = (currentIdx + 1) % visibleCards.length; renderLightbox(); });
  lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', function (e) {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') lbPrev.click();
    else if (e.key === 'ArrowRight') lbNext.click();
    else if (e.key === 'Tab') {
      const first = lbFocusables[0], last = lbFocusables[2];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // Contact form
  const form = document.getElementById('contact-form');
  const nameEl = document.getElementById('contact-name');
  const emailEl = document.getElementById('contact-email');
  const msgEl = document.getElementById('contact-message');
  const formErr = document.getElementById('form-error');
  const formOk = document.getElementById('form-success');
  const formOkText = document.getElementById('form-success-text');

  [nameEl, emailEl, msgEl].forEach(function (el) {
    el.addEventListener('input', function () {
      el.removeAttribute('aria-invalid');
      el.removeAttribute('aria-describedby');
      formErr.hidden = true;
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = nameEl.value.trim(), email = emailEl.value.trim(), msg = msgEl.value.trim();
    const checks = [
      { el: nameEl, ok: Boolean(name) },
      { el: emailEl, ok: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) },
      { el: msgEl, ok: Boolean(msg) }
    ];
    const bad = checks.find(function (c) { return !c.ok; });
    checks.forEach(function (c) {
      c.el.toggleAttribute('aria-invalid', !c.ok);
      if (c.ok) c.el.removeAttribute('aria-describedby');
      else c.el.setAttribute('aria-describedby', 'form-error');
    });
    if (bad) { formErr.hidden = false; bad.el.focus(); return; }
    window.location.href = 'mailto:archivio@memoriesbiadite.it?subject=' + encodeURIComponent('Richiesta dal portfolio — ' + name) + '&body=' + encodeURIComponent('Nome: ' + name + '\nEmail: ' + email + '\n\n' + msg);
    form.hidden = true;
    formOkText.textContent = 'Grazie ' + name + ', abbiamo preparato la bozza email verso archivio@memoriesbiadite.it.';
    formOk.hidden = false;
    formOk.focus();
  });

  document.getElementById('reset-form-btn').addEventListener('click', function () {
    form.reset();
    formOk.hidden = true;
    form.hidden = false;
    nameEl.focus();
  });
})();
