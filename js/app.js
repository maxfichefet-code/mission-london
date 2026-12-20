/* Mission London — application (hors ligne, sans dépendance) */
(() => {
  'use strict';

  // ---------- Heure (avec simulation ?now=2026-12-27T11:10 heure de Londres) ----------
  const params = new URLSearchParams(location.search);
  let simOffset = 0;
  if (params.get('now')) {
    const s = params.get('now');
    const target = Date.parse(s.length <= 16 ? s + ':00Z' : s);
    if (!isNaN(target)) {
      simOffset = target - Date.now();
      const sim = document.getElementById('sim');
      sim.hidden = false;
      sim.textContent = '⏱ Heure simulée : ' + s.replace('T', ' ') + ' (Londres)';
    }
  }
  const now = () => Date.now() + simOffset;

  // ---------- Stockage local ----------
  const KEY = 'mission-london:v1';
  const S = Object.assign({ stops: {}, resaDl: {}, booked: {}, prep: {}, food: {}, bingo: {}, notes: {}, brevet: {}, d1: {}, notif: false, shown: {}, home: null },
    JSON.parse(localStorage.getItem(KEY) || '{}'));
  const save = () => localStorage.setItem(KEY, JSON.stringify(S));

  // ---------- Utilitaires ----------
  const $ = (sel, el = document) => el.querySelector(sel);
  const view = $('#view');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const londonDate = ms => new Date(ms).toISOString().slice(0, 10); // décembre : Londres = UTC
  const hhmm = t => t.replace(':', 'h');
  const dayByN = n => TRIP.days.find(d => d.n === +n);
  const startTs = tripTime(TRIP.start.date, TRIP.start.t, TRIP.start.tz);
  const endTs = tripTime(TRIP.days[5].date, '20:00');

  // Toutes les étapes avec horodatage
  const ALL = [];
  TRIP.days.forEach(d => {
    let last = null;
    d.steps.forEach((s, i) => {
      const ts = s.t ? tripTime(d.date, s.t, s.tz) : last + 35 * 60000;
      last = ts;
      ALL.push({ day: d, step: s, i, ts });
    });
  });
  const RES = TRIP.reservations.map(r => ({ ...r, ts: tripTime(dayByN(r.day).date, r.t, r.tz) }));
  const REM = buildReminders();

  function until(ms) {
    let m = Math.round(ms / 60000);
    if (m < 1) return 'maintenant';
    if (m < 60) return `dans ${m} min`;
    const h = Math.floor(m / 60); m %= 60;
    if (h < 24) return `dans ${h} h${m ? String(m).padStart(2, '0') : ''}`;
    const d = Math.floor(h / 24);
    return `dans ${d} j ${h % 24} h`;
  }

  function lineBadge(mode, label) {
    const L = LINES[mode] || LINES.walk;
    const icon = L.u ? '<span class="u">U</span>' : L.i;
    return `<span class="lb" style="background:${L.c};color:${L.fg}">${icon} ${esc(label || L.n)}</span>`;
  }

  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg; t.hidden = false;
    clearTimeout(toast.h); toast.h = setTimeout(() => (t.hidden = true), 2600);
  }

  function modal(html) {
    const m = $('#modal');
    m.innerHTML = `<div class="sheet"><button class="x" aria-label="Fermer">×</button>${html}</div>`;
    m.hidden = false;
    m.onclick = e => { if (e.target === m || e.target.classList.contains('x')) m.hidden = true; };
  }

  // ---------- Situation actuelle ----------
  function situation(t = now()) {
    if (t < startTs) return { phase: 'before' };
    if (t > endTs) return { phase: 'after' };
    const today = londonDate(t);
    const day = TRIP.days.find(d => d.date === today) || TRIP.days[0];
    const todays = ALL.filter(x => x.day === day);
    let cur = null;
    for (const x of todays) if (x.ts <= t) cur = x;
    const next = todays.filter(x => x.ts > t);
    return { phase: 'during', day, cur, next, todays };
  }

  // ---------- Router ----------
  const routes = { accueil: renderHome, programme: renderProgramme, carte: renderMap, capitaine: renderCaptain, resas: renderResas, infos: renderInfos };
  function route() {
    const [tab, arg] = (location.hash.slice(1) || 'accueil').split('/');
    const fn = routes[tab] || renderHome;
    document.querySelectorAll('.tabs a').forEach(a => a.classList.toggle('on', a.dataset.tab === (routes[tab] ? tab : 'accueil')));
    document.documentElement.style.setProperty('--accent', '#15213d');
    if (fn !== renderMap) cleanupMap();
    fn(arg);
    if (!route.keep) window.scrollTo(0, 0);
    route.keep = false;
  }
  window.addEventListener('hashchange', route);

  // ---------- ACCUEIL ----------
  let tick = null;
  function renderHome() {
    clearInterval(tick);
    const sit = situation();
    const fam = TRIP.family.map(f => `<span class="chip">${f.e} ${f.n}${f.a ? ' · ' + f.a : ''}</span>`).join('');
    let html = `
      <header class="hero">
        <div class="row" style="justify-content:space-between;align-items:flex-start">
          <div>
            <div class="kicker">Carnet de voyage · ${TRIP.dates}</div>
            <h1 style="margin-top:10px">Mission<em>London</em></h1>
          </div>
          <img class="home-logo" src="icons/icon-192.png" alt="">
        </div>`;
    if (sit.phase === 'before') {
      html += `<div class="count" id="count"></div>
        <div class="small" style="opacity:.8">avant le départ de Spa (26/12 à 04h45, heure belge)</div>
        <div class="chips" style="margin-top:14px">${fam}</div>`;
    } else if (sit.phase === 'during') {
      const d = sit.day;
      html += `<div style="margin-top:14px" class="pop">Jour ${d.n} · ${d.label}</div>
        <div class="serif" style="opacity:.85">${esc(d.title)}</div>`;
    } else {
      html += `<p class="serif" style="font-size:18px;margin:14px 0 0">Mission accomplie ! Keep calm and mind the gap. 🇬🇧</p>`;
    }
    html += `</header><div class="wrap">`;

    html += reminderAlerts();

    if (sit.phase === 'before') {
      html += homeBefore();
    } else if (sit.phase === 'during') {
      html += homeDuring(sit);
    } else {
      html += homeAfter();
    }
    html += reminderCard() + installCard();
    html += `</div>`;
    view.innerHTML = html;
    bindReminderButtons();
    bindInstall();
    if (sit.phase === 'before') {
      const upd = () => {
        const ms = Math.max(0, startTs - now());
        if (ms === 0) return renderHome();
        const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
        const el = $('#count');
        if (!el) return clearInterval(tick);
        el.innerHTML = [[d, 'jours'], [h, 'heures'], [m, 'min'], [s, 'sec']].map(([v, l]) => `<div><b>${String(v).padStart(2, '0')}</b><small>${l}</small></div>`).join('');
      };
      upd(); tick = setInterval(upd, 1000);
    } else if (sit.phase === 'during') {
      tick = setInterval(() => { if (location.hash === '' || location.hash === '#accueil') { route.keep = true; renderHome(); } }, 60000);
    }
  }

  function homeBefore() {
    const todoResa = RES.filter(r => r.todo && !S.booked[r.id]);
    const prepLeft = TRIP.prep.filter(p => !S.prep[p.id]);
    let h = '';
    const first = RES[0];
    h += `<div class="card now-card" style="--accent:${TRIP.days[0].color}">
      <div class="label">Première étape</div>
      <h2>${TRIP.days[0].emoji} ${esc(TRIP.days[0].title)}</h2>
      <div class="muted">${TRIP.days[0].label} · départ de Spa à 04h45 (heure belge)</div>
      <div class="next-row"><div class="t">09h29<small>h. belge</small></div><div class="grow"><b>${esc(first.name)}</b><div class="small muted">${esc(first.note)}</div></div></div>
      <a class="btn block" href="#programme/1" style="margin-top:6px">Voir le programme du jour 1</a>
    </div>`;
    if (todoResa.length || prepLeft.length) {
      h += `<div class="card warn"><h3>⏳ Avant de partir</h3>`;
      todoResa.forEach(r => { h += `<div class="next-row"><div class="grow"><b>${esc(r.name)}</b><div class="small muted">Lun 28 · ${r.approx ? '~' : ''}${hhmm(r.t)} — à réserver</div></div><a class="pill todo" href="#resas">Réserver</a></div>`; });
      prepLeft.forEach(p => { h += `<div class="next-row"><div class="grow"><b>${p.e} ${esc(p.title)}</b><div class="small muted">${p.text}</div></div></div>`; });
      h += `<a class="btn ghost block" href="#resas" style="margin-top:8px">Cocher dans « Résas »</a></div>`;
    }
    h += `<div class="card"><h3>🧭 Les capitaines de route</h3>${whoGrid()}
      <a class="btn ghost block" href="#capitaine" style="margin-top:12px">Ouvrir les cartes du Capitaine</a></div>`;
    return h;
  }

  function homeDuring(sit) {
    const d = sit.day;
    const t = now();
    let h = `<div style="--accent:${d.color}">`;
    if (d.captain) h += `<div style="margin-bottom:12px"><span class="cap-chip"><i>👑</i>Capitaine : ${esc(d.captain)}</span></div>`;
    h += `<div class="card now-card">`;
    if (sit.cur) {
      const s = sit.cur.step;
      h += `<div class="label">Étape en cours · ${s.t ? hhmm(s.t) : ''}${s.tz === 'BE' ? ' (heure belge)' : ''}</div>
        <h2>${esc(s.title)}</h2>${s.text ? `<p style="margin:4px 0">${s.text}</p>` : ''}${transports(s)}`;
    } else {
      const f = sit.todays[0];
      h += `<div class="label">Aujourd’hui</div><h2>${d.emoji} ${esc(d.title)}</h2>
        <p style="margin:4px 0">On commence à <b>${hhmm(f.step.t)}${f.step.tz === 'BE' ? ' (heure belge)' : ''}</b> : ${esc(f.step.title)} — <span class="in">${until(f.ts - t)}</span></p>`;
    }
    const nexts = sit.cur ? sit.next.slice(0, 3) : sit.next.slice(1, 4);
    if (nexts.length) {
      h += `<div style="margin-top:12px" class="label">Ensuite</div>`;
      nexts.forEach(x => {
        h += `<div class="next-row"><div class="t">${x.step.t ? hhmm(x.step.t) : ''}${x.step.tz === 'BE' ? '<small>h. belge</small>' : ''}</div><div class="grow"><b>${esc(x.step.title)}</b>${x.step.resa ? ' ' + resaPill(x.step.resa) : ''}</div><div class="in">${until(x.ts - t)}</div></div>`;
      });
    } else {
      const tomorrow = dayByN(d.n + 1);
      h += `<div class="next-row"><div class="grow">🌙 Fin du programme du jour.${tomorrow ? ` Demain : <b>${esc(tomorrow.title)}</b>, départ ${hhmm(tomorrow.steps[0].t)}.` : ''}</div></div>`;
    }
    h += `<div class="row" style="margin-top:10px;gap:8px"><a class="btn grow" style="background:${d.color}" href="#programme/${d.n}">Programme</a>${TRIP.captainCards[d.n] ? `<a class="btn ghost grow" href="#capitaine/${d.n}">Carte du capitaine</a>` : ''}</div>`;
    h += `</div>`;

    const nr = RES.find(r => r.ts > t - 10 * 60000);
    if (nr) {
      h += `<div class="card"><h3>🎟️ Prochaine réservation</h3>
        <div class="row"><div class="grow"><b>${esc(nr.name)}</b><div class="small muted">${dayByN(nr.day).short} · ${hhmm(nr.t)}${nr.tz === 'BE' ? ' (heure belge)' : ''} — ${esc(nr.note)}</div></div><div class="in">${until(nr.ts - t)}</div></div>
        ${nr.todo && !S.booked[nr.id] ? '<div class="pill todo" style="margin-top:8px">⏳ pas encore réservé</div>' : ''}</div>`;
    }
    h += `<div class="card dark"><h3>🎯 Le défi du jour</h3><div>${d.defi}</div></div>`;
    if (d.tips) h += `<div class="card dashed"><h3>💡 Bon à savoir</h3><ul class="tips">${d.tips.map(x => `<li>${x}</li>`).join('')}</ul></div>`;
    h += `</div>`;
    return h;
  }

  function homeAfter() {
    return `<div class="card" style="text-align:center"><h3>🏅 Les diplômes de Capitaine</h3>
      <p class="muted small">Touchez un prénom pour afficher son diplôme.</p>
      <div class="stamps">${TRIP.captainGuide.kids.map(k => `<button class="stamp on" data-dip="${k}">🚇<br>${k}<br>validé ✓</button>`).join('')}</div></div>
      <div class="card"><h3>📝 Nos notes</h3>${TRIP.days.map(d => S.notes[d.n] ? `<p><b>J${d.n}</b> — ${esc(S.notes[d.n])}</p>` : '').join('') || '<p class="muted">Pas de notes enregistrées.</p>'}</div>`;
  }

  function whoGrid() {
    return `<div class="who">${TRIP.captainGuide.who.map(w => `<div style="background:${dayByN(w.day).color}"><b>Jour ${w.day}</b>${w.name}</div>`).join('')}</div>`;
  }

  // ---------- Rappels ----------
  function reminderAlerts() {
    const t = now();
    const active = REM.filter(r => r.at <= t && t - r.at < (r.kind === 'resa' ? 40 : 4 * 60) * 60000);
    return active.map(r => `<div class="alert"><b class="pop">🔔 ${esc(r.title)}</b><div class="small">${esc(r.body)}</div></div>`).join('');
  }

  function reminderCard() {
    const t = now();
    const upcoming = REM.filter(r => r.at > t);
    if (!upcoming.length) return '';
    const supported = 'Notification' in window && 'serviceWorker' in navigator;
    const perm = supported ? Notification.permission : 'unsupported';
    const nx = upcoming[0];
    return `<div class="card" id="remcard"><h3>🔔 Les rappels</h3>
      <p class="small" style="margin-top:0">La veille au soir (20h) et 30 min avant chaque réservation — ${REM.length} rappels en tout.<br>Prochain : <b>${esc(nx.title)}</b> <span class="in">${until(nx.at - t)}</span></p>
      <a class="btn block red" href="rappels.ics" download="Mission-London-rappels.ics">📅 Ajouter les rappels à mon agenda</a>
      <p class="small muted">Recommandé : les rappels sonnent même téléphone verrouillé et appli fermée. <b>iPhone</b> : ouvrez le lien dans Safari puis « Tout ajouter ». <b>Android</b> : ouvrez le fichier téléchargé avec l’agenda du téléphone ; si rien ne se passe, importez-le sur ordinateur dans Google Agenda (Paramètres → Importer).</p>
      ${supported ? `<button class="btn ghost block" id="notifbtn">${perm === 'granted' && S.notif ? '✅ Notifications de l’appli activées' : '🔔 Activer aussi les notifications de l’appli'}</button>
      <p class="small muted" style="margin-bottom:0">Les notifications de l’appli s’affichent quand l’appli est ouverte ou en arrière-plan récent (sur iPhone : seulement une fois l’appli installée sur l’écran d’accueil).</p>` : ''}
      <button class="btn ghost block" id="remlist" style="margin-top:8px">Voir la liste des rappels</button>
    </div>`;
  }

  function bindReminderButtons() {
    const b = $('#notifbtn');
    if (b) b.onclick = async () => {
      if (S.notif && Notification.permission === 'granted') {
        S.notif = false; save(); toast('Notifications de l’appli désactivées'); route.keep = true; return route();
      }
      const p = await Notification.requestPermission();
      if (p === 'granted') {
        S.notif = true; save(); scheduleNotifs();
        notify('Mission London 🇬🇧', 'Les rappels sont activés sur ce téléphone !', 'test');
      } else toast('Notifications refusées dans les réglages du téléphone.');
      route.keep = true; route();
    };
    const l = $('#remlist');
    if (l) l.onclick = () => modal(`<h3 class="pop">🔔 Tous les rappels</h3><p class="small muted">Heures de Londres, sauf mention.</p>` +
      REM.map(r => `<div class="next-row"><div class="t" style="min-width:74px">${fmtDate(r.at)}</div><div class="grow small"><b>${esc(r.title)}</b><br>${esc(r.body)}</div></div>`).join(''));
    document.querySelectorAll('[data-dip]').forEach(x => x.onclick = () => diploma(x.dataset.dip));
  }

  function fmtDate(ms) {
    const d = new Date(ms);
    const days = ['dim', 'lun', 'mar', 'mer', 'jeu', 'ven', 'sam'];
    return `${days[d.getUTCDay()]} ${d.getUTCDate()}<br>${String(d.getUTCHours()).padStart(2, '0')}h${String(d.getUTCMinutes()).padStart(2, '0')}`;
  }

  async function notify(title, body, tag) {
    try {
      const reg = await navigator.serviceWorker.ready;
      await reg.showNotification(title, { body, tag, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', data: { url: './#accueil' } });
    } catch (e) {
      try { new Notification(title, { body, icon: 'icons/icon-192.png' }); } catch (_) { toast(title); }
    }
  }

  let timers = [];
  function scheduleNotifs() {
    timers.forEach(clearTimeout); timers = [];
    if (!S.notif || !('Notification' in window) || Notification.permission !== 'granted') return;
    const t = now();
    REM.forEach(r => {
      if (S.shown[r.id]) return;
      const delay = r.at - t;
      if (delay <= 0 && delay > -20 * 60000) { S.shown[r.id] = 1; save(); notify(r.title, r.body, r.id); }
      else if (delay > 0 && delay < 864e5) timers.push(setTimeout(() => { S.shown[r.id] = 1; save(); notify(r.title, r.body, r.id); }, delay));
    });
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { scheduleNotifs(); if (location.hash === '' || location.hash === '#accueil') { route.keep = true; route(); } } });

  // ---------- Installation ----------
  let deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; const c = $('#installcard'); if (c) { route.keep = true; route(); } });
  const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  function installCard() {
    if (standalone()) return '';
    let body;
    if (deferredPrompt) body = `<button class="btn gold block" id="installbtn">📲 Installer Mission London</button>`;
    else if (isIOS()) body = `<p class="small" style="margin:0">Dans <b>Safari</b> : touchez <b>Partager</b> <span style="font-size:17px">⎙</span> puis <b>« Sur l’écran d’accueil »</b>. L’icône Mission London apparaît comme une vraie appli, qui marche sans connexion.</p>`;
    else body = `<p class="small" style="margin:0">Dans <b>Chrome</b> : menu <b>⋮</b> puis <b>« Installer l’application »</b> (ou « Ajouter à l’écran d’accueil »). L’appli marche ensuite sans connexion.</p>`;
    return `<div class="card" id="installcard"><h3>📲 Installer l’appli</h3>${body}</div>`;
  }
  function bindInstall() {
    const b = $('#installbtn');
    if (b) b.onclick = async () => { deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; route.keep = true; route(); };
  }

  // ---------- PROGRAMME ----------
  function defaultDay() {
    const sit = situation();
    if (sit.phase === 'during') return sit.day.n;
    return sit.phase === 'after' ? 6 : 1;
  }

  function daySelector(tab, sel, list) {
    const sit = situation();
    const todayN = sit.phase === 'during' ? sit.day.n : 0;
    return `<div class="days">${list.map(d => `<button style="--c:${d.color}" class="${d.n === sel ? 'on' : ''} ${d.n === todayN ? 'today' : ''}" onclick="location.hash='${tab}/${d.n}'"><b>J${d.n}</b><small>${d.short}</small></button>`).join('')}</div>`;
  }

  function resaPill(id) {
    const r = RES.find(x => x.id === id);
    if (!r) return '';
    return r.todo && !S.booked[id] ? '<span class="pill todo">⏳ À réserver</span>' : '<span class="pill ok">✅ Réservé</span>';
  }

  function transports(s) {
    if (!s.tr && !s.note) return '';
    return `<div class="trs">${(s.tr || []).map(([m, l, txt]) => `<div class="tr">${lineBadge(m, l)}<span>${esc(txt)}</span></div>`).join('')}${s.note ? `<div class="note">${s.note}</div>` : ''}</div>`;
  }

  function renderProgramme(arg) {
    const n = +arg || defaultDay();
    const d = dayByN(n) || TRIP.days[0];
    document.documentElement.style.setProperty('--accent', d.color);
    const t = now();
    const sit = situation();
    const curIdx = sit.phase === 'during' && sit.day === d && sit.cur ? sit.cur.i : -1;
    let h = `<header class="page-head" style="background:${d.color}">
      <div class="kicker" style="color:#fffd">Jour ${d.n} · ${d.label}</div>
      <h1>${d.emoji} ${esc(d.title)}</h1><div class="sub serif">${esc(d.subtitle)}</div>
      ${d.captain ? `<a class="cap-chip" href="#capitaine/${d.n}" style="text-decoration:none"><i>👑</i>Capitaine de route : ${esc(d.captain)}</a>` : ''}
      <div class="big">J${d.n}</div></header>`;
    h += daySelector('programme', n, TRIP.days);
    h += `<div class="wrap"><p style="margin-top:4px">${d.intro}</p>
      <div class="small muted" style="margin:-4px 0 14px">🚆 Trains : ${esc(d.trains)}</div>
      <div class="tl">`;
    const dayAll = ALL.filter(x => x.day === d);
    d.steps.forEach((s, i) => {
      const x = dayAll[i];
      const cls = i === curIdx ? 'now' : (x.ts + 20 * 60000 < t && i < curIdx ? 'past' : '');
      h += `<div class="step ${cls}" id="s${i}">
        <div class="time">${s.t || ''}${s.tz === 'BE' ? '<small>h. belge</small>' : ''}</div><div class="dot"></div>
        <div>${i === curIdx ? '<span class="nowtag">MAINTENANT</span><br>' : ''}<h4>${esc(s.title)} ${s.resa ? resaPill(s.resa) : ''}</h4>
        ${s.text ? `<p>${s.text}</p>` : ''}${transports(s)}</div></div>`;
    });
    h += `</div>
      <div class="card dark"><h3>🎯 Le défi du jour</h3><div>${d.defi}</div>
      ${d.defiAnswer ? `<details style="margin-top:8px"><summary class="small" style="color:var(--gold);cursor:pointer">Voir la réponse</summary><p class="small">${d.defiAnswer}</p></details>` : ''}</div>
      <div class="card dashed"><h3>💡 Bon à savoir</h3><ul class="tips">${d.tips.map(x => `<li>${x}</li>`).join('')}</ul></div>
      <div class="card"><h3>✏️ Nos notes</h3><textarea id="notes" placeholder="Souvenirs, fous rires, bonnes adresses…">${esc(S.notes[n] || '')}</textarea></div>
    </div>`;
    view.innerHTML = h;
    $('#notes').oninput = e => { S.notes[n] = e.target.value; save(); };
    if (curIdx >= 0 && !route.keep) setTimeout(() => $('#s' + curIdx)?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 150);
  }

  // ---------- CARTE ----------
  let MAP = null, watchId = null, me = null, meAcc = null, lastPos = null, follow = false, homeMarker = null;
  function cleanupMap() {
    if (watchId !== null) { navigator.geolocation.clearWatch(watchId); watchId = null; }
    if (MAP) { MAP.remove(); MAP = null; }
    me = meAcc = homeMarker = null; follow = false;
    document.body.classList.remove('map-mode');
  }

  function renderMap(arg) {
    cleanupMap();
    const sit = situation();
    const sel = arg !== undefined ? +arg : (sit.phase === 'during' && sit.day.n <= 5 ? sit.day.n : 0);
    document.body.classList.add('map-mode');
    const chips = [{ n: 0, short: 'Tout', color: '#15213d', label: 'Tous' }].concat(TRIP.days.slice(0, 5));
    view.innerHTML = `<div id="map"></div>
      <div class="map-top"><div class="days">${chips.map(d => `<button style="--c:${d.color}" class="${d.n === sel ? 'on' : ''}" onclick="location.hash='carte/${d.n}'"><b>${d.n ? 'J' + d.n : 'Tous'}</b><small>${d.short}</small></button>`).join('')}</div></div>
      <div class="map-btns"><button id="homebtn" aria-label="Maison">🏡</button><button id="locbtn" aria-label="Me localiser"><span class="loc-ico"></span></button></div>
      <div id="mapmsg" class="map-msg" ${navigator.onLine ? 'hidden' : ''}>📴 Hors connexion : seules les zones déjà regardées avec du réseau s’affichent. Les épingles et le point bleu marchent quand même.</div>`;

    if (typeof L === 'undefined') { $('#map').innerHTML = '<p style="padding:20px">Carte indisponible.</p>'; return; }
    MAP = L.map('map', { zoomControl: false, tap: true }).setView([51.505, -0.13], 12);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(MAP);

    const bounds = [];
    PLACES.forEach(p => {
      if (sel && p.day && p.day !== sel) return;
      const d = p.day ? dayByN(p.day) : null;
      const color = d ? d.color : '#5b6270';
      const icon = L.divIcon({ className: '', html: `<div class="pin" style="--c:${color}"><span>${p.e}</span></div>`, iconSize: [34, 42], iconAnchor: [17, 40], popupAnchor: [0, -36] });
      const pop = `<div class="pop-in"><b>${esc(p.n)}</b><br>${d ? `<span style="color:${color};font-weight:700">J${d.n} · ${d.short}${p.t ? ' · ' + hhmm(p.t) : ''}</span>${p.resa ? ' <span class="pill ok">✅ Réservé</span>' : ''}<br><a href="#programme/${d.n}">Voir le programme du jour →</a>` : esc(p.d || '')}</div>`;
      L.marker([p.lat, p.lng], { icon, zIndexOffset: d ? 100 : 0 }).addTo(MAP).bindPopup(pop, { autoPanPaddingTopLeft: [12, 100], autoPanPaddingBottomRight: [70, 20] });
      if (!sel || p.day) bounds.push([p.lat, p.lng]);
    });
    drawHome();
    if (sel && bounds.length) MAP.fitBounds(bounds, { padding: [50, 70], maxZoom: 15 });

    startWatch(false);
    $('#locbtn').onclick = () => {
      follow = true;
      if (lastPos) MAP.flyTo(lastPos, Math.max(MAP.getZoom(), 16), { duration: .8 });
      else { toast('Recherche de votre position…'); startWatch(true); }
    };
    $('#homebtn').onclick = () => {
      if (S.home) { MAP.flyTo(S.home, 16, { duration: .8 }); homeMarker && setTimeout(() => homeMarker.openPopup(), 900); return; }
      if (!lastPos) return toast('Activez d’abord la localisation (bouton ◎).');
      if (confirm('Enregistrer votre position actuelle comme « Maison » ? (À faire une fois arrivés chez Helen.)')) { S.home = lastPos; save(); drawHome(); toast('Maison enregistrée 🏡'); }
    };
    MAP.on('dragstart', () => { follow = false; });
    MAP.on('popupopen', e => {
      const b = e.popup.getElement().querySelector('[data-home]');
      if (b) b.onclick = () => {
        if (b.dataset.home === 'del') { if (confirm('Supprimer la maison de la carte ?')) { S.home = null; save(); drawHome(); } }
        else if (lastPos) { S.home = lastPos; save(); drawHome(); toast('Maison déplacée ici 🏡'); }
        else toast('Position inconnue : touchez d’abord ◎');
      };
    });
  }

  function drawHome() {
    if (!MAP) return;
    if (homeMarker) { homeMarker.remove(); homeMarker = null; }
    if (!S.home) return;
    const icon = L.divIcon({ className: '', html: '<div class="pin" style="--c:#c9921b"><span>🏡</span></div>', iconSize: [34, 42], iconAnchor: [17, 40], popupAnchor: [0, -36] });
    homeMarker = L.marker(S.home, { icon, zIndexOffset: 200 }).addTo(MAP)
      .bindPopup('<div class="pop-in"><b>Maison (chez Helen)</b><br><button class="tog" data-home="move">📍 Mettre à ma position</button> <button class="tog" data-home="del">🗑️</button></div>');
  }

  function startWatch(userAsked) {
    if (!('geolocation' in navigator)) { if (userAsked) toast('Localisation non disponible sur cet appareil.'); return; }
    if (watchId !== null) return;
    watchId = navigator.geolocation.watchPosition(pos => {
      if (!MAP) return;
      const ll = [pos.coords.latitude, pos.coords.longitude];
      const first = !lastPos;
      lastPos = ll;
      if (!me) {
        meAcc = L.circle(ll, { radius: pos.coords.accuracy, color: '#1a73e8', weight: 1, fillColor: '#1a73e8', fillOpacity: .12, interactive: false }).addTo(MAP);
        me = L.marker(ll, { icon: L.divIcon({ className: '', html: '<div class="me-dot"></div>', iconSize: [22, 22], iconAnchor: [11, 11] }), zIndexOffset: 1000, interactive: false }).addTo(MAP);
      } else { me.setLatLng(ll); meAcc.setLatLng(ll).setRadius(pos.coords.accuracy); }
      $('#locbtn')?.classList.add('on');
      if (follow || (first && userAsked)) MAP.panTo(ll);
    }, err => {
      watchId !== null && navigator.geolocation.clearWatch(watchId); watchId = null;
      if (userAsked || err.code !== 1) toast(err.code === 1 ? 'Localisation refusée : autorisez-la dans les réglages du navigateur.' : 'Position introuvable pour le moment.');
    }, { enableHighAccuracy: true, maximumAge: 10000, timeout: 30000 });
  }
  window.addEventListener('online', () => { const m = $('#mapmsg'); if (m) m.hidden = true; });
  window.addEventListener('offline', () => { const m = $('#mapmsg'); if (m) m.hidden = false; });

  // ---------- CAPITAINE ----------
  function renderCaptain(arg) {
    const sit = situation();
    let n = +arg || (sit.phase === 'during' ? Math.min(sit.day.n, 5) : (sit.phase === 'after' ? 5 : 1));
    if (n > 5) n = 5;
    const d = dayByN(n);
    const card = TRIP.captainCards[n];
    const G = TRIP.captainGuide;
    document.documentElement.style.setProperty('--accent', d.color);
    let h = `<header class="page-head" style="background:${n === 1 ? '#15213d' : d.color}">
      <div class="kicker" style="color:${n === 1 ? 'var(--gold)' : '#fffd'}">Carte du capitaine · Jour ${n} · ${d.label}</div>
      <h1>${n === 1 ? 'Les cartes du <span style="color:var(--gold)">Capitaine</span>' : d.emoji + ' ' + esc(d.title)}</h1>
      ${n === 1 ? '<div class="sub serif">Cette semaine, ce sont Agathe, Anouck et Charlie qui guident Papa et Maman dans Londres !</div>' : ''}
      ${d.captain ? `<span class="cap-chip"><i>👑</i>Capitaine : ${esc(d.captain)}</span>` : ''}
      <div class="big">J${n}</div></header>`;
    h += daySelector('capitaine', n, TRIP.days.slice(0, 5));
    h += `<div class="wrap">`;

    if (n === 1) {
      h += `<details class="card" open><summary>🧭 Le rôle du Capitaine</summary><ol>${G.role.map(x => `<li>${x}</li>`).join('')}</ol></details>
        <details class="card"><summary>🪧 Lire les panneaux</summary><p>Dans le métro, chaque ligne a sa couleur. Sur le quai, on lit la <b>direction</b> :</p>
          <div class="signboard"><span>⬆ Northbound</span><span>Jubilee line</span></div><p>${G.signs}</p>
          <div class="legend">${['victoria', 'jubilee', 'piccadilly', 'district', 'central', 'northern', 'elizabeth', 'train', 'bus', 'boat', 'walk'].map(m => lineBadge(m)).join('')}</div></details>
        <details class="card"><summary>🗝️ Les règles d’or</summary><ul class="tips" style="margin-top:10px">${G.rules.map(x => `<li>${x}</li>`).join('')}</ul></details>
        <div class="card"><h3>🎯 Mission du jour 1 (samedi 26)</h3><p style="margin-top:0">${card.mission}</p>
          ${card.checks.map((c, i) => checkbox('d1', 'm' + i, c)).join('')}</div>
        <div class="card"><h3>👑 Qui est capitaine quand ?</h3><p class="small muted" style="margin-top:-4px">(à échanger si vous voulez !)</p>${whoGrid()}</div>`;
    } else {
      const total = card.legs.reduce((a, l) => a + l.stops.length, 0);
      const done = card.legs.reduce((a, l, li) => a + l.stops.filter((_, si) => S.stops[`${n}-${li}-${si}`]).length, 0);
      h += `<div class="card" style="padding:12px 16px"><div class="row"><div class="grow small"><b>${done} / ${total}</b> stations cochées</div>
        ${done ? `<button class="tog" id="reset">↺ Tout décocher</button>` : ''}</div><div class="prog"><i style="width:${total ? done / total * 100 : 0}%"></i></div></div>`;
      card.legs.forEach((l, li) => {
        const L = LINES[l.mode];
        const lc = l.mode === 'walk' ? '#a39a86' : L.c;
        h += `<div class="card leg">
          <div class="leg-head"><div class="leg-num" style="background:${lc}">${li + 1}</div>
            <div class="grow">${lineBadge(l.mode, l.badge || (L.u ? L.n.replace(' line', '') : L.n))}
              <h4>${esc(l.from)} <span style="color:${d.color}">➜</span> ${esc(l.to)}</h4>
              <div class="small">${l.text}${l.cap ? ` Capitaine : <b>${esc(l.cap)}</b>.` : ''}</div>
              <div class="leg-meta">${l.nb ? `<span class="nb"><b>${l.nb}</b> ${l.nb > 1 ? 'ARRÊTS' : 'ARRÊT'}</span>` : ''}<span>⏱ ${esc(l.dur)}</span></div></div></div>
          <div class="stops ${l.mode === 'walk' ? 'walk' : ''}" style="--lc:${lc}">
            ${l.stops.map((s, si) => `<div class="stop ${si === 0 || si === l.stops.length - 1 ? 'end' : ''} ${S.stops[`${n}-${li}-${si}`] ? 'on' : ''}" data-k="${n}-${li}-${si}"><span class="o"></span><span class="sn">${esc(s)}</span></div>`).join('')}
          </div>
          <div class="eye">👀 ${l.tip}</div></div>`;
      });
      h += `<div class="card dark"><h3>🎯 Défi du capitaine</h3><div>${card.defi}</div>
        ${card.defiAnswer ? `<details style="margin-top:8px"><summary class="small" style="color:var(--gold);cursor:pointer">Voir la réponse</summary><p class="small">${card.defiAnswer}</p></details>` : ''}</div>`;
    }

    h += `<div class="card" style="text-align:center"><h3>🏅 Brevet de capitaine</h3>
      <p class="small muted" style="margin-top:-4px">Papa et Maman valident chaque capitaine après sa journée. Touchez un tampon validé pour voir le diplôme.</p>
      <div class="stamps">${G.kids.map(k => `<button class="stamp ${S.brevet[k] ? 'on' : ''}" data-k="${k}">🚇<br>${k}<br>${S.brevet[k] ? 'validé ✓' : 'à valider'}</button>`).join('')}</div></div>`;
    h += `</div>`;
    view.innerHTML = h;

    view.querySelectorAll('.stop').forEach(el => el.onclick = () => {
      const k = el.dataset.k;
      S.stops[k] = !S.stops[k]; save();
      if (navigator.vibrate) navigator.vibrate(12);
      route.keep = true; const y = scrollY; renderCaptain(n); scrollTo(0, y);
    });
    const r = $('#reset');
    if (r) r.onclick = () => { if (confirm('Décocher toutes les stations de ce jour ?')) { Object.keys(S.stops).forEach(k => { if (k.startsWith(n + '-')) delete S.stops[k]; }); save(); renderCaptain(n); } };
    bindChecks(() => { const y = scrollY; renderCaptain(n); scrollTo(0, y); });
    view.querySelectorAll('.stamp').forEach(el => el.onclick = () => {
      const k = el.dataset.k;
      if (S.brevet[k]) return diploma(k, true);
      if (confirm(`Valider le brevet de capitaine de ${k} ?`)) { S.brevet[k] = true; save(); const y = scrollY; renderCaptain(n); scrollTo(0, y); diploma(k, true); }
    });
  }

  function diploma(name, canUndo) {
    modal(`<div class="diploma"><div style="font-size:44px">🏅</div>
      <h2>Diplôme de<em>Capitaine de Londres</em></h2>
      <div class="serif muted">est décerné à</div><div class="name">${esc(name)}</div>
      <p class="serif">pour avoir guidé sa famille à travers Londres en métro, en train, en bus et en bateau, du 26 au 31 décembre 2026, sans jamais (trop) se perdre.</p>
      <div class="motto">MIND THE GAP · KEEP CALM · CARRY ON</div>
      <div class="row" style="justify-content:space-around;margin-top:18px" ><span class="serif">Papa</span><span class="serif">Maman</span></div></div>
      ${canUndo ? `<button class="btn ghost block" id="undo" style="margin-top:12px">Retirer la validation</button>` : ''}`);
    const u = $('#undo');
    if (u) u.onclick = () => { delete S.brevet[name]; save(); $('#modal').hidden = true; route.keep = true; route(); };
  }

  // Cases à cocher génériques : data-store / data-id
  function checkbox(store, id, label, sub) {
    const on = !!S[store][id];
    return `<label class="chk ${on ? 'done' : ''}"><input type="checkbox" data-store="${store}" data-id="${id}" ${on ? 'checked' : ''}><span class="box"></span><span class="grow"><span class="t1">${label}</span>${sub ? `<div class="small muted">${sub}</div>` : ''}</span></label>`;
  }
  function bindChecks(after) {
    view.querySelectorAll('input[data-store]').forEach(i => i.onchange = () => {
      S[i.dataset.store][i.dataset.id] = i.checked; save();
      i.closest('.chk').classList.toggle('done', i.checked);
      if (after) after();
    });
  }

  // ---------- RÉSERVATIONS ----------
  function renderResas() {
    const t = now();
    const sorted = RES.filter(r => !r.todo).sort((a, b) => a.ts - b.ts);
    const todo = RES.filter(r => r.todo);
    const dl = sorted.filter(r => S.resaDl[r.id]).length;
    let h = `<header class="page-head"><div class="kicker">Tout est calé</div><h1>Les réservations ✔</h1>
      <div class="sub small">Cochez au fur et à mesure que les billets sont téléchargés sur les téléphones. Pour chaque créneau, on vise d’arriver <b>15 min avant</b>.</div></header>
      <div class="wrap">`;
    h += `<span class="section-label" style="background:#2a9d8f">Déjà réservé ✅</span> <span class="small muted">${dl}/${sorted.length} billets téléchargés</span>`;
    h += `<div class="card">${sorted.map(r => resaRow(r, t)).join('')}</div>`;
    h += `<span class="section-label" style="background:var(--red)">Encore à réserver ⏳</span>`;
    h += `<div class="card">${todo.map(r => resaRow(r, t)).join('')}<p class="small muted" style="margin-bottom:0">${TRIP.removed}</p></div>`;
    h += `<h3 class="pop" style="margin:18px 0 10px">🧳 Préparatifs</h3>`;
    h += TRIP.prep.map(p => `<div class="card" style="padding:4px 16px">${checkbox('prep', p.id, `<b>${p.e} ${p.title}</b>`, p.text)}</div>`).join('');
    h += reminderCard();
    h += `</div>`;
    view.innerHTML = h;
    bindChecks();
    bindReminderButtons();
    view.querySelectorAll('[data-dl]').forEach(b => b.onclick = () => { const id = b.dataset.dl; S.resaDl[id] = !S.resaDl[id]; save(); route.keep = true; const y = scrollY; renderResas(); scrollTo(0, y); });
    view.querySelectorAll('[data-bk]').forEach(b => b.onclick = () => { const id = b.dataset.bk; S.booked[id] = !S.booked[id]; save(); route.keep = true; const y = scrollY; renderResas(); scrollTo(0, y); toast(S.booked[id] ? 'Bravo, c’est réservé ! 🎉' : 'Marqué « à réserver »'); });
  }

  function resaRow(r, t) {
    const d = dayByN(r.day);
    const past = r.ts < t - 60 * 60000;
    const soon = r.ts > t && r.ts - t < 36 * 36e5;
    return `<div class="resa" style="--accent:${d.color};${past ? 'opacity:.55' : ''}">
      <div class="row"><div class="when grow">${d.short} · ${r.approx ? '~' : ''}${hhmm(r.t)}${r.tz === 'BE' ? ' (heure belge)' : ''}</div>${soon ? `<span class="in">${until(r.ts - t)}</span>` : ''}</div>
      <h4>${esc(r.name)}</h4><div class="small muted">${esc(r.note)}</div>
      <div class="acts">
        ${r.todo ? `<button class="tog ${S.booked[r.id] ? 'on' : ''}" data-bk="${r.id}">${S.booked[r.id] ? '✅ Réservé' : '⏳ Marquer comme réservé'}</button>` : ''}
        ${!r.todo || S.booked[r.id] ? `<button class="tog ${S.resaDl[r.id] ? 'on' : ''}" data-dl="${r.id}">${S.resaDl[r.id] ? '📱 Billet sur les téléphones' : '☐ Billet téléchargé ?'}</button>` : ''}
        ${r.url ? `<a class="tog" href="${r.url}" target="_blank" rel="noopener">🌐 Site</a>` : ''}
        ${r.tel ? `<a class="tog" href="tel:${r.tel}">📞 ${r.telLabel}</a>` : ''}
        <a class="tog" href="#programme/${r.day}">🗓️ J${r.day}</a>
      </div></div>`;
  }

  // ---------- INFOS ----------
  const INFO_TABS = [['urgences', '🚨 Urgences'], ['restos', '🍴 Restos'], ['budget', '💷 Budget'], ['transports', '🚇 Transports'], ['jeux', '🎲 Jeux']];
  function renderInfos(arg) {
    const sec = INFO_TABS.some(x => x[0] === arg) ? arg : 'urgences';
    let h = `<header class="page-head"><div class="kicker">Infos utiles</div><h1>${INFO_TABS.find(x => x[0] === sec)[1]}</h1></header>
      <nav class="seg">${INFO_TABS.map(([k, l]) => `<a href="#infos/${k}" class="${k === sec ? 'on' : ''}">${l}</a>`).join('')}</nav><div class="wrap">`;
    h += ({ urgences: infoUrgences, restos: infoRestos, budget: infoBudget, transports: infoTransports, jeux: infoJeux })[sec]();
    h += `</div>`;
    view.innerHTML = h;
    bindChecks(sec === 'restos' ? () => { const c = $('#foodcount'); if (c) c.textContent = Object.values(S.food).filter(Boolean).length; } : null);
    view.querySelectorAll('.bingo button').forEach(b => b.onclick = () => { const i = b.dataset.i; S.bingo[i] = !S.bingo[i]; save(); b.classList.toggle('on', S.bingo[i]); if (navigator.vibrate) navigator.vibrate(12); });
    const rb = $('#bingoreset');
    if (rb) rb.onclick = () => { if (confirm('Effacer la grille de bingo ?')) { S.bingo = {}; save(); renderInfos('jeux'); } };
  }

  function infoUrgences() {
    const T = TRIP;
    return `<div class="emerg">${T.emergency.map(e => e.tel ? `<a href="tel:${e.tel}"><b>${e.n}</b>${e.label}</a>` : `<div><b>${e.n}</b>${e.label}</div>`).join('')}</div>
      <div class="card"><h3>🏡 Notre camp de base</h3><p style="margin:0"><b>${T.base.address}</b></p><p class="small muted">${T.base.text}</p>
        <a class="btn ghost block" href="https://maps.google.com/?q=${encodeURIComponent('Bradley Road, SE19 3NT, London')}" target="_blank" rel="noopener">🗺️ Ouvrir dans Plans (connexion requise)</a></div>
      <div class="card"><h3>📞 Numéros des réservations</h3>
        ${T.reservations.filter(r => r.tel).map(r => `<div class="next-row"><div class="grow"><b>${esc(r.name)}</b><div class="small muted">${esc(r.note)}</div></div><a class="tog" href="tel:${r.tel}">📞 ${r.telLabel}</a></div>`).join('')}</div>
      <div class="card"><h3>🧭 Si on est séparés</h3><p style="margin:0">On <b>descend à l’arrêt suivant et on attend</b> sur le quai. Le reste de la famille revient chercher.</p></div>
      <div class="card"><h3>🗣️ Mini-lexique de survie</h3><div class="lex">${T.lexique.map(([a, b]) => `<div><b>${a}</b> · ${b}</div>`).join('')}</div></div>`;
  }

  function infoRestos() {
    const T = TRIP;
    const n = Object.values(S.food).filter(Boolean).length;
    return `<div class="card"><h3>😋 Le carnet gourmand</h3><p class="small muted" style="margin-top:-4px">La mission dans la mission : goûter les 10 classiques avant le 31 ! <b><span id="foodcount">${n}</span>/10</b></p>
        ${T.food.map((f, i) => checkbox('food', i, `<span class="food"><span class="em">${f.e}</span><span><b>${f.n}</b><div class="small muted">${f.d}</div></span></span>`)).join('')}</div>
      <div class="card" style="padding:12px"><h3 style="margin-left:4px">📍 Nos adresses, jour par jour</h3>
        <table><tr><th>Jour</th><th>Adresse</th><th>Prix</th><th>Réservé ?</th></tr>
        ${T.restaurants.map(r => `<tr><td><b>${r.j}</b></td><td><b>${r.n}</b><div class="small muted">${r.q} · ${r.type}</div></td><td>${r.p}</td><td>${r.r}</td></tr>`).join('')}</table></div>
      ${T.foodTips.map(f => `<div class="card"><h3>${f.e} ${f.t}</h3><p style="margin:0">${f.d}</p></div>`).join('')}`;
  }

  function infoBudget() {
    const B = TRIP.budget;
    return `<p class="small muted" style="margin-top:0">${B.intro}</p>
      <div class="budget-top"><div>Fourchette totale<b>${B.range}</b>soit ${B.rangeEur}</div><div>Budget réaliste à prévoir<b>${B.real}</b>soit ${B.realEur}</div></div>
      <div class="card" style="padding:12px"><table><tr><th>Poste</th><th style="text-align:right">Estimation</th></tr>
        ${B.rows.map(([e, n, d, v]) => `<tr><td><b>${e} ${n}</b>${d ? `<div class="small muted">${d}</div>` : ''}</td><td class="r">${v}</td></tr>`).join('')}
        <tr class="total"><td>TOTAL estimé</td><td class="r">${B.total}</td></tr></table></div>
      <div class="card"><h3>➕ En dehors du budget</h3>${B.outside.map(([e, n, v]) => `<div class="next-row"><div class="grow">${e} ${n}</div><div class="small muted">${v}</div></div>`).join('')}</div>`;
  }

  function infoTransports() {
    const T = TRIP.transport;
    const cols = TRIP.days.map(d => d.color);
    return `<div class="card"><h3>🏡 Le camp de base</h3><p style="margin:0">${T.base}</p></div>
      <div class="card warn"><h3>⚠️ Noël = horaires spéciaux</h3><p class="small" style="margin-top:0">Regardez chaque veille au soir l’heure exacte du train dans Citymapper ou TfL Go.</p>
        <div class="xmas">${T.xmas.map(([d, x], i) => `<div style="--c:${cols[i]}"><b>${d}</b>${x}</div>`).join('')}</div></div>
      <div class="card"><h3>💷 Combien ça coûte ?</h3><p style="margin:0">${T.cost}</p></div>
      <div class="card"><h3>⏱️ Notre règle d’or</h3><p style="margin:0">${T.rule}</p></div>
      <div class="card"><h3>🧭 Bons réflexes</h3><p style="margin:0">${T.reflexes}</p></div>
      <div class="card"><h3>🎨 Lire les trajets</h3><div class="legend" style="margin:0 0 8px">${['walk', 'train', 'victoria', 'jubilee', 'piccadilly', 'district', 'central', 'northern', 'elizabeth', 'bus', 'boat', 'car'].map(m => lineBadge(m)).join('')}</div><p class="small muted" style="margin:0">${T.lines}</p></div>`;
  }

  function infoJeux() {
    const T = TRIP;
    return `<div class="card"><h3>🎲 Le Bingo de Londres</h3><p class="small muted" style="margin-top:-4px">Cochez une case dès que vous voyez la chose. Le premier qui complète une ligne gagne un chocolat chaud. La première grille pleine choisit le dessert du dernier soir !</p>
        <div class="bingo">${T.bingo.map((b, i) => `<button data-i="${i}" class="${S.bingo[i] ? 'on' : ''}">${b}</button>`).join('')}</div>
        <button class="btn ghost block" id="bingoreset" style="margin-top:10px">↺ Nouvelle grille</button></div>
      <div class="card"><h3>🎯 Les défis du jour</h3>${T.days.map(d => `<div class="next-row"><div class="t" style="color:${d.color}">J${d.n}</div><div class="grow small">${d.defi}${d.defiAnswer ? `<details><summary style="cursor:pointer;color:var(--muted)">Réponse</summary>${d.defiAnswer}</details>` : ''}</div></div>`).join('')}</div>
      <div class="card"><h3>🗣️ Mini-lexique de survie</h3><div class="lex">${T.lexique.map(([a, b]) => `<div><b>${a}</b> · ${b}</div>`).join('')}</div></div>`;
  }

  // ---------- Démarrage ----------
  if ('serviceWorker' in navigator) {
    const hadController = !!navigator.serviceWorker.controller;
    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      // Nouvelle version publiée : on recharge une fois pour l'afficher.
      if (hadController && !refreshing) { refreshing = true; location.reload(); }
    });
    navigator.serviceWorker.register('sw.js').then(r => r.update()).catch(() => {});
  }
  route();
  scheduleNotifs();
})();
