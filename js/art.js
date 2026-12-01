/* Velvet Hours — procedural art. All portraits are original inline SVG. */
(() => {
  'use strict';

  const city = (() => {
    let windows = '';
    let seed = 37;
    const rand = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    for (let i = 0; i < 76; i++) {
      const x = 30 + Math.floor(rand() * 1130);
      const y = 470 + Math.floor(rand() * 240);
      const lit = rand();
      if (lit > 0.58) {
        windows += `<rect x="${x}" y="${y}" width="${1 + Math.floor(rand() * 2)}" height="${3 + Math.floor(rand() * 3)}" rx=".5" fill="${lit > 0.9 ? '#f3d4a1' : '#e2a55d'}" opacity="${(0.18 + rand() * 0.5).toFixed(2)}"/>`;
      }
    }
    return `
      <svg viewBox="0 0 1200 760" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <defs>
          <linearGradient id="city-sky" x1="0" y1="0" x2="0" y2="1">
            <stop stop-color="#2b1021" stop-opacity=".5"/>
            <stop offset=".55" stop-color="#140911" stop-opacity=".82"/>
            <stop offset="1" stop-color="#090408"/>
          </linearGradient>
          <radialGradient id="city-moon" cx="50%" cy="50%" r="50%">
            <stop stop-color="#f6d9aa" stop-opacity=".95"/>
            <stop offset=".2" stop-color="#edb875" stop-opacity=".42"/>
            <stop offset="1" stop-color="#edb875" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="city-front" x1="0" y1="0" x2="0" y2="1">
            <stop stop-color="#170a12"/>
            <stop offset="1" stop-color="#050204"/>
          </linearGradient>
        </defs>
        <rect width="1200" height="760" fill="url(#city-sky)"/>
        <circle cx="842" cy="164" r="152" fill="url(#city-moon)"/>
        <circle cx="842" cy="164" r="44" fill="#f3d7ad" opacity=".88"/>
        <path d="M0 760V570h46v-44h34v36h29V492h56v80h38V448h29v-58h21v58h37v112h42V508h52v63h33V430h24v-54h17v54h45v166h31V522h58v50h38V410h21v-58h18v58h38v142h35V462h55v100h45V380h24v-49h20v49h42v154h31V506h49v60h39V448h24v-59h19v59h39v120h30V514h53v45h35V466h32v-38h22v38h36v132h51V540h44v-37h25v37h44v78h49V486h39v-46h18v46h38v126h43V468h30v-30h22v30h37v176h38V520h47v-58h22v58h37v88h46v152Z" fill="#0c060b" opacity=".88"/>
        <g>${windows}</g>
        <path d="M0 760V660h1200v100Z" fill="url(#city-front)"/>
        <g fill="none" stroke="#e2a55d" stroke-opacity=".1">
          <path d="M0 606h1200"/>
          <path d="M0 626h1200"/>
          <path d="M0 646h1200"/>
        </g>
        <g fill="#f3d4a1" opacity=".7">
          <circle cx="180" cy="182" r="1.4"/><circle cx="284" cy="232" r="1"/><circle cx="406" cy="148" r="1.2"/>
          <circle cx="520" cy="196" r=".9"/><circle cx="684" cy="122" r="1.1"/><circle cx="746" cy="250" r=".8"/>
          <circle cx="982" cy="174" r="1.3"/><circle cx="1082" cy="236" r="1"/><circle cx="1138" cy="140" r=".9"/>
        </g>
      </svg>`;
  })();

  const stem = `
    <g fill="none" stroke="#c18bd6" stroke-opacity=".3" stroke-width="1.2">
      <path d="M84 712c18-78 32-132 58-190"/>
      <path d="M96 668c-28-20-38-44-42-70"/>
      <path d="M118 610c24-10 42-28 52-46"/>
      <path d="M72 720c-10-42-8-82 6-118"/>
    </g>
    <g fill="#c18bd6" opacity=".28">
      <circle cx="52" cy="592" r="8"/><circle cx="59" cy="585" r="8"/><circle cx="48" cy="583" r="8"/>
      <circle cx="169" cy="562" r="7"/><circle cx="175" cy="555" r="7"/><circle cx="164" cy="554" r="7"/>
      <circle cx="72" cy="594" r="3" fill="#e8b76f" opacity=".8"/>
    </g>`;

  const mara = `
    <svg viewBox="0 0 560 720" role="img" aria-label="A stylized portrait of Mara Voss">
      <defs>
        <radialGradient id="m-glow" cx="50%" cy="46%" r="50%">
          <stop stop-color="#e2a55d" stop-opacity=".33"/>
          <stop offset=".52" stop-color="#9c3448" stop-opacity=".12"/>
          <stop offset="1" stop-color="#0b0609" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="m-body" x1=".1" y1="0" x2=".9" y2="1">
          <stop stop-color="#2c111c"/><stop offset=".5" stop-color="#170b12"/><stop offset="1" stop-color="#090408"/>
        </linearGradient>
        <linearGradient id="m-rim" x1="0" y1="0" x2="0" y2="1">
          <stop stop-color="#f7d29c" stop-opacity=".95"/>
          <stop offset=".46" stop-color="#d48185" stop-opacity=".38"/>
          <stop offset="1" stop-color="#d48185" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="m-dress" x1=".2" y1="0" x2=".8" y2="1">
          <stop stop-color="#4c1a2b"/><stop offset=".6" stop-color="#260f1a"/><stop offset="1" stop-color="#130910"/>
        </linearGradient>
      </defs>
      <circle cx="302" cy="292" r="236" fill="url(#m-glow)"/>
      <circle cx="302" cy="302" r="190" fill="none" stroke="#e2a55d" stroke-opacity=".17"/>
      <circle cx="302" cy="302" r="213" fill="none" stroke="#e2a55d" stroke-opacity=".08" stroke-dasharray="2 9"/>
      <path d="M96 720c13-149 88-216 206-216s192 69 205 216Z" fill="url(#m-dress)" stroke="#e2a55d" stroke-opacity=".1"/>
      <path d="M252 455h100v91h-100z" fill="#140910"/>
      <ellipse cx="302" cy="355" rx="82" ry="103" fill="url(#m-body)"/>
      <path d="M214 359c-8-90 28-132 88-132 66 0 100 50 88 140-5 43-15 78-26 92 3-59-9-137-62-146-56-9-74 82-67 146-12-27-18-61-21-100Z" fill="#1c0d15"/>
      <path d="M367 302c19 38 15 91-7 133" fill="none" stroke="url(#m-rim)" stroke-width="2.6" opacity=".8"/>
      <path d="M229 309c-4 30 1 60 12 81" fill="none" stroke="#f7d29c" stroke-width="1.4" opacity=".24"/>
      <path d="M269 356q12-6 24 0M315 356q12-6 24 0" fill="none" stroke="#f3d4a1" stroke-width="1.5" stroke-linecap="round" opacity=".42"/>
      <path d="M290 401q12 7 24 0q-12 11-24 0Z" fill="#9c4d61" opacity=".72"/>
      <path d="M391 386v27" stroke="#e8b76f" stroke-width="1.2" opacity=".85"/>
      <circle cx="391" cy="427" r="7.5" fill="none" stroke="#e8b76f" stroke-width="1.3" opacity=".9"/>
      <path d="M243 508 302 624l61-118 40 23-62 191H264l-62-191Z" fill="#0c0609" opacity=".92"/>
      <path d="M243 508 302 624l-5 12-66-112ZM363 508 302 624l5 12 66-112Z" fill="#e2a55d" opacity=".12"/>
      <path d="M249 518 302 620l-6 13-59-103ZM357 518 302 620l6 13 59-103Z" fill="none" stroke="#e2a55d" stroke-opacity=".25"/>
      <path d="M151 720c4-57 22-104 54-138" fill="none" stroke="url(#m-rim)" stroke-width="2" opacity=".34"/>
      <g transform="translate(121 520) scale(.7)" opacity=".8">
        <circle cx="24" cy="24" r="14" fill="none" stroke="#e8b76f" stroke-width="1.2"/>
        <circle cx="24" cy="24" r="5" fill="#e8b76f" opacity=".55"/>
        <path d="M24 10c4-10 16-14 23-8-3 9-13 15-23 8ZM38 24c10-3 20 3 21 13-9 3-18-2-21-13ZM24 38c-4 10-16 14-23 8 3-9 13-15 23-8ZM10 24c-10 4-20-3-21-12 9-3 18 2 21 12Z" fill="#e2a55d" opacity=".24"/>
      </g>
      <g fill="#e8b76f" opacity=".3">
        <circle cx="126" cy="126" r="2"/><circle cx="469" cy="169" r="1.4"/><circle cx="488" cy="109" r="1"/>
        <path d="M90 270h54M416 270h54" stroke="#e8b76f" stroke-width=".7" opacity=".6"/>
      </g>
    </svg>`;

  const julian = `
    <svg viewBox="0 0 560 720" role="img" aria-label="A stylized portrait of Julian Vale">
      <defs>
        <radialGradient id="j-glow" cx="50%" cy="46%" r="50%">
          <stop stop-color="#79b9b2" stop-opacity=".3"/>
          <stop offset=".54" stop-color="#2d5e68" stop-opacity=".11"/>
          <stop offset="1" stop-color="#0b0609" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="j-body" x1=".1" y1="0" x2=".9" y2="1">
          <stop stop-color="#1f2e31"/><stop offset=".52" stop-color="#10171a"/><stop offset="1" stop-color="#080608"/>
        </linearGradient>
        <linearGradient id="j-rim" x1="0" y1="0" x2="0" y2="1">
          <stop stop-color="#c9ece2" stop-opacity=".92"/>
          <stop offset=".5" stop-color="#79b9b2" stop-opacity=".3"/>
          <stop offset="1" stop-color="#79b9b2" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="j-shirt" x1="0" y1="0" x2="0" y2="1">
          <stop stop-color="#dfd3c5"/><stop offset="1" stop-color="#7a6c65"/>
        </linearGradient>
      </defs>
      <circle cx="286" cy="286" r="238" fill="url(#j-glow)"/>
      <circle cx="286" cy="302" r="190" fill="none" stroke="#79b9b2" stroke-opacity=".16"/>
      <circle cx="286" cy="302" r="213" fill="none" stroke="#79b9b2" stroke-opacity=".07" stroke-dasharray="2 9"/>
      <path d="M75 720c17-157 96-226 211-226 118 0 194 71 211 226Z" fill="#101719" stroke="#79b9b2" stroke-opacity=".1"/>
      <path d="M240 449h92v95h-92z" fill="#101416"/>
      <ellipse cx="286" cy="348" rx="82" ry="104" fill="url(#j-body)"/>
      <path d="M205 348c-11-80 20-126 82-129 63-3 99 43 88 124-4 32-11 57-18 70-1-52-11-113-70-120-65-8-77 65-70 126-6-19-10-43-12-71Z" fill="#171412"/>
      <path d="M204 325c-15-42-2-77 36-94 7 19 26 29 50 29 26 0 47-10 57-29 39 18 48 54 29 96-12-30-38-48-83-48-46 0-75 17-89 46Z" fill="#1e1916"/>
      <path d="M202 309c-8 26-7 50 2 70M354 290c10 23 11 49 2 73" fill="none" stroke="#c9ece2" stroke-width="1.4" opacity=".28"/>
      <path d="M254 345q12-7 25 0M302 345q12-7 25 0" fill="none" stroke="#c9ece2" stroke-width="1.5" stroke-linecap="round" opacity=".48"/>
      <path d="M278 393q10 6 20 0q-10 10-20 0Z" fill="#9b645f" opacity=".64"/>
      <path d="M350 302c16 35 12 78-7 114" fill="none" stroke="url(#j-rim)" stroke-width="2.6" opacity=".76"/>
      <path d="M239 505 286 623l49-118 59 26-90 189h-41l-89-189Z" fill="#080608" opacity=".9"/>
      <path d="M239 505 286 616l47-111 26 12-65 151-70-151Z" fill="url(#j-shirt)" opacity=".9"/>
      <path d="M239 505 286 623l-56 98-43-188Z" fill="#111b1d"/>
      <path d="M345 505 286 623l58 98 46-189Z" fill="#111b1d"/>
      <path d="M239 505 286 623l-3 8-52-118Z" fill="#79b9b2" opacity=".22"/>
      <path d="M345 505 286 623l3 8 53-118Z" fill="#79b9b2" opacity=".22"/>
      <path d="M286 623v82" stroke="#79b9b2" stroke-opacity=".24"/>
      <circle cx="286" cy="652" r="3" fill="#79b9b2" opacity=".8"/>
      <circle cx="286" cy="675" r="2" fill="#79b9b2" opacity=".5"/>
      <g transform="translate(354 510) rotate(-18)" opacity=".5">
        <rect width="150" height="7" fill="#d8cec1"/>
        <rect y="14" width="150" height="7" fill="#d8cec1"/>
        <rect y="28" width="150" height="7" fill="#d8cec1"/>
        <rect x="10" y="0" width="8" height="7" fill="#101719"/>
        <rect x="32" y="14" width="8" height="7" fill="#101719"/>
        <rect x="54" y="0" width="8" height="7" fill="#101719"/>
        <rect x="76" y="14" width="8" height="7" fill="#101719"/>
        <rect x="98" y="0" width="8" height="7" fill="#101719"/>
      </g>
      <g fill="none" stroke="#79b9b2" stroke-opacity=".3">
        <path d="M86 196c28-22 52-26 82-11M394 258c24 7 40 23 47 46"/>
      </g>
      <g fill="#c9ece2" opacity=".55">
        <circle cx="86" cy="196" r="2.5"/><circle cx="168" cy="185" r="1.7"/><circle cx="441" cy="304" r="2"/>
      </g>
    </svg>`;

  const noa = `
    <svg viewBox="0 0 560 720" role="img" aria-label="A stylized portrait of Noa Quinn">
      <defs>
        <radialGradient id="n-glow" cx="50%" cy="46%" r="50%">
          <stop stop-color="#c18bd6" stop-opacity=".31"/>
          <stop offset=".54" stop-color="#5b2b72" stop-opacity=".12"/>
          <stop offset="1" stop-color="#0b0609" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="n-body" x1=".1" y1="0" x2=".9" y2="1">
          <stop stop-color="#2a1831"/><stop offset=".52" stop-color="#160c1b"/><stop offset="1" stop-color="#09050b"/>
        </linearGradient>
        <linearGradient id="n-rim" x1="0" y1="0" x2="0" y2="1">
          <stop stop-color="#eed2f6" stop-opacity=".94"/>
          <stop offset=".5" stop-color="#c18bd6" stop-opacity=".34"/>
          <stop offset="1" stop-color="#c18bd6" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="n-denim" x1=".1" y1="0" x2=".9" y2="1">
          <stop stop-color="#303e56"/><stop offset=".6" stop-color="#1b2233"/><stop offset="1" stop-color="#0c0b13"/>
        </linearGradient>
      </defs>
      <circle cx="278" cy="286" r="240" fill="url(#n-glow)"/>
      <circle cx="278" cy="302" r="190" fill="none" stroke="#c18bd6" stroke-opacity=".17"/>
      <circle cx="278" cy="302" r="213" fill="none" stroke="#c18bd6" stroke-opacity=".07" stroke-dasharray="2 9"/>
      ${stem}
      <path d="M69 720c14-155 94-224 210-224 119 0 196 71 211 224Z" fill="url(#n-denim)" stroke="#c18bd6" stroke-opacity=".1"/>
      <path d="M233 447h92v94h-92z" fill="#120a15"/>
      <ellipse cx="278" cy="347" rx="79" ry="101" fill="url(#n-body)"/>
      <g fill="#1c1022">
        <circle cx="278" cy="240" r="52"/><circle cx="230" cy="259" r="43"/><circle cx="326" cy="259" r="43"/>
        <circle cx="204" cy="302" r="37"/><circle cx="352" cy="302" r="37"/><circle cx="212" cy="347" r="30"/>
        <circle cx="344" cy="347" r="30"/><circle cx="228" cy="381" r="25"/><circle cx="328" cy="381" r="25"/>
        <circle cx="254" cy="223" r="35"/><circle cx="302" cy="223" r="35"/><circle cx="182" cy="332" r="24"/>
        <circle cx="374" cy="332" r="24"/>
      </g>
      <path d="M202 290c-6 35 1 69 14 91M354 290c6 35-1 69-14 91" fill="none" stroke="#eed2f6" stroke-width="1.3" opacity=".24"/>
      <path d="M248 344q11-7 23 0M289 344q11-7 23 0" fill="none" stroke="#eed2f6" stroke-width="1.6" stroke-linecap="round" opacity=".52"/>
      <path d="M264 392q14 8 28 0q-14 11-28 0Z" fill="#a7658a" opacity=".74"/>
      <path d="M342 296c13 34 9 73-9 107" fill="none" stroke="url(#n-rim)" stroke-width="2.5" opacity=".8"/>
      <circle cx="366" cy="390" r="11" fill="none" stroke="#e8b76f" stroke-width="1.5" opacity=".9"/>
      <circle cx="191" cy="390" r="10" fill="none" stroke="#e8b76f" stroke-width="1.3" opacity=".7"/>
      <path d="M235 503 278 618l43-115 53 25-86 192h-22l-86-192Z" fill="#0b0910" opacity=".8"/>
      <path d="M235 503 278 618l-24 56-31-150ZM321 503 278 618l24 56 32-150Z" fill="#303e56" opacity=".58"/>
      <path d="M235 503 278 618l-43 79-32-169ZM321 503 278 618l43 79 34-169Z" fill="none" stroke="#c18bd6" stroke-opacity=".18"/>
      <g transform="translate(335 544) rotate(14)" opacity=".92">
        <path d="M0 24q14-29 28 0q14-29 28 0" fill="none" stroke="#c18bd6" stroke-width="1.2"/>
        <path d="M14 24v31M42 24v31" stroke="#c18bd6" stroke-width="1" opacity=".6"/>
        <g fill="#c18bd6" opacity=".7">
          <circle cx="14" cy="20" r="6"/><circle cx="42" cy="20" r="6"/>
        </g>
        <circle cx="28" cy="24" r="3.5" fill="#e8b76f"/>
      </g>
      <g fill="#c18bd6" opacity=".28">
        <circle cx="102" cy="164" r="7"/><circle cx="110" cy="158" r="7"/><circle cx="97" cy="155" r="7"/>
        <circle cx="453" cy="207" r="6"/><circle cx="459" cy="201" r="6"/><circle cx="448" cy="199" r="6"/>
      </g>
      <g fill="none" stroke="#c18bd6" stroke-opacity=".25">
        <path d="M92 168c-14 24-20 52-17 80M455 204c17 22 25 49 23 77"/>
      </g>
    </svg>`;

  const solo = `
    <svg viewBox="0 0 560 720" role="img" aria-label="A lone figure looking out over the city at dawn">
      <defs>
        <radialGradient id="s-glow" cx="50%" cy="45%" r="55%">
          <stop stop-color="#e8b76f" stop-opacity=".28"/>
          <stop offset=".55" stop-color="#9c3448" stop-opacity=".1"/>
          <stop offset="1" stop-color="#0b0609" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="s-coat" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#2b1720"/><stop offset=".6" stop-color="#150b11"/><stop offset="1" stop-color="#080407"/>
        </linearGradient>
        <linearGradient id="s-rim" x1="0" y1="0" x2="0" y2="1">
          <stop stop-color="#f7d29c" stop-opacity=".8"/><stop offset="1" stop-color="#e8b76f" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <circle cx="280" cy="320" r="244" fill="url(#s-glow)"/>
      <circle cx="280" cy="298" r="175" fill="none" stroke="#e8b76f" stroke-opacity=".12"/>
      <path d="M0 640h560" stroke="#e8b76f" stroke-opacity=".18"/>
      <path d="M0 670h560" stroke="#e8b76f" stroke-opacity=".08"/>
      <path d="M70 720c14-132 86-195 210-195s197 64 210 195Z" fill="url(#s-coat)"/>
      <path d="M248 455h64v88h-64z" fill="#12090e"/>
      <ellipse cx="280" cy="372" rx="72" ry="92" fill="#160b11"/>
      <path d="M212 366c-4-73 23-108 68-108 48 0 75 37 69 111-2 27-8 49-13 61 0-45-7-94-56-99-50-5-62 54-57 99-5-16-9-38-11-64Z" fill="#1b0e14"/>
      <path d="M337 319c11 29 8 64-5 94" fill="none" stroke="url(#s-rim)" stroke-width="2.4" opacity=".68"/>
      <path d="M250 500 280 593l30-93 42 19-57 201h-30l-57-201Z" fill="#0b0609" opacity=".78"/>
      <path d="M250 500 280 593l-22 61-29-135ZM310 500 280 593l22 61 29-135Z" fill="#e8b76f" opacity=".05"/>
      <path d="M280 148v69" stroke="#e8b76f" stroke-opacity=".28"/>
      <path d="M280 148l10 18-10 13-10-13Z" fill="none" stroke="#e8b76f" stroke-opacity=".5"/>
      <g fill="#f3d4a1">
        <circle cx="120" cy="194" r="1.5" opacity=".8"/><circle cx="198" cy="132" r="1" opacity=".7"/>
        <circle cx="382" cy="175" r="1.2" opacity=".8"/><circle cx="446" cy="238" r="1" opacity=".6"/>
        <circle cx="340" cy="112" r="1.3" opacity=".8"/><circle cx="72" cy="270" r="1" opacity=".5"/>
      </g>
      <g transform="translate(364 520) rotate(-12)" opacity=".6">
        <path d="M0 0h44l-8 30H8Z" fill="none" stroke="#e8b76f" stroke-width="1.2"/>
        <path d="M8 30v30" stroke="#e8b76f" stroke-width="1.2" opacity=".6"/>
      </g>
    </svg>`;

  const icons = {
    help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M9.7 9.3a2.4 2.4 0 1 1 3.5 2.2c-.8.4-1.2.8-1.2 1.8"/><circle cx="12" cy="16.8" r=".7" fill="currentColor" stroke="none"/></svg>',
    soundOn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M4 9.5h3.2L12 5.6v12.8l-4.8-3.9H4Z"/><path d="M15.4 9a4.2 4.2 0 0 1 0 6M17.8 6.6a7.5 7.5 0 0 1 0 10.8"/></svg>',
    soundOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M4 9.5h3.2L12 5.6v12.8l-4.8-3.9H4Z"/><path d="m16 9.5 4 5m0-5-4 5"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M5 12h13m-5-5 5 5-5 5"/></svg>',
    back: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M19 12H6m5-5-5 5 5 5"/></svg>',
    heart: '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M12 20s-7-4.3-7-9.1A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.9C19 15.7 12 20 12 20Z"/></svg>',
    hanger: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M12 6a2 2 0 1 1 2 2c-1.2 0-2 .7-2 2v1"/><path d="m4 17 8-6 8 6Z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.4 2"/></svg>'
  };

  window.VHArt = { city, mara, julian, noa, solo, icons };
})();
