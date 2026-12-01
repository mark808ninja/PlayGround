/* Velvet Hours — game engine and views. */
(() => {
  'use strict';

  const { NIGHTS, MARA, JULIAN, NOA, SOLO } = window.VHStory;
  const characters = { mara: MARA, julian: JULIAN, noa: NOA };
  const portraits = { mara: VHArt.mara, julian: VHArt.julian, noa: VHArt.noa, solo: VHArt.solo };
  const icons = VHArt.icons;
  const charIds = ['mara', 'julian', 'noa'];

  const SAVE_KEY = 'velvetHours.save.v1';
  const ENDINGS_KEY = 'velvetHours.endings.v1';
  const AGE_KEY = 'velvetHours.age.v1';
  const SOUND_KEY = 'velvetHours.sound.v1';
  const TOTAL_ENDINGS = 13;

  const app = document.getElementById('app');
  const gateRoot = document.getElementById('gate-root');
  const modalRoot = document.getElementById('modal-root');
  const toastEl = document.getElementById('toast');

  const store = {
    get(key) {
      try { return window.localStorage.getItem(key); } catch { return null; }
    },
    set(key, value) {
      try { window.localStorage.setItem(key, value); } catch { /* storage can be unavailable */ }
    },
    remove(key) {
      try { window.localStorage.removeItem(key); } catch { /* storage can be unavailable */ }
    }
  };

  function freshGame() {
    return {
      v: 1,
      phase: 'night-intro',
      night: 1,
      actionsLeft: 3,
      heat: { mara: 0, julian: 0, noa: 0 },
      stats: { charm: 0, insight: 0, nerve: 0 },
      visits: { mara: false, julian: false, noa: false, rest: false },
      activeChar: null,
      lastChoice: null,
      history: [],
      startedAt: Date.now()
    };
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, Number(value) || 0));
  }

  function loadSave() {
    const raw = store.get(SAVE_KEY);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw);
      if (!parsed || parsed.v !== 1) return null;
      if (!['night-intro', 'board', 'scene', 'reaction', 'rest', 'night-end', 'finale', 'final-scene'].includes(parsed.phase)) return null;
      const base = freshGame();
      const merged = {
        ...base,
        ...parsed,
        night: clamp(parsed.night, 1, 5),
        actionsLeft: clamp(parsed.actionsLeft, 0, 3),
        heat: {
          mara: clamp(parsed.heat?.mara, 0, 15),
          julian: clamp(parsed.heat?.julian, 0, 15),
          noa: clamp(parsed.heat?.noa, 0, 15)
        },
        stats: {
          charm: clamp(parsed.stats?.charm, 0, 30),
          insight: clamp(parsed.stats?.insight, 0, 30),
          nerve: clamp(parsed.stats?.nerve, 0, 30)
        },
        visits: {
          mara: Boolean(parsed.visits?.mara),
          julian: Boolean(parsed.visits?.julian),
          noa: Boolean(parsed.visits?.noa),
          rest: Boolean(parsed.visits?.rest)
        },
        history: Array.isArray(parsed.history) ? parsed.history.slice(-80) : [],
        activeChar: ['mara', 'julian', 'noa', 'solo', null].includes(parsed.activeChar) ? parsed.activeChar : null
      };
      if (merged.phase === 'scene' && !characters[merged.activeChar]) return null;
      if (merged.phase === 'final-scene' && !['mara', 'julian', 'noa', 'solo'].includes(merged.activeChar)) return null;
      return merged;
    } catch {
      return null;
    }
  }

  function saveGame() {
    if (!game || game.phase === 'ending') return;
    store.set(SAVE_KEY, JSON.stringify(game));
  }

  function getEndings() {
    try {
      const parsed = JSON.parse(store.get(ENDINGS_KEY) || '[]');
      return Array.isArray(parsed) ? parsed.filter(item => typeof item === 'string') : [];
    } catch {
      return [];
    }
  }

  function recordEnding(id) {
    const found = getEndings();
    if (!found.includes(id)) store.set(ENDINGS_KEY, JSON.stringify([...found, id]));
  }

  let save = loadSave();
  let game = null;
  let screen = 'title';
  let modalOpen = false;
  let toastTimer = 0;

  const sound = {
    on: store.get(SOUND_KEY) === '1',
    ctx: null,
    master: null,
    nodes: []
  };

  const REST_OPTIONS = [
    {
      tag: 'insight',
      title: 'Study the room',
      text: 'Wipe down the bar and watch how people lean toward each other when they think no one is looking.',
      response: 'The room tells you things when you stop trying to be interesting. You come back to the floor with a clearer eye.',
      gain: 2
    },
    {
      tag: 'charm',
      title: 'Practice the pour',
      text: 'Measure, stir, taste, repeat. Make the ritual feel like second nature.',
      response: 'By the fourth try, your hands stop asking permission. The next drink you make looks like it belongs here.',
      gain: 2
    },
    {
      tag: 'nerve',
      title: 'Walk the block',
      text: 'Step into the rain without an umbrella. Let the city remind you that you live here now.',
      response: 'Two blocks and one deep breath later, the night feels less like a test and more like a place you chose.',
      gain: 2
    }
  ];

  /* ---------------------------------------------------------------- */
  /* Sound — a small, optional Web Audio ambience                      */
  /* ---------------------------------------------------------------- */

  function ensureAudio() {
    if (!sound.on || sound.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      sound.ctx = new AudioCtx();
      sound.master = sound.ctx.createGain();
      sound.master.gain.value = 0;
      sound.master.connect(sound.ctx.destination);
      const filter = sound.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 520;
      filter.Q.value = 0.7;
      filter.connect(sound.master);
      [110, 164.81, 220].forEach((freq, index) => {
        const osc = sound.ctx.createOscillator();
        const gain = sound.ctx.createGain();
        osc.type = index === 2 ? 'triangle' : 'sine';
        osc.frequency.value = freq;
        gain.gain.value = index === 2 ? 0.018 : 0.032;
        osc.connect(gain);
        gain.connect(filter);
        osc.start();
        sound.nodes.push(osc);
      });
      const lfo = sound.ctx.createOscillator();
      const lfoGain = sound.ctx.createGain();
      lfo.frequency.value = 0.08;
      lfoGain.gain.value = 0.008;
      lfo.connect(lfoGain);
      lfoGain.connect(sound.master.gain);
      lfo.start();
      sound.nodes.push(lfo);
      sound.master.gain.linearRampToValueAtTime(0.046, sound.ctx.currentTime + 2.4);
    } catch {
      sound.ctx = null;
    }
  }

  function toggleSound() {
    sound.on = !sound.on;
    store.set(SOUND_KEY, sound.on ? '1' : '0');
    if (sound.on) {
      ensureAudio();
      if (sound.ctx) {
        sound.ctx.resume().catch(() => {});
        sound.master.gain.cancelScheduledValues(sound.ctx.currentTime);
        sound.master.gain.linearRampToValueAtTime(0.046, sound.ctx.currentTime + 1.2);
      }
    } else if (sound.ctx && sound.master) {
      sound.master.gain.cancelScheduledValues(sound.ctx.currentTime);
      sound.master.gain.linearRampToValueAtTime(0, sound.ctx.currentTime + 0.7);
    }
    render();
    showToast(sound.on ? 'Sound on. The lounge is humming.' : 'Sound off.');
  }

  function note(freq, duration = 0.2, volume = 0.025) {
    if (!sound.on) return;
    ensureAudio();
    if (!sound.ctx) return;
    try {
      const osc = sound.ctx.createOscillator();
      const gain = sound.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, sound.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(volume, sound.ctx.currentTime + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, sound.ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(sound.master);
      osc.start();
      osc.stop(sound.ctx.currentTime + duration + 0.02);
    } catch { /* sound is optional */ }
  }

  /* ---------------------------------------------------------------- */
  /* Small helpers                                                     */
  /* ---------------------------------------------------------------- */

  const cap = value => value.charAt(0).toUpperCase() + value.slice(1);
  const nightData = () => NIGHTS[game.night - 1];
  const totalHeat = () => charIds.reduce((sum, id) => sum + game.heat[id], 0);
  const arcFor = id => characters[id].arcs[game.night - 1];
  const statName = tag => cap(tag);

  function showToast(message) {
    window.clearTimeout(toastTimer);
    toastEl.textContent = message;
    toastEl.classList.add('is-on');
    toastTimer = window.setTimeout(() => toastEl.classList.remove('is-on'), 2600);
  }

  function bokeh() {
    const spots = [
      [9, 22, 5, '#e8b76f', 0.32, 0], [17, 68, 3, '#e2a55d', 0.28, -2], [29, 34, 4, '#e46e78', 0.2, -4],
      [43, 15, 3, '#f3d4a1', 0.28, -1], [63, 24, 5, '#e8b76f', 0.24, -3], [71, 57, 3, '#c18bd6', 0.24, -5],
      [82, 37, 6, '#e46e78', 0.18, -2], [90, 72, 4, '#e8b76f', 0.26, -6], [55, 78, 3, '#f3d4a1', 0.2, -1]
    ];
    return `<div class="bokeh" aria-hidden="true">${spots.map(([left, top, size, color, opacity, delay]) =>
      `<span style="left:${left}%;top:${top}%;--s:${size}px;--b:${color};--o:${opacity};animation-delay:${delay}s"></span>`
    ).join('')}</div>`;
  }

  function hoursMarkup() {
    const dots = [0, 1, 2].map(index => `<i class="${index >= game.actionsLeft ? 'is-spent' : ''}"></i>`).join('');
    return `<span class="hours"><span class="hours-dots">${dots}</span>${game.actionsLeft} left</span>`;
  }

  function chemistryPill(id) {
    const char = characters[id];
    return `<span class="pill" style="border-color:${char.color}55;color:${char.color}">${icons.heart} ${game.heat[id]} / 15</span>`;
  }

  function topbar(inGame = false) {
    const brandInner = `<span class="brand-mark"><span>VH</span></span>
      <span class="brand-words"><span class="brand-word">Velvet Hours</span><span class="brand-sub">After dark, adults only</span></span>`;
    const brand = inGame
      ? `<button class="brand brand--button" data-action="to-title" aria-label="Return to title">${brandInner}</button>`
      : `<div class="brand">${brandInner}</div>`;
    const chip = inGame && game
      ? `<span class="night-chip"><span class="dot"></span>${nightData().label} · ${game.night} / 5</span>`
      : `<span class="pill pill--gold">A five-night story</span>`;
    return `<header class="topbar">
      ${brand}
      <div class="topbar-actions">
        ${chip}
        <button class="icon-btn" data-action="toggle-sound" aria-label="${sound.on ? 'Turn sound off' : 'Turn sound on'}" title="${sound.on ? 'Sound off' : 'Sound on'}">${sound.on ? icons.soundOn : icons.soundOff}</button>
        <button class="icon-btn" data-action="open-help" aria-label="How to play" title="How to play">${icons.help}</button>
      </div>
    </header>`;
  }

  function panelHead(kicker, title, meta = '') {
    return `<div class="panel-head">
      <div><p class="panel-kicker">${kicker}</p><h2 class="panel-title">${title}</h2></div>
      ${meta ? `<div class="panel-head-meta">${meta}</div>` : ''}
    </div>`;
  }

  function panelFoot(left, right = '') {
    return `<div class="panel-foot"><p>${left}</p>${right}</div>`;
  }

  function threadsMarkup() {
    return `<div class="threads">
      <div class="thread-head"><span>Threads</span><span>${totalHeat()} / 45 warmth</span></div>
      <div class="thread-list">
        ${charIds.map(id => {
          const char = characters[id];
          const value = game.heat[id];
          return `<div class="thread-row" style="--cast:${char.color}">
            <span class="thread-dot">${char.short.charAt(0)}</span>
            <div class="thread-main">
              <div class="thread-name"><span>${char.short}</span><b>${value}</b></div>
              <div class="meter"><i style="--fill:${Math.round(value / 15 * 100)}%"></i></div>
            </div>
            <span class="thread-name"><small>${char.style}</small></span>
          </div>`;
        }).join('')}
      </div>
      <div class="stat-row">
        <div class="stat-chip stat-chip--charm" title="Charm shapes how boldly you flirt."><span>Charm</span><b>${game.stats.charm}</b></div>
        <div class="stat-chip stat-chip--insight" title="Insight shapes how clearly you read people."><span>Insight</span><b>${game.stats.insight}</b></div>
        <div class="stat-chip stat-chip--nerve" title="Nerve shapes how honestly you act."><span>Nerve</span><b>${game.stats.nerve}</b></div>
      </div>
    </div>`;
  }

  function bottles() {
    return `<div class="bottle-row" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<span class="bottle" style="--h:${36 + (i * 17) % 34}px"></span>`).join('')}</div>`;
  }

  function loungeStage(caption, sub, pill, animated = true) {
    return `<div class="stage-bg"></div>
      <div class="stage-city">${VHArt.city}</div>
      <div class="stage-rain" style="${animated ? '' : 'display:none'}"></div>
      <div class="stage-arch"></div>
      <div class="stage-neon" aria-hidden="true"><span>The</span><span>Velvet</span><span>Hour</span></div>
      <div class="stage-bar"></div>
      ${bottles()}
      ${bokeh()}
      <div class="stage-topline"><span class="line"></span>Rooftop lounge · after dark</div>
      <div class="stage-caption"><div class="stage-caption-copy"><strong>${caption}</strong><span>${sub}</span></div>${pill ? `<span class="pill">${pill}</span>` : ''}</div>`;
  }

  function characterStage(id, caption, sub, pill) {
    const char = characters[id];
    return `<div class="stage-bg"></div>
      <div class="stage-city">${VHArt.city}</div>
      <div class="stage-rain"></div>
      <div class="stage-arch"></div>
      <div class="scene-accent"></div>
      <div class="stage-figure">${portraits[id]}</div>
      ${bokeh()}
      <div class="stage-topline"><span class="line"></span>${char.pronouns} · ${char.age}+</div>
      <div class="stage-caption"><div class="stage-caption-copy"><strong>${caption}</strong><span>${sub}</span></div>${pill || ''}</div>`;
  }

  function finaleStage() {
    return `<div class="stage-bg"></div>
      <div class="stage-city">${VHArt.city}</div>
      <div class="stage-rain" style="display:none"></div>
      <div class="stage-arch"></div>
      <div class="stage-neon" aria-hidden="true"><span>After</span><span>Hours</span><span>—</span></div>
      <div class="stage-bar"></div>
      ${bottles()}
      ${bokeh()}
      <div class="stage-topline"><span class="line"></span>5:12 a.m. · the roof</div>
      <div class="stage-caption"><div class="stage-caption-copy"><strong>After hours</strong><span>One last choice · before sunrise</span></div><span class="pill">Night five complete</span></div>`;
  }

  function shell(stage, head, body, foot, opts = {}) {
    app.innerHTML = `<div class="game-shell screen-enter">
      ${topbar(true)}
      <div class="game-grid">
        <section class="stage ${opts.stageClass || ''}" style="--accent:${opts.accent || '#e8b76f'};--stage-glow:${opts.glow || 'rgba(112, 27, 50, 0.38)'}">${stage}</section>
        <section class="panel">${head}${body}${foot}</section>
      </div>
    </div>`;
    document.title = `${nightData().label} · Velvet Hours`;
  }

  /* ---------------------------------------------------------------- */
  /* Title and age gate                                                */
  /* ---------------------------------------------------------------- */

  function renderTitle() {
    const found = getEndings().length;
    const canContinue = Boolean(save && save.phase !== 'ending');
    const cast = charIds.map(id => {
      const char = characters[id];
      return `<div class="cast-card" style="--cast:${char.color}">
        <div class="cast-art">${portraits[id]}</div>
        <div class="cast-name"><strong>${char.name}</strong><small>${char.pronouns} · ${char.age}</small></div>
      </div>`;
    }).join('');

    app.innerHTML = `<div class="title-screen screen-enter">
      ${topbar(false)}
      <section class="title-hero">
        <div class="title-bg" aria-hidden="true">${VHArt.city}</div>
        <div class="title-lockup">
          <p class="title-kicker">An adults-only romance · Five nights</p>
          <h1 class="title-lockup-title"><span class="title-word title-word--velvet">Velvet</span><span class="title-word title-word--hours">Hours</span></h1>
          <div class="title-ornament" aria-hidden="true"><span></span><i></i><span></span></div>
          <p class="tagline">Five nights. Three strangers. One last call.</p>
          <p class="tagline" style="font-size:14px;max-width:440px;margin-top:9px;color:var(--muted)">You have just taken the closing shift at a lounge that never quite closes. Pour well. Listen closely. Do not fall for the regulars.</p>
          <div class="title-meta">
            <span class="pill pill--gold">18+</span>
            <span class="pill">Mature themes</span>
            <span class="pill">Fade to black</span>
            <span class="pill">10–15 min</span>
          </div>
          <div class="title-actions">
            <button class="btn btn--primary" data-action="${canContinue ? 'continue-game' : 'start-game'}">${canContinue ? `Continue · ${NIGHTS[save.night - 1].label}` : 'Begin Night One'}</button>
            ${canContinue ? '<button class="btn btn--ghost" data-action="start-game">New story</button>' : ''}
            <button class="btn btn--ghost" data-action="open-help">How to play</button>
          </div>
          <div class="title-cast">${cast}</div>
          <p class="title-collection">Endings discovered <b>${found}</b> / ${TOTAL_ENDINGS}</p>
        </div>
      </section>
      <footer class="title-footer">
        <p>All characters are adults. Fictional story. Fade-to-black intimacy.</p>
        <p>Endings discovered ${found} / ${TOTAL_ENDINGS}</p>
        <p>Best enjoyed with the sound on.</p>
      </footer>
    </div>`;
    document.title = 'Velvet Hours — An Adults-Only Romance';
    renderGate();
  }

  function renderGate() {
    if (store.get(AGE_KEY) === '1') {
      gateRoot.innerHTML = '';
      document.body.classList.remove('is-gated');
      return;
    }
    document.body.classList.add('is-gated');
    gateRoot.innerHTML = `<div class="gate" id="age-gate">
      <div class="gate-card" role="dialog" aria-modal="true" aria-labelledby="gate-title">
        <div class="gate-stamp">18+</div>
        <p class="eyebrow" style="margin-bottom:9px">Before you come in</p>
        <h2 id="gate-title">Velvet Hours</h2>
        <p>An adults-only romance. It contains mature themes, suggestive dialogue, drinking, and intimacy that fades to black. All characters are adults. There is no explicit content.</p>
        <div class="gate-actions">
          <button class="btn btn--primary btn--wide" data-action="enter-game" aria-label="Start">I am 18 or older · Start</button>
          <button class="btn btn--ghost btn--wide" data-action="decline-site">Not tonight</button>
        </div>
        <p class="gate-note" id="gate-note"></p>
        <span class="gate-small">By entering, you confirm you are of legal age in your jurisdiction.<br>Please play responsibly.</span>
      </div>
    </div>`;
  }

  function dismissGate() {
    store.set(AGE_KEY, '1');
    window.setTimeout(() => {
      gateRoot.innerHTML = '';
      document.body.classList.remove('is-gated');
    }, 220);
    const gate = document.getElementById('age-gate');
    if (gate) gate.classList.add('is-closing');
    document.body.classList.remove('is-gated');
  }

  /* ---------------------------------------------------------------- */
  /* Help modal                                                        */
  /* ---------------------------------------------------------------- */

  function openHelp() {
    modalOpen = true;
    modalRoot.innerHTML = `<div class="modal-backdrop" data-action="close-help">
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="help-title">
        <div class="modal-head">
          <div><p class="eyebrow">The house rules</p><h2 id="help-title">How to play</h2></div>
          <button class="icon-btn" data-action="close-help" aria-label="Close">${icons.close}</button>
        </div>
        <p>Five nights. Three hours each. Spend them with Mara, Julian, or Noa — or take a quiet hour for yourself.</p>
        <ol>
          <li><b>Choose a thread.</b> Every conversation builds chemistry and raises one of your qualities: Charm, Insight, or Nerve.</li>
          <li><b>Read the room.</b> Each regular responds best to a particular quality. The green pill on their card tells you which.</li>
          <li><b>Follow the warmth.</b> Chemistry is tracked on each thread. At the end of night five, choose who to stay for.</li>
          <li><b>Find your ending.</b> Reach 10 chemistry and lean into your strongest quality for a velvet ending. Every path is a complete story.</li>
        </ol>
        <div class="modal-note"><b>Content note:</b> Adults-only. Mature themes, alcohol, suggestive dialogue, and fade-to-black intimacy. No explicit content. All characters are adults. Your progress saves automatically in this browser.</div>
        <div style="display:flex;justify-content:flex-end;margin-top:20px"><button class="btn btn--small" data-action="close-help">Back to the lounge</button></div>
      </div>
    </div>`;
    document.body.classList.add('is-gated');
  }

  function closeHelp() {
    modalOpen = false;
    modalRoot.innerHTML = '';
    if (!gateRoot.querySelector('.gate')) document.body.classList.remove('is-gated');
  }

  /* ---------------------------------------------------------------- */
  /* Views                                                             */
  /* ---------------------------------------------------------------- */

  function renderGame() {
    if (!game) { screen = 'title'; renderTitle(); return; }
    if (game.phase === 'night-intro') renderNightIntro();
    else if (game.phase === 'board') renderBoard();
    else if (game.phase === 'scene') renderScene();
    else if (game.phase === 'reaction') renderReaction();
    else if (game.phase === 'rest') renderRest();
    else if (game.phase === 'night-end') renderNightEnd();
    else if (game.phase === 'finale') renderFinale();
    else if (game.phase === 'final-scene') renderFinalScene();
    else if (game.phase === 'ending') renderEnding();
    else { game.phase = 'board'; renderBoard(); }
    document.body.dataset.screen = screen;
  }

  function renderNightIntro() {
    const night = nightData();
    const stage = loungeStage(night.title, `${night.label} · the lounge`, `${game.night} / 5`);
    const head = panelHead(`${night.label} of five`, night.title, `<span class="pill">Three hours</span>`);
    const body = `<div class="panel-body"><div class="game-copy stagger">
      <p class="lede">${night.copy}</p>
      <p>The Velvet Hour is a rooftop lounge with too many candles, not enough chairs, and a clientele that tips in secrets. Tonight, the closing shift is yours.</p>
      <p>You have three hours before last call. Spend them with the people who make the room worth staying in — or keep one for yourself.</p>
      <div class="dialogue">
        <blockquote>The door is open. The rest is up to you.</blockquote>
        <cite>The Velvet Hour · 6:00 p.m.</cite>
      </div>
      <div class="intro-cast">
        ${charIds.map(id => {
          const char = characters[id];
          return `<div class="intro-person" style="--cast:${char.color}">
            <span class="intro-thumb">${portraits[id]}</span>
            <span class="intro-person-copy"><strong>${char.short}</strong><small>${char.role}</small></span>
            <span class="pill pill--${char.style}">${char.style}</span>
          </div>`;
        }).join('')}
      </div>
    </div></div>`;
    const foot = panelFoot('Content note: adults only · fade to black', '<button class="btn btn--primary" data-action="open-lounge">Open the lounge</button>');
    shell(stage, head, body, foot, { glow: 'rgba(112, 27, 50, 0.38)' });
  }

  function renderBoard() {
    const night = nightData();
    const stage = loungeStage(night.title, `${night.label} · ${game.actionsLeft} ${game.actionsLeft === 1 ? 'hour' : 'hours'} until close`, `${game.night} / 5`);
    const head = panelHead(`${night.label} · ${night.title}`, 'Who gets your hour?', hoursMarkup());
    const intro = `<div class="board-intro">
      <p>Three hours. Four ways to spend them. One night you will not get back.</p>
      <span class="pill">${game.actionsLeft} left</span>
    </div>`;
    const cards = charIds.map(id => {
      const char = characters[id];
      const arc = arcFor(id);
      const spent = game.visits[id];
      return `<button class="action-card" style="--cast:${char.color}" data-action="talk" data-char="${id}" ${spent ? 'disabled aria-disabled="true"' : ''} aria-label="${spent ? `${char.name} is done for tonight` : `Spend an hour with ${char.name}: ${arc.title}`}">
        ${spent ? '<span class="spent">Spent</span>' : ''}
        <div class="action-top">
          <span class="action-thumb">${portraits[id]}</span>
          <span class="action-who"><strong>${char.name}</strong><small>${char.role}</small></span>
        </div>
        <h3>${arc.title}</h3>
        <p>${arc.blurb}</p>
        <div class="action-foot">
          <span class="action-heat">${icons.heart} ${game.heat[id]} / 15</span>
          <span class="pill pill--${char.style}">${char.style}</span>
        </div>
      </button>`;
    }).join('');
    const restSpent = game.visits.rest;
    const restCard = `<button class="action-card action-card--rest" data-action="rest" ${restSpent ? 'disabled aria-disabled="true"' : ''} aria-label="${restSpent ? 'A quiet hour is already spent' : 'Take a quiet hour'}">
      ${restSpent ? '<span class="spent">Spent</span>' : ''}
      <div class="action-top">
        <span class="action-thumb">+</span>
        <span class="action-who"><strong>A Quiet Hour</strong><small>No one waiting</small></span>
      </div>
      <h3>Clear your head</h3>
      <p>Polish a glass. Walk the block. Choose what to do with an hour that belongs to no one.</p>
      <div class="action-foot"><span class="action-heat" style="color:var(--gold)">+2 quality</span><span class="pill">Breathe</span></div>
    </button>`;

    const body = `<div class="panel-body">
      <div class="game-copy">${intro}</div>
      <div class="action-grid">${cards}${restCard}</div>
      ${threadsMarkup()}
    </div>`;
    const foot = panelFoot('Choose carefully. The room is watching.', '<button class="btn btn--ghost btn--small" data-action="open-help">How to play</button>');
    shell(stage, head, body, foot, { glow: 'rgba(112, 27, 50, 0.38)' });
  }

  function renderScene() {
    const id = game.activeChar;
    const char = characters[id];
    if (!char) { game.phase = 'board'; saveGame(); renderBoard(); return; }
    const arc = arcFor(id);
    const stage = characterStage(id, char.name, `${nightData().label} · ${arc.title}`, chemistryPill(id));
    const head = panelHead(`${nightData().label} · ${arc.title}`, char.name, `<span class="pill" style="border-color:${char.color}55;color:${char.color}">${char.style}</span>`);
    const choices = arc.choices.map((choice, index) => `<button class="choice-btn" data-action="choose" data-choice="${index}" aria-label="Choice ${index + 1}: ${choice.text}">
      <span class="choice-num">${index + 1}</span>
      <span class="choice-text">${choice.text}</span>
      <span class="pill pill--${choice.tag}">${choice.tag}</span>
    </button>`).join('');
    const body = `<div class="panel-body">
      <p class="scene-setup">${arc.setup}</p>
      <div class="dialogue"><blockquote>${arc.line}</blockquote><cite>${char.name} · ${char.pronouns}</cite></div>
      <div class="prompt">How do you answer?</div>
      <div class="choice-list">${choices}</div>
      <div class="back-row"><button class="back-link" data-action="back-board">← Leave the conversation</button><span class="pill">${game.actionsLeft} hours left</span></div>
    </div>`;
    const foot = panelFoot('Every choice builds chemistry.', '<span class="pill pill--gold">Choose 1 · 2 · 3</span>');
    shell(stage, head, body, foot, { accent: char.color, glow: char.glow });
  }

  function renderRest() {
    const stage = loungeStage('A quiet hour', 'The rooftop · no one waiting', 'Breathe');
    const head = panelHead(`${nightData().label} · The rooftop`, 'A quiet hour', `<span class="pill">${game.actionsLeft} left</span>`);
    const choices = REST_OPTIONS.map((option, index) => `<button class="choice-btn" data-action="rest-choice" data-choice="${index}" aria-label="${option.title}">
      <span class="choice-num">${index + 1}</span>
      <span class="choice-text"><b style="font-weight:500;color:var(--cream)">${option.title}.</b> ${option.text}</span>
      <span class="pill pill--${option.tag}">+2 ${option.tag}</span>
    </button>`).join('');
    const body = `<div class="panel-body"><div class="game-copy">
      <p class="lede">You have one hour with no one waiting for it.</p>
      <p>The lounge can survive without you for sixty minutes. The city can, too. The question is what you want to bring back to the floor.</p>
      <div class="prompt">What do you do with the hour?</div>
      <div class="choice-list">${choices}</div>
      <div class="back-row"><button class="back-link" data-action="back-board">← Back to the floor</button><span class="pill">${game.actionsLeft} hours left</span></div>
    </div></div>`;
    const foot = panelFoot('A quiet hour adds +2 to one quality.', '<span class="pill pill--gold">Choose 1 · 2 · 3</span>');
    shell(stage, head, body, foot, { glow: 'rgba(112, 27, 50, 0.38)' });
  }

  function renderReaction() {
    const last = game.lastChoice;
    if (!last) { game.phase = 'board'; saveGame(); renderBoard(); return; }
    const isRest = last.kind === 'rest';
    const id = isRest ? null : last.charId;
    const char = id ? characters[id] : null;
    const stage = isRest
      ? loungeStage('A quiet hour', 'The rooftop · a little clearer', 'Breathe')
      : characterStage(id, char.name, `Night ${game.night} · after your answer`, chemistryPill(id));
    const kicker = isRest ? 'The rooftop · quiet hour' : `${char.name} · after your answer`;
    const title = isRest ? 'A little clearer' : 'The thread tightens';
    const head = panelHead(kicker, title, isRest ? `<span class="pill">+2 ${last.tag}</span>` : chemistryPill(id));
    const body = `<div class="panel-body panel-body--reaction">
      <p class="reaction">${last.response}</p>
      <div class="gain-row">
        ${isRest ? `<span class="pill pill--${last.tag}">${statName(last.tag)} +${last.gain}</span>` : `<span class="pill" style="border-color:${char.color}55;color:${char.color}">${icons.heart} Chemistry +${last.heat}</span><span class="pill pill--${last.tag}">${statName(last.tag)} +1</span>`}
        <span class="pill">${game.actionsLeft} hours left</span>
      </div>
      ${game.actionsLeft === 0 ? '<div class="dialogue" style="margin-top:24px"><blockquote>The last hour has burned down. Time to close.</blockquote><cite>The Velvet Hour · last call</cite></div>' : ''}
      <div class="back-row" style="margin-top:24px"></div>
    </div>`;
    const nextLabel = game.actionsLeft === 0 ? 'Last call' : 'Return to the floor';
    const foot = panelFoot('The night is still young — or it was.', `<button class="btn btn--primary" data-action="reaction-next">${nextLabel} ${icons.arrow}</button>`);
    shell(stage, head, body, foot, isRest ? { glow: 'rgba(112, 27, 50, 0.38)' } : { accent: char.color, glow: char.glow });
  }

  function renderNightEnd() {
    const night = nightData();
    const stage = loungeStage('Closing time', `${night.label} · the lights come up`, 'Night complete');
    const head = panelHead(`${night.label} complete`, 'Last call.', `<span class="pill">${game.night} / 5</span>`);
    const played = game.history.filter(entry => entry.night === game.night);
    const recap = played.map(entry => {
      const name = entry.id === 'rest' ? 'A quiet hour' : characters[entry.id].short;
      return `<span class="pill">${name} · ${entry.title}</span>`;
    }).join('');
    const best = charIds.reduce((winner, id) => game.heat[id] > game.heat[winner] ? id : winner, 'mara');
    const body = `<div class="panel-body">
      <div class="game-copy">
        <p class="lede">${night.outro}</p>
        <p>${game.actionsLeft === 0 ? 'Three hours spent. The glasses are clean, the chairs are stacked, and the room is holding its breath.' : 'The night is over. The room keeps what it keeps.'}</p>
      </div>
      <div class="summary-grid">
        <div class="summary-cell"><b>${totalHeat()}</b><span>Total chemistry</span></div>
        <div class="summary-cell"><b>${characters[best].short}</b><span>Warmest thread</span></div>
        <div class="summary-cell"><b>${game.stats.charm + game.stats.insight + game.stats.nerve}</b><span>Qualities gained</span></div>
      </div>
      <div class="recap">${recap}</div>
      ${threadsMarkup()}
    </div>`;
    const isLast = game.night === 5;
    const foot = panelFoot(isLast ? 'The roof is still open.' : `Next: ${NIGHTS[game.night].label} · ${NIGHTS[game.night].title}`, `<button class="btn btn--primary" data-action="finish-night">${isLast ? 'After hours' : 'Clock out'} ${icons.arrow}</button>`);
    shell(stage, head, body, foot, { glow: 'rgba(112, 27, 50, 0.38)' });
  }

  function renderFinale() {
    const stage = finaleStage();
    const head = panelHead('The last hour', 'Who do you stay for?', '<span class="pill">One choice</span>');
    const options = charIds.map(id => {
      const char = characters[id];
      const value = game.heat[id];
      const status = value >= 10 ? 'Something real' : value >= 6 ? 'A spark' : 'A possibility';
      return `<button class="finale-btn" style="--cast:${char.color}" data-action="finale-target" data-char="${id}" aria-label="Stay for ${char.name}">
        <span class="finale-thumb">${portraits[id]}</span>
        <span class="finale-copy"><strong>${char.name}</strong><small>${status} · ${char.role}</small></span>
        <span class="finale-hearts"><b>${value} / 15</b><span>chemistry</span></span>
      </button>`;
    }).join('');
    const solo = `<button class="finale-btn" style="--cast:var(--gold)" data-action="finale-target" data-char="solo" aria-label="Keep the last hour for yourself">
      <span class="finale-thumb finale-thumb--solo">VH</span>
      <span class="finale-copy"><strong>Keep it for yourself</strong><small>A room of your own · no chemistry needed</small></span>
      <span class="finale-hearts"><b>—</b><span>solo</span></span>
    </button>`;
    const body = `<div class="panel-body"><div class="game-copy">
      <p class="lede">The last guests are gone. The city is doing that thing where it sounds like the ocean. You have one hour before sunrise.</p>
      <p>The lounge will keep whatever you leave here. The question is what you take with you.</p>
      <div class="prompt">Where does the last hour go?</div>
      <div class="finale-grid">${options}${solo}</div>
      <p class="small">Chemistry 10 or higher opens a romantic ending. Every choice still leads somewhere worth reading.</p>
    </div></div>`;
    const foot = panelFoot('All threads are valid. No wrong answers.', '<span class="pill pill--gold">Final choice</span>');
    shell(stage, head, body, foot, { glow: 'rgba(232, 183, 111, 0.24)' });
  }

  function renderFinalScene() {
    const id = game.activeChar;
    const isSolo = id === 'solo';
    const char = isSolo ? null : characters[id];
    if (!isSolo && !char) { game.phase = 'finale'; saveGame(); renderFinale(); return; }
    const data = isSolo ? SOLO : char.finale;
    const stage = isSolo
      ? `<div class="stage-bg"></div><div class="stage-city">${VHArt.city}</div><div class="stage-rain" style="display:none"></div><div class="stage-arch"></div><div class="scene-accent"></div><div class="stage-figure stage-figure--solo">${portraits.solo}</div>${bokeh()}<div class="stage-topline"><span class="line"></span>Solo · sunrise</div><div class="stage-caption"><div class="stage-caption-copy"><strong>Your own company</strong><span>The roof · 5:30 a.m.</span></div><span class="pill">Solo ending</span></div>`
      : characterStage(id, char.name, 'The last hour · before sunrise', chemistryPill(id));
    const kicker = isSolo ? 'The rooftop · sunrise' : `${char.name} · the last hour`;
    const head = panelHead(kicker, isSolo ? 'Stay a little longer' : 'Say it plainly.', isSolo ? '<span class="pill">No chemistry needed</span>' : chemistryPill(id));
    const choices = data.choices.map((choice, index) => `<button class="choice-btn" data-action="final-choice" data-choice="${index}">
      <span class="choice-num">${index + 1}</span>
      <span class="choice-text">${choice.text}</span>
      <span class="pill pill--${choice.tag}">${choice.tag}</span>
    </button>`).join('');
    const body = `<div class="panel-body">
      <p class="scene-setup">${data.setup}</p>
      <div class="dialogue"><blockquote>${data.line}</blockquote><cite>${isSolo ? 'You' : `${char.name} · ${char.pronouns}`}</cite></div>
      <div class="prompt">This is the last line of the night.</div>
      <div class="choice-list">${choices}</div>
    </div>`;
    const foot = panelFoot('The ending follows your answer.', '<span class="pill pill--gold">No going back</span>');
    shell(stage, head, body, foot, isSolo ? { glow: 'rgba(232, 183, 111, 0.24)' } : { accent: char.color, glow: char.glow });
  }

  function renderEnding() {
    if (!game || !game.ending) { screen = 'title'; renderTitle(); return; }
    const ending = game.ending;
    const isSolo = ending.charId === 'solo';
    const char = isSolo ? null : characters[ending.charId];
    const heat = isSolo ? null : game.heat[ending.charId];
    const found = getEndings().length;
    const accent = isSolo ? '#e8b76f' : char.color;
    const glow = isSolo ? 'rgba(232, 183, 111, 0.25)' : char.glow;
    const figure = isSolo
      ? `<div class="stage-figure stage-figure--solo">${portraits.solo}</div>`
      : `<div class="stage-figure">${portraits[ending.charId]}</div>`;
    const stage = `<div class="stage-bg"></div>
      <div class="stage-city">${VHArt.city}</div>
      <div class="stage-rain" style="display:none"></div>
      <div class="stage-arch"></div>
      <div class="scene-accent"></div>
      ${figure}
      ${bokeh()}
      <div class="stage-topline"><span class="line"></span>${ending.badge} · after hours</div>
      <div class="stage-caption"><div class="stage-caption-copy"><strong>${isSolo ? 'A room of your own' : char.name}</strong><span>${ending.badge} · Velvet Hours</span></div><span class="pill pill--gold">Complete</span></div>`;
    const panel = `<section class="ending-panel">
      <div class="ending-body">
        <p class="eyebrow">${ending.badge}${isSolo ? '' : ` · ${char.name}`}</p>
        <h1 class="ending-title">${ending.title}</h1>
        <p class="ending-deck">${ending.deck}</p>
        <div class="ending-prose">${ending.prose.map(paragraph => `<p>${paragraph}</p>`).join('')}</div>
        <div class="summary-grid">
          <div class="summary-cell"><b>${isSolo ? '—' : `${heat}/15`}</b><span>Final chemistry</span></div>
          <div class="summary-cell"><b>5</b><span>Nights survived</span></div>
          <div class="summary-cell"><b>${found}/${TOTAL_ENDINGS}</b><span>Endings found</span></div>
        </div>
        <p class="ending-note">Adults-only fiction. Mature themes and fade-to-black intimacy. All characters are adults. Your ending has been added to this browser's collection.</p>
      </div>
      <div class="ending-foot">
        <div class="ending-actions">
          <button class="btn btn--primary" data-action="play-again">Play again</button>
          <button class="btn btn--ghost" data-action="to-title">Return to title</button>
        </div>
        <span class="pill pill--gold">${ending.badge}</span>
      </div>
    </section>`;
    app.innerHTML = `<div class="ending-shell screen-enter">
      ${topbar(true)}
      <div class="ending-grid">
        <section class="ending-stage" style="--accent:${accent};--ending-glow:${glow}">
          ${stage}
          <span class="ending-badge">${ending.badge}</span>
        </section>
        ${panel}
      </div>
    </div>`;
    document.title = `Ending: ${ending.title.replace(/<[^>]+>/g, '')} · Velvet Hours`;
  }

  /* ---------------------------------------------------------------- */
  /* State transitions                                                 */
  /* ---------------------------------------------------------------- */

  function beginNewGame() {
    game = freshGame();
    screen = 'game';
    save = null;
    store.remove(SAVE_KEY);
    saveGame();
    closeHelp();
    render();
    showToast('Night one. The key is yours.');
    note(261.63, 0.4, 0.02);
  }

  function startGame() {
    if (save) {
      openNewStory();
      return;
    }
    beginNewGame();
  }

  function openNewStory() {
    modalOpen = true;
    modalRoot.innerHTML = `<div class="modal-backdrop" data-action="close-help">
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="new-title">
        <div class="modal-head">
          <div><p class="eyebrow">A clean slate</p><h2 id="new-title">Start a new story?</h2></div>
          <button class="icon-btn" data-action="close-help" aria-label="Close">${icons.close}</button>
        </div>
        <p>Your saved night — ${save ? NIGHTS[save.night - 1].label : 'in progress'} — will be replaced. The endings you have already discovered will stay in your collection.</p>
        <div style="display:flex;flex-wrap:wrap;gap:9px;justify-content:flex-end;margin-top:22px">
          <button class="btn btn--ghost btn--small" data-action="close-help">Keep my night</button>
          <button class="btn btn--primary btn--small" data-action="confirm-new-game">Start over</button>
        </div>
      </div>
    </div>`;
    document.body.classList.add('is-gated');
  }

  function continueGame() {
    save = loadSave();
    if (!save) { showToast('That saved night has gone cold. Starting fresh.'); startGame(); return; }
    game = save;
    screen = 'game';
    closeHelp();
    render();
    note(220, 0.3, 0.02);
  }

  function toTitle() {
    if (game && game.phase !== 'ending') saveGame();
    save = loadSave();
    game = null;
    screen = 'title';
    closeHelp();
    render();
  }

  function replay() {
    screen = 'game';
    game = freshGame();
    saveGame();
    render();
    showToast('A new night begins.');
    note(261.63, 0.4, 0.02);
  }

  function openLounge() {
    if (!game) return;
    game.phase = 'board';
    game.actionsLeft = 3;
    game.visits = { mara: false, julian: false, noa: false, rest: false };
    game.activeChar = null;
    saveGame();
    render();
  }

  function talkTo(id) {
    if (!game || game.actionsLeft <= 0 || game.visits[id] || !characters[id]) return;
    game.activeChar = id;
    game.phase = 'scene';
    saveGame();
    render();
    note(329.63, 0.18, 0.018);
  }

  function choose(id, index) {
    if (!game || game.phase !== 'scene') return;
    const char = characters[id];
    if (!char) return;
    const arc = arcFor(id);
    const choice = arc.choices[index];
    if (!choice) return;
    game.heat[id] = clamp(game.heat[id] + choice.heat, 0, 15);
    game.stats[choice.tag] = clamp(game.stats[choice.tag] + 1, 0, 30);
    game.actionsLeft = clamp(game.actionsLeft - 1, 0, 3);
    game.visits[id] = true;
    game.lastChoice = {
      kind: 'scene',
      charId: id,
      choiceIndex: index,
      tag: choice.tag,
      heat: choice.heat,
      response: choice.response,
      gain: 1
    };
    game.history.push({ night: game.night, id, title: arc.title });
    game.phase = 'reaction';
    saveGame();
    render();
    note(392, 0.23, 0.02);
  }

  function openRest() {
    if (!game || game.actionsLeft <= 0 || game.visits.rest) return;
    game.phase = 'rest';
    saveGame();
    render();
  }

  function restChoice(index) {
    if (!game || game.phase !== 'rest') return;
    const option = REST_OPTIONS[index];
    if (!option) return;
    game.stats[option.tag] = clamp(game.stats[option.tag] + option.gain, 0, 30);
    game.actionsLeft = clamp(game.actionsLeft - 1, 0, 3);
    game.visits.rest = true;
    game.lastChoice = {
      kind: 'rest',
      choiceIndex: index,
      tag: option.tag,
      response: option.response,
      gain: option.gain
    };
    game.history.push({ night: game.night, id: 'rest', title: 'A Quiet Hour' });
    game.phase = 'reaction';
    saveGame();
    render();
    note(293.66, 0.3, 0.018);
  }

  function backToBoard() {
    if (!game) return;
    game.phase = 'board';
    game.activeChar = null;
    saveGame();
    render();
  }

  function reactionNext() {
    if (!game) return;
    game.activeChar = null;
    game.lastChoice = null;
    game.phase = game.actionsLeft <= 0 ? 'night-end' : 'board';
    saveGame();
    render();
  }

  function finishNight() {
    if (!game) return;
    if (game.night >= 5) {
      game.phase = 'finale';
      saveGame();
      render();
      return;
    }
    game.night += 1;
    game.phase = 'night-intro';
    game.actionsLeft = 3;
    game.visits = { mara: false, julian: false, noa: false, rest: false };
    game.activeChar = null;
    game.lastChoice = null;
    saveGame();
    render();
    note(246.94, 0.45, 0.02);
  }

  function finaleTarget(id) {
    if (!game) return;
    if (id !== 'solo' && !characters[id]) return;
    game.activeChar = id;
    game.phase = 'final-scene';
    saveGame();
    render();
    note(329.63, 0.3, 0.02);
  }

  function finalChoice(index) {
    if (!game || game.phase !== 'final-scene') return;
    const id = game.activeChar;
    if (!id) return;
    if (id === 'solo') {
      const choice = SOLO.choices[index];
      if (!choice) return;
      game.ending = {
        charId: 'solo',
        tier: 'solo',
        id: 'solo',
        badge: 'Solo ending',
        title: SOLO.ending.title,
        deck: SOLO.ending.deck,
        prose: SOLO.ending.prose,
        choice
      };
    } else {
      const char = characters[id];
      const choice = char.finale.choices[index];
      if (!choice) return;
      const heat = game.heat[id];
      let tier = 'friend';
      if (heat >= 10) tier = game.stats[choice.tag] >= 4 ? 'velvet' : 'amber';
      else if (heat >= 6) tier = 'spark';
      const data = char.finale.endings[tier];
      game.ending = {
        charId: id,
        tier,
        id: `${id}-${tier}`,
        badge: tier === 'velvet' ? 'Velvet ending' : tier === 'amber' ? 'Amber ending' : tier === 'spark' ? 'Unfinished ending' : 'Friendship ending',
        title: data.title,
        deck: data.deck,
        prose: data.prose,
        choice
      };
    }
    game.phase = 'ending';
    recordEnding(game.ending.id);
    store.remove(SAVE_KEY);
    save = null;
    render();
    note(523.25, 0.55, 0.024);
  }

  /* ---------------------------------------------------------------- */
  /* Events                                                            */
  /* ---------------------------------------------------------------- */

  document.addEventListener('click', event => {
    const el = event.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;

    if (action === 'close-help') {
      if (el.classList.contains('modal-backdrop') && event.target !== el) return;
      closeHelp();
      return;
    }
    if (action === 'open-help') { openHelp(); return; }
    if (action === 'toggle-sound') { toggleSound(); return; }
    if (action === 'enter-game') {
      const enteringSave = loadSave();
      dismissGate();
      note(261.63, 0.45, 0.02);
      if (enteringSave) continueGame();
      else beginNewGame();
      return;
    }
    if (action === 'decline-site') {
      const noteEl = document.getElementById('gate-note');
      if (noteEl) noteEl.textContent = 'The door stays closed. Come back when you are 18.';
      return;
    }
    if (action === 'start-game') { startGame(); return; }
    if (action === 'confirm-new-game') { beginNewGame(); return; }
    if (action === 'continue-game') { continueGame(); return; }
    if (action === 'play-again') { closeHelp(); replay(); return; }
    if (action === 'to-title') { toTitle(); return; }

    if (!game) return;
    if (action === 'open-lounge') { openLounge(); return; }
    if (action === 'talk') { talkTo(el.dataset.char); return; }
    if (action === 'rest') { openRest(); return; }
    if (action === 'rest-choice') { restChoice(Number(el.dataset.choice)); return; }
    if (action === 'choose') { choose(game.activeChar, Number(el.dataset.choice)); return; }
    if (action === 'back-board') { backToBoard(); return; }
    if (action === 'reaction-next') { reactionNext(); return; }
    if (action === 'finish-night') { finishNight(); return; }
    if (action === 'finale-target') { finaleTarget(el.dataset.char); return; }
    if (action === 'final-choice') { finalChoice(Number(el.dataset.choice)); return; }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (modalOpen) closeHelp();
      return;
    }
    if (modalOpen || !game || screen !== 'game') return;
    if (!['1', '2', '3'].includes(event.key)) return;
    const index = Number(event.key) - 1;
    let selector = '.modal [data-action="choose"]';
    if (game.phase === 'scene') selector = '.panel [data-action="choose"]';
    else if (game.phase === 'rest') selector = '.panel [data-action="rest-choice"]';
    else if (game.phase === 'final-scene') selector = '.panel [data-action="final-choice"]';
    else return;
    const buttons = document.querySelectorAll(selector);
    if (buttons[index]) {
      event.preventDefault();
      buttons[index].click();
    }
  });

  window.addEventListener('beforeunload', () => {
    if (game && game.phase !== 'ending') saveGame();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && game && game.phase !== 'ending') saveGame();
  });

  /* ---------------------------------------------------------------- */
  /* Boot                                                              */
  /* ---------------------------------------------------------------- */

  function render() {
    if (screen === 'title' || !game) {
      screen = 'title';
      renderTitle();
      return;
    }
    document.body.dataset.screen = 'game';
    renderGame();
  }

  render();
})();
