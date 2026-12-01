(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s) => document.querySelector(s);

  /* ───── language ───── */
  const EN = {
    skip: 'Skip to work', navLabel: 'Sections',
    navWork: 'Work', navArt: 'Art', navAbout: 'About', navContact: 'Contact', sign: 'OPEN',
    role: 'Android developer · embedded systems · graffiti',
    lede: 'I build mobile apps with Kotlin, Jetpack Compose and Flutter, and wearable hardware with ESP32 and BLE. The rest of the time I put letters on walls. Lift the shutter and come in.',
    handleOpen: 'Lift the shutter', handleClose: 'Pull it down',
    workTitle: 'Work', workIntro: 'My graduation project, personal work and university research projects. Open-source ones are linked.',
    csBody: 'My graduation project: a wearable posture tracker clipped to your back that warns your phone when you slouch. An ESP32-C3 and MPU6050 measure tilt and send it over BLE, and an 800 mAh battery lasts more than 15 hours. The Android app is built with Jetpack Compose and Room; I modelled the enclosure in Fusion 360 and 3D printed it.',
    csDates: 'October 2025 – May 2026 · graduation project',
    planLead: 'Agenda, calendar and to-do in one app. You type a plan as a plain sentence and it lands in the right slot.',
    planBody: 'It pulls dates out of an exam timetable PDF and spreads tasks with a duration and a deadline over your free time. No account, no server, no cloud: everything stays on the phone. Turkish and English.',
    planDates: 'Personal project · 2026',
    appName: 'Wordplan', seeCode: 'See the code', soonPlay: 'Coming soon · Google Play', sample: 'Real screens · sample data',
    planAlt1: 'Wordplan app Today screen: classes on an hour timeline, an auto-scheduled thesis session and a run.',
    planAlt2: 'Wordplan app screen for typing a plan as a plain sentence.',
    parserBody: 'The brain of Wordplan, an open-source package I published on pub.dev. It pulls date, time, duration, deadline, recurrence and priority out of Turkish and English sentences. No network, no model, no dependencies; fast enough to run on every keystroke, and it fixes typos like "yrın".',
    openSource: 'Open source', fromReadme: 'README examples',
    lgDate: 'date', lgTime: 'time', lgDur: 'duration / priority', lgFix: 'corrected',
    moreTitle: 'More work on the wall',
    vrTitle: 'Disaster VR',
    vrBody: 'An earthquake preparedness and evacuation training simulation for Meta Quest, built in Unity. It records position, gaze and task times in each session and produces a heat-map report for the instructor. I lead the project.',
    vrDates: 'January 2026 – ongoing',
    dtsTitle: 'Hardware Tracking',
    dtsBody: 'An enterprise hardware tracking system I built in Flutter during my internship at ERÜ IT: assignment and maintenance flows, a barcode for every device, and REST API integration with the existing infrastructure.',
    barcode: 'Barcode', dtsDates: 'July – August 2026 · internship',
    riscTitle: 'RISC-V microcontroller',
    riscBody: 'Design and verification of secure, energy-efficient RISC-V microcontroller modules for the Teknofest Chip Design competition, with hardware simulations in Verilog and SystemVerilog.',
    aiTitle: 'AI pre-interview assistant',
    aiBody: 'Joint research with the counselling department: an AI-assisted psychological pre-interview assistant for mental health applications. On the prototype I owned the backend design and AI integration. I spoke at a workshop on the topic in October 2025.',
    aiLabel: 'AI integration', aiDates: 'April 2025 – ongoing',
    printTitle: '3D printer tools',
    printBody: 'A Spoolman bridge for Bambu Lab printers that tracks third-party filament automatically, plus a cross-platform tray app showing the filament left in each AMS slot.',
    artTitle: 'Art',
    artBody: 'I work in calligraffiti and wildstyle: bending letters, stacking them into rings, finishing in chrome. My tag is yrs. The care I give spacing, alignment and type in an interface comes from here.',
    artLink: 'My pieces on @yarasarda',
    aboutTitle: 'About',
    about1: 'I’m a final-year computer engineering student at Erciyes University and a researcher in the IIoT and AI Research Group at ERÜ ArgePark.',
    about2: 'I like working where hardware meets software: getting sensor data onto a phone, turning it into an interface people understand, and printing the enclosure myself. I’ve worked at very different scales, from a wearable to a VR simulation, chip verification and an enterprise mobile app.',
    about3: 'Write to me about a job, an internship or a project idea.',
    logLabel: 'Experience', sum: 'Summer',
    x1Role: 'Intern engineer', x1Org: 'ERÜ IT Department, Mobile Apps Unit',
    x2Role: 'Intern', x2Org: 'Mega Bilgisayar · server and network setup',
    x3Role: 'Researcher', x3Org: 'IIoT and AI Research Group, ERÜ ArgePark',
    x4Role: 'Vice president', x5Role: 'Computer Engineering (taught in English)',
    toolsLabel: 'Tools I use',
    tKotlin: 'Android apps', tFlutter: 'Android, iOS, web', tRoom: 'Local data, networking', tEsp: 'Embedded, wearables', tFusion: '3D design and printing', tUnity: 'VR, Meta Quest', tLang: 'Other languages', tGit: 'Version control',
    contactTitle: 'Let’s talk', copy: 'Copy', copied: 'Copied to clipboard', copyFail: 'Couldn’t copy; the address is selected, press Ctrl+C',
    privacy: 'Wordplan privacy policy',
  };
  const TR = {};
  document.querySelectorAll('[data-i18n]').forEach((el) => { TR[el.dataset.i18n] = el.textContent; });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => { TR[el.dataset.i18nAria] = el.getAttribute('aria-label'); });
  document.querySelectorAll('[data-i18n-alt]').forEach((el) => { TR[el.dataset.i18nAlt] = el.alt; });
  Object.assign(TR, { handleOpen: 'Kepengi aç', handleClose: 'Kepengi indir', copied: 'Panoya kopyalandı', copyFail: 'Kopyalanamadı; adres seçili, Ctrl+C ile kopyala' });
  const titles = { tr: document.title, en: 'Yarasa · Arda Kaan Özsoy' };

  let lang = 'tr';
  try { if (localStorage.getItem('lang') === 'en') lang = 'en'; } catch (e) {}
  const t = (k) => (lang === 'en' ? EN : TR)[k] ?? TR[k] ?? '';

  function applyLang() {
    const d = lang === 'en' ? EN : TR;
    document.documentElement.lang = lang;
    document.title = titles[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => { const v = d[el.dataset.i18n]; if (v != null) { el.textContent = v; if (el.hasAttribute('data-text')) el.dataset.text = v; } });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => { const v = d[el.dataset.i18nAria]; if (v != null) el.setAttribute('aria-label', v); });
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => { const v = d[el.dataset.i18nAlt]; if (v != null) el.alt = v; });
    const btn = $('#lang');
    if (btn) {
      btn.setAttribute('aria-label', lang === 'en' ? 'Türkçeye geç' : 'Switch to English');
      const tr = $('#lang-tr'), en = $('#lang-en');
      if (tr && en) { tr.outerHTML = lang === 'tr' ? '<b id="lang-tr">TR</b>' : '<span id="lang-tr">TR</span>'; $('#lang-en').outerHTML = lang === 'en' ? '<b id="lang-en">EN</b>' : '<span id="lang-en">EN</span>'; }
    }
    updateHandle(true);
  }
  $('#lang')?.addEventListener('click', () => {
    lang = lang === 'tr' ? 'en' : 'tr';
    try { localStorage.setItem('lang', lang); } catch (e) {}
    applyLang();
  });

  /* ───── shutter ───── */
  const zone = $('.lift-zone'), stage = $('#stage'), handle = $('#handle');
  let lift = 0, open = null;
  function measure() {
    document.documentElement.style.setProperty('--sy', String(Math.round(scrollY)));
    if (!zone || !stage) return;
    if (reduce) { lift = 0; updateHandle(); return; }
    const span = zone.offsetHeight - innerHeight;
    lift = span > 0 ? Math.min(1, Math.max(0, scrollY / span)) : 0;
    stage.style.setProperty('--lift', lift.toFixed(4));
    updateHandle();
  }
  function updateHandle(force) {
    if (!handle) return;
    const isOpen = lift > 0.5;
    if (isOpen === open && !force) return;
    open = isOpen;
    handle.setAttribute('aria-pressed', String(isOpen));
    handle.querySelector('[data-i18n]').textContent = t(isOpen ? 'handleClose' : 'handleOpen');
  }
  let ticking = false;
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { measure(); ticking = false; }); } }, { passive: true });
  addEventListener('resize', measure);
  handle?.addEventListener('click', () => {
    if (reduce) { document.getElementById('isler').scrollIntoView(); return; }
    const top = lift > 0.5 ? 0 : zone.offsetHeight - innerHeight;
    scrollTo({ top, behavior: 'smooth' });
  });

  /* ───── parser demo (examples from the nl_task_parser README) ───── */
  const samples = [
    { parts: [['yarın', 'date'], [' '], ["15'te", 'time'], [' diş hekimi '], ['45 dk', 'dur']], out: '<b>diş hekimi</b> · Sat 24 Oct 15:00–15:45' },
    { parts: [['cumaya kadar', 'date'], [' rapor '], ['3 saat', 'dur'], [' '], ['!!', 'dur']], out: '<b>rapor</b> · deadline Fri 23:59 · estimate 3h · priority 2' },
    { parts: [['yrın', 'fix'], [' '], ['9da', 'time'], [' kahvaltı']], out: '<b>kahvaltı</b> · Sat 24 Oct 09:00 · "yrın" → "yarın"' },
    { parts: [['every friday', 'date'], [' '], ['7pm', 'time'], [' gym']], out: '<b>gym</b> · FREQ=WEEKLY;BYDAY=FR · 19:00' },
  ];
  const pin = $('#p-in'), pout = $('#p-out');
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const marked = (s) => s.parts.map(([txt, k]) => (k ? `<span class="tok ${k}">${esc(txt)}</span>` : esc(txt))).join('');
  if (pin && pout) {
    if (reduce) { pin.innerHTML = marked(samples[0]); }
    else {
      let i = 0;
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      (async function loop() {
        for (;;) {
          const s = samples[i % samples.length];
          const plain = s.parts.map((p) => p[0]).join('');
          pout.innerHTML = '&nbsp;';
          for (let c = 1; c <= plain.length; c++) { pin.textContent = plain.slice(0, c); await wait(55); }
          await wait(250);
          pin.innerHTML = marked(s);
          pout.innerHTML = s.out;
          await wait(3200);
          i++;
        }
      })();
    }
  }

  /* ───── copy e-mail ───── */
  const copyBtn = $('#copy'), mail = $('#mail'), toast = $('#toast');
  copyBtn?.addEventListener('click', () => {
    const addr = mail.textContent.trim();
    const fallback = () => { const r = document.createRange(); r.selectNodeContents(mail); const s = getSelection(); s.removeAllRanges(); s.addRange(r); toast.textContent = t('copyFail'); };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(addr).then(() => { toast.textContent = t('copied'); }, fallback);
    else fallback();
  });


  /* ───── stickers: line the groove pattern up with the shutter's slats ───── */
  function syncStickers() {
    const slat = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--slat')) || 26;
    document.querySelectorAll('[data-slats] .skin').forEach((el) => {
      let top = 0, n = el;
      while (n && !n.hasAttribute('data-slats')) { top += n.offsetTop; n = n.offsetParent; }
      const layerTop = top - el.offsetHeight * 0.45;
      el.style.setProperty('--phase', (-(((layerTop % slat) + slat) % slat)).toFixed(2) + 'px');
    });
  }
  syncStickers();
  addEventListener('resize', syncStickers);
  document.fonts?.ready.then(syncStickers);

  if (lang === 'en') applyLang();
  measure();
})();
