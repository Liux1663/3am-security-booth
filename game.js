/* 3:00 AM Security Booth — Standalone English Edition (itch.io / CrazyGames SDK v3 Ready) */
const RESIDENTS = [
  {
    id: "lin", name: "Lin Wanxing", apt: "402", role: "Night-shift Nurse",
    humanImg: "assets/img/res_lin_human.webp", anomalyImg: "assets/img/res_lin_anomaly.webp",
    validNote: "Hospital badge #0402. Expires 2027.09. Always carries stethoscope. Home alone.",
    humanLines: [
      "Long ER shift... my hands are freezing. Can you buzz me in?",
      "Still pouring outside. Here's my 402 card—please hurry, I'm soaked."
    ],
    anomalyLines: [
      "The corridor lights went out on floor 4... let me inside the booth first.",
      "You always check my badge so slowly. Why don't you open the window wider?"
    ],
    phoneHuman: "Line rings... nobody answers (402 is empty while she's at work).",
    phoneAnomaly: "Click—Lin's sleepy voice answers from INSIDE Apt 402: 'Wait... who's at the gate? I'm already in bed!'"
  },
  {
    id: "zhou", name: "Old Man Zhou", apt: "708", role: "Retired Watchmaker",
    humanImg: "assets/img/res_zhou_human.webp", anomalyImg: "assets/img/res_zhou_anomaly.webp",
    validNote: "Resident card #0708. Expires 2028.01. Wears thick glasses. Lives alone.",
    humanLines: [
      "Forgot my blood pressure refill downstairs. Open up, young man.",
      "My watch stopped at 3:04 again... mind buzzing 708 in?"
    ],
    anomalyLines: [
      "The elevator stopped at floor 4B. There is no 4B... open the door.",
      "Look at my eyes. Don't look at the monitor. Open the gate."
    ],
    phoneHuman: "No answer in 708—only a grandfather clock ticking.",
    phoneAnomaly: "Old Man Zhou picks up from 708: 'I locked my door at 10 PM! Do NOT let whatever that is inside!'"
  },
  {
    id: "lu", name: "Lu Ming", apt: "501", role: "Freelance Architect",
    humanImg: "assets/img/res_lu_human.webp", anomalyImg: "assets/img/res_lu_anomaly.webp",
    validNote: "Keycard #0501. Expires 2027.12. Often returns late with blueprint tube.",
    humanLines: [
      "Client revision till 2:45 AM... left my fob upstairs. Buzz 501?",
      "Rain ruined my prints. Quick scan and let me crash, man."
    ],
    anomalyLines: [
      "Your reflection in the glass blinked a second late. Open the door.",
      "I brought the 2019 blueprints for the basement seal. Let me in."
    ],
    phoneHuman: "Voicemail: 'Hey, it's Lu in 501, out at a late print shop.'",
    phoneAnomaly: "Lu whispers on the intercom from 501: 'Bro, I'm literally staring out my window—there's something wearing my coat downstairs!'"
  },
  {
    id: "chen", name: "Mrs. Chen", apt: "903", role: "Piano Teacher",
    humanImg: "assets/img/res_chen_human.webp", anomalyImg: "assets/img/res_chen_anomaly.webp",
    validNote: "Keycard #0903. Expires 2028.05. Stamp must read 'QINGSHAN PROPERTY'.",
    humanLines: [
      "My daughter's train was delayed at South Station. Could you unlock?",
      "Rain's relentless tonight. Here is my 903 card."
    ],
    anomalyLines: [
      "Someone is playing piano inside 903... let me go up and stop them.",
      "Why are you holding the thermal scanner? I'm warm enough."
    ],
    phoneHuman: "Rings endlessly in 903. Nobody home.",
    phoneAnomaly: "Mrs. Chen answers calmly from 903: 'Security? I've been home since 8 PM. Call the police!'"
  },
  {
    id: "rider", name: "Courier Xiao Chen", apt: "DELIVERY", role: "Midnight Food Courier",
    humanImg: "assets/img/res_rider_human.webp", anomalyImg: "assets/img/res_rider_anomaly.webp",
    validNote: "Delivery slips MUST show valid 03:00-05:59 timestamp & real Apt (402/501/604/702/708/903).",
    humanLines: [
      "Late-night congee order for Apt 501! Receipt is right here.",
      "Order #8841 for Apt 402—customer asked to leave at lobby shelf."
    ],
    anomalyLines: [
      "Order for Apt 404. Time says 03:89 AM. Open up or I get fined.",
      "Warm soup for the guard who died in 2019. Sign here."
    ],
    phoneHuman: "Customer confirms they ordered congee 20 minutes ago.",
    phoneAnomaly: "Tenant replies: 'I never ordered anything tonight! Don't buzz him in!'"
  },
  {
    id: "boss", name: "Director Shen", apt: "101", role: "Building Manager",
    humanImg: "assets/img/res_boss_human.webp", anomalyImg: "assets/img/res_boss_anomaly.webp",
    validNote: "Inspection slip date MUST be 2026 (NOT 2019.07.14!).",
    humanLines: [
      "Spot check on the rain pump. Buzz me in so I can sign the log.",
      "Good, you're still awake. Let me through to the breaker room."
    ],
    anomalyLines: [
      "Sign this 2019.07.14 shift audit. You never left that night, remember?",
      "Shut off the CCTV right now. That's a management order."
    ],
    phoneHuman: "Office 101 line is dark—he's standing right outside.",
    phoneAnomaly: "Director Shen's angry voice on 101: 'I'm out of town until Monday! Slam the steel shutter NOW!'"
  },
  {
    id: "su", name: "Grandma Su", apt: "604", role: "Elderly Resident (with black cat Cinder)",
    humanImg: "assets/img/res_su_human.webp", anomalyImg: "assets/img/res_su_anomaly.webp",
    validNote: "Resident #0604. ALWAYS carries her black cat Cinder. PROTECT HER ON NIGHTS 1-3!",
    humanLines: [
      "Cinder slipped out in the rain... poor thing is shivering. Let us inside, dear.",
      "Thank you, child. Here's my 604 card—Cinder likes your warm booth."
    ],
    anomalyLines: [
      "Cinder is shivering so hard... look at the hallway camera, isn't she cute?",
      "I left my smile in the hallway. Open the glass and help me find it."
    ],
    phoneHuman: "604 rings softly—nobody inside.",
    phoneAnomaly: "Grandma Su answers trembling from 604: 'Cinder is right here on my lap! Who is holding a cat outside?!'"
  },
  {
    id: "cheng", name: "Cheng Mo", apt: "702", role: "Night Archivist",
    humanImg: "assets/img/res_cheng_human.webp", anomalyImg: "assets/img/res_cheng_anomaly.webp",
    validNote: "Keycard #0702. Expires 2027.11. Quiet, rarely smiles.",
    humanLines: [
      "Archive shift finished early. Here's 702. Keep an eye on CH-01 tonight.",
      "Rain's getting worse. Buzz me in—and don't answer unlisted calls."
    ],
    anomalyLines: [
      "You already opened the door on Night 1. Check your own pulse.",
      "There are eight tenants on the roster. Why are there nine faces in the glass?"
    ],
    phoneHuman: "702 line rings out cleanly.",
    phoneAnomaly: "Static bursts from 702, then Cheng's voice: 'I never left my apartment! Lock the booth!'"
  }
];

const TAPES = [
  "TAPE #01 (2019.07.10): 'CH-01 showed only Grandma Su's black cat staring into the lens, yet someone kept knocking on the glass.'",
  "TAPE #02 (2019.07.12): 'The infrared gun saved me twice—13.4°C, zero pulse. Whatever wears their faces stays ice-cold.'",
  "TAPE #03 (2019.07.13): 'They're learning. Tonight one smiled and read 36.4°C on the scanner. Only the expired 2019 stamp gave it away.'",
  "TAPE #04 (2019.07.14): 'I slammed the shutter on a real tenant in panic. Heard crying in the dark... then the red phone rang by itself.'",
  "TAPE #05 (2019.07.14 05:58): 'Dawn finally came. I walked to the lobby mirror to wipe my face—and accidentally pressed the IR trigger. 13.4°C.'"
];

const SAVE_KEY = "booth_3am_en_v1";
let save = loadSave();
let state = {
  night: 1, sanity: 100, visitorIdx: 0, totalNightVisitors: 3,
  current: null, timer: null, timeLeft: 100, paused: false,
  muted: false, thermalOn: false, mistCleared: true,
  cctvCh: 1, suProtected: false, wrongDenials: 0,
  anomaliesCaught: 0, gameRunning: false
};

// Audio Pool
const audioFiles = {
  rain: "assets/audio/amb_3am_rain.mp3",
  knock: "assets/audio/sfx_knock_glass.mp3",
  steps: "assets/audio/sfx_footsteps_approach.mp3",
  thunder: "assets/audio/sfx_thunder_crack.mp3",
  hiss: "assets/audio/sfx_cat_hiss.mp3",
  slam: "assets/audio/sfx_shutter_slam.mp3",
  scratch: "assets/audio/sfx_shutter_scratch.mp3",
  heartbeat: "assets/audio/sfx_heartbeat.mp3",
  ring: "assets/audio/sfx_phone_ring.mp3",
  buzz: "assets/audio/sfx_door_buzz.mp3",
  wipe: "assets/audio/sfx_glass_wipe.mp3",
  ptt: "assets/audio/sfx_intercom_ptt.mp3",
  slap: "assets/audio/sfx_palm_slap.mp3"
};
const sfx = {};
Object.entries(audioFiles).forEach(([k, src]) => {
  const a = new Audio(src);
  if (k === "rain") { a.loop = true; a.volume = 0.34; }
  else if (k === "heartbeat") { a.loop = true; a.volume = 0.0; }
  else { a.volume = 0.72; }
  sfx[k] = a;
});

function playSfx(k) {
  if (state.muted || !sfx[k]) return;
  try {
    if (k !== "rain" && k !== "heartbeat") sfx[k].currentTime = 0;
    sfx[k].play().catch(() => {});
  } catch (_) {}
}
function stopSfx(k) {
  if (!sfx[k]) return;
  try { sfx[k].pause(); if (k !== "rain") sfx[k].currentTime = 0; } catch (_) {}
}
function vacuumSilence(ms = 850) {
  if (state.muted || !sfx.rain) return;
  const prev = sfx.rain.volume;
  sfx.rain.volume = 0;
  setTimeout(() => { if (!state.muted) sfx.rain.volume = prev; }, ms);
}

// CrazyGames SDK v3 Safe Helpers
function cgStart() { try { window.CrazyGames?.SDK?.game?.gameplayStart(); } catch (_) {} }
function cgStop() { try { window.CrazyGames?.SDK?.game?.gameplayStop(); } catch (_) {} }
function cgHappy() { try { window.CrazyGames?.SDK?.game?.happytime(); } catch (_) {} }
function cgRewardAd(onReward, onFail) {
  const sdk = window.CrazyGames?.SDK;
  if (sdk?.ad?.requestAd) {
    sdk.ad.requestAd("rewarded", {
      adStarted: () => { if (sfx.rain) sfx.rain.volume = 0; },
      adFinished: () => { if (!state.muted && sfx.rain) sfx.rain.volume = 0.34; onReward(); },
      adError: () => { if (!state.muted && sfx.rain) sfx.rain.volume = 0.34; onFail(); }
    });
  } else {
    // Standalone / itch.io graceful fallback
    onReward();
  }
}

function loadSave() {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || "{}");
    return {
      maxNight: raw.maxNight || 1,
      tapes: Array.isArray(raw.tapes) ? raw.tapes : [],
      endings: Array.isArray(raw.endings) ? raw.endings : [],
      caught: raw.caught || 0
    };
  } catch (_) {
    return { maxNight: 1, tapes: [], endings: [], caught: 0 };
  }
}
function persistSave() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (_) {}
  document.getElementById("codexCount").textContent = `${save.endings.length}/4`;
}

// DOM Refs
const el = id => document.getElementById(id);
function setLog(txt, cls = "") {
  const box = el("intercomLog");
  box.className = cls;
  box.textContent = txt;
}
function flash(cls = "lightning") {
  const fl = el("flashLayer");
  fl.className = cls;
  setTimeout(() => { fl.className = ""; }, 180);
}

function buildEncounter() {
  const night = state.night;
  // Guarantee Grandma Su appears safely on Night 1 or 2 so player can earn Black Cat Cinder
  let res;
  if (night === 1 && state.visitorIdx === 1) {
    res = RESIDENTS.find(r => r.id === "su");
  } else if (night === 3 && state.visitorIdx === 2) {
    res = RESIDENTS.find(r => r.id === "su");
  } else {
    res = RESIDENTS[Math.floor(Math.random() * RESIDENTS.length)];
  }
  const anomalyChance = Math.min(0.72, 0.38 + night * 0.06);
  let isAnomaly = Math.random() < anomalyChance;
  if (night === 1 && state.visitorIdx === 0) isAnomaly = false; // Friendly warm-up
  if (night === 1 && state.visitorIdx === 1 && res.id === "su") isAnomaly = false; // Human Grandma Su
  if (night === 3 && state.visitorIdx === 2 && res.id === "su") isAnomaly = true; // Iconic CCTV cat-only Grandma Su anomaly!

  const thermostable = isAnomaly && night >= 5 && Math.random() < 0.55;
  const temp = isAnomaly
    ? (thermostable ? (36.2 + Math.random() * 0.4).toFixed(1) : (13.1 + Math.random() * 1.4).toFixed(1))
    : (36.4 + Math.random() * 0.5).toFixed(1);

  // Build tangible document with subtle flaws if anomaly
  const flawType = isAnomaly ? ["expired", "stamp", "time"][Math.floor(Math.random() * 3)] : "none";
  let docHtml = "";
  let flawDesc = "No obvious forgery detected on paper.";
  if (res.id === "rider") {
    const timeStr = isAnomaly ? "03:89 AM" : `03:${10 + Math.floor(Math.random() * 45)} AM`;
    const aptStr = isAnomaly ? "APT 404 (NON-EXISTENT)" : "APT 501";
    docHtml = `<h3>MIDNIGHT DELIVERY SLIP</h3><div>Courier: ${res.name}</div><div>Target: <b>${aptStr}</b></div><div>Order Time: <b>${timeStr}</b></div><div class="stamp">${isAnomaly ? "UNVERIFIED" : "PAID ONLINE"}</div>`;
    if (isAnomaly) flawDesc = "Impossible timestamp (03:89 AM) & non-existent Apt 404!";
  } else if (res.id === "boss") {
    const dt = isAnomaly ? "2019.07.14" : "2026.12.20";
    docHtml = `<h3>MANAGEMENT INSPECTION LOG</h3><div>Officer: ${res.name} (101)</div><div>Date: <b>${dt}</b></div><div>Directive: Breaker &amp; CCTV Check</div><div class="stamp">QINGSHAN PROPERTY</div>`;
    if (isAnomaly) flawDesc = "Dated 2019.07.14 — the exact night of the old incident!";
  } else {
    const exp = (isAnomaly && flawType === "expired") ? "2019.04" : "2028.05";
    const stamp = (isAnomaly && flawType === "stamp") ? "QINGCHU PROPERTY" : "QINGSHAN PROPERTY";
    docHtml = `<h3>RESIDENT ACCESS KEYCARD</h3><div>Name: <b>${res.name}</b></div><div>Unit: <b>APT ${res.apt}</b></div><div>Valid Thru: <b>${exp}</b></div><div class="stamp">${stamp}</div>`;
    if (isAnomaly && flawType === "expired") flawDesc = "Card expired in 2019.04!";
    else if (isAnomaly && flawType === "stamp") flawDesc = "Misspelled seal: 'QINGCHU' instead of 'QINGSHAN'!";
    else if (isAnomaly) flawDesc = "Card looks clean—rely on Thermal, CCTV, Phone, or Cinder!";
  }

  // CCTV visual selection
  let cctvImg = "assets/img/cctv_corridor_empty.webp";
  let cctvText = "Hallway looks normal (visitor standing directly under booth overhang).";
  if (isAnomaly && res.id === "su") {
    cctvImg = "assets/img/cctv_corridor_cat.webp";
    cctvText = "IMPOSSIBLE: Corridor is EMPTY—only a solitary black cat sits staring straight into the lens!";
  } else if (isAnomaly && Math.random() < 0.65) {
    cctvImg = "assets/img/cctv_corridor_shadow.webp";
    cctvText = "ANOMALY: Tall motionless silhouette standing far down the corridor while someone knocks right in front of you!";
  }

  return {
    res, isAnomaly, thermostable, temp, docHtml, flawDesc, cctvImg, cctvText,
    line: (isAnomaly ? res.anomalyLines : res.humanLines)[Math.floor(Math.random() * 2)],
    misty: night >= 2 && Math.random() < 0.45,
    redCallTriggered: false,
    flagged: false
  };
}

function startNight(n) {
  state.night = n;
  state.visitorIdx = 0;
  state.totalNightVisitors = Math.min(6, 2 + n);
  state.gameRunning = true;
  state.paused = false;
  el("titleOverlay").classList.add("hidden");
  el("modalResult").classList.add("hidden");
  el("shutterCurtain").classList.add("hidden");
  if (n >= 4 && state.suProtected) {
    el("catProp").classList.remove("hidden");
    el("catProp").src = "assets/img/prop_cat_calm.webp";
    el("catProp").classList.remove("hiss");
  } else {
    el("catProp").classList.add("hidden");
  }
  updateHud();
  playSfx("rain");
  cgStart();
  nextVisitor();
}

function updateHud() {
  const mins = String(state.visitorIdx * 11 + 4).padStart(2, "0");
  el("hudClock").textContent = `03:${mins} AM`;
  el("hudNight").textContent = state.night <= 7 ? `NIGHT ${state.night} / 7` : `ENDLESS NIGHT ${state.night}`;
  el("hudProgress").textContent = `${state.visitorIdx} / ${state.totalNightVisitors}`;
  el("hudSanity").textContent = `SANITY ${state.sanity}%`;
}

function nextVisitor() {
  clearInterval(state.timer);
  if (state.visitorIdx >= state.totalNightVisitors) {
    finishNight();
    return;
  }
  updateHud();
  const enc = buildEncounter();
  state.current = enc;
  state.thermalOn = false;
  el("thermalRing").classList.add("hidden");
  el("btnThermal").classList.remove("active");
  el("incomingCall").classList.add("hidden");
  el("shutterCurtain").classList.add("hidden");

  // Approach phase
  el("visitorLayer").classList.add("hidden");
  el("speechBox").classList.add("hidden");
  el("timerWrap").classList.add("hidden");
  setLog("Footsteps echoing down the wet corridor...");
  playSfx("steps");

  setTimeout(() => {
    if (!state.gameRunning) return;
    playSfx("knock");
    const vImg = el("visitorLayer");
    vImg.src = enc.isAnomaly ? enc.res.anomalyImg : enc.res.humanImg;
    vImg.className = enc.isAnomaly ? "creepy" : "";
    el("speechName").textContent = enc.res.name;
    el("speechApt").textContent = enc.res.apt === "DELIVERY" ? "DELIVERY" : `APT ${enc.res.apt}`;
    el("speechText").textContent = enc.line;
    el("speechBox").classList.remove("hidden");

    // Condensation mist on glass
    if (enc.misty) {
      state.mistCleared = false;
      el("mistOverlay").classList.remove("hidden");
      setLog("Heavy condensation fogging the booth glass—tap the glass to wipe it clear.", "warn");
    } else {
      state.mistCleared = true;
      el("mistOverlay").classList.add("hidden");
      setLog("Visitor waiting at window. Inspect with IR Scan, CCTV, ID, or Intercom.");
    }

    // Black cat warning (Night 4+)
    if (state.night >= 4 && state.suProtected) {
      if (enc.isAnomaly) {
        el("catProp").src = "assets/img/prop_cat_alert.webp";
        el("catProp").classList.add("hiss");
        playSfx("hiss");
        setLog("Cinder's fur just bristled and she hissed at the glass!", "warn");
      } else {
        el("catProp").src = "assets/img/prop_cat_calm.webp";
        el("catProp").classList.remove("hiss");
      }
    }

    // Reverse incoming red phone call event (Nights 2+)
    if (state.night >= 2 && enc.isAnomaly && Math.random() < 0.35) {
      setTimeout(() => {
        if (!state.gameRunning || state.current !== enc || state.paused) return;
        enc.redCallTriggered = true;
        el("callSource").textContent = `Line ${enc.res.apt} — Urgent Warning`;
        el("incomingCall").classList.remove("hidden");
        playSfx("ring");
      }, 3200);
    }

    // Start countdown timer (tighter on Night 5+)
    const maxSec = state.night >= 5 ? 24 : 36;
    state.timeLeft = maxSec;
    el("timerWrap").classList.remove("hidden");
    el("timerBar").style.width = "100%";
    state.timer = setInterval(() => {
      if (state.paused || !state.gameRunning) return;
      state.timeLeft -= 0.25;
      const pct = Math.max(0, (state.timeLeft / maxSec) * 100);
      el("timerBar").style.width = pct + "%";
      if (pct < 45) vImg.classList.add("zoom-in");
      if (state.timeLeft <= 0) {
        clearInterval(state.timer);
        playSfx("slap");
        flash("danger");
        applyMistake("You hesitated too long! Something slammed the glass and shattered your nerves (-25 Sanity).");
      }
    }, 250);
  }, 1100);
}

function resolveDecision(allowed) {
  if (!state.current || !state.gameRunning) return;
  clearInterval(state.timer);
  stopSfx("ring");
  el("incomingCall").classList.add("hidden");
  const enc = state.current;
  state.current = null;

  if (allowed) {
    playSfx("buzz");
    if (!enc.isAnomaly) {
      if (enc.res.id === "su") state.suProtected = true;
      setLog(`✓ Safely admitted ${enc.res.name}. Door latched behind them.`, "ok");
      state.visitorIdx++;
      setTimeout(nextVisitor, 1100);
    } else {
      playSfx("thunder");
      flash("danger");
      applyMistake(`FATAL BREACH: You buzzed in an anomaly wearing ${enc.res.name}'s face! (-40 Sanity)`);
    }
  } else {
    el("shutterCurtain").classList.remove("hidden");
    playSfx("slam");
    if (enc.isAnomaly) {
      state.anomaliesCaught++;
      save.caught++;
      persistSave();
      setTimeout(() => playSfx("scratch"), 450);
      setLog(`✓ ANOMALY BLOCKED! Frantic fingernails scratch the steel shutter before fading...`, "ok");
      state.visitorIdx++;
      setTimeout(nextVisitor, 1600);
    } else {
      state.wrongDenials++;
      applyMistake(`WRONGFUL LOCKDOWN: ${enc.res.name} was human! You hear desperate sobbing outside in the dark (-20 Sanity).`);
    }
  }
}

function applyMistake(reason) {
  state.sanity = Math.max(0, state.sanity - (reason.includes("-40") ? 40 : reason.includes("-25") ? 25 : 20));
  updateHud();
  setLog(reason, "warn");
  if (state.sanity <= 0) {
    triggerEnding("ninth_face");
  } else {
    state.visitorIdx++;
    setTimeout(nextVisitor, 1750);
  }
}

function finishNight() {
  clearInterval(state.timer);
  cgStop();
  cgHappy();
  if (state.night >= save.maxNight) save.maxNight = state.night + 1;

  // Unlock 1 archival 2019 case tape per night (Nights 1-5)
  let newTape = null;
  if (state.night <= 5 && !save.tapes.includes(state.night - 1)) {
    save.tapes.push(state.night - 1);
    newTape = TAPES[state.night - 1];
  }
  persistSave();

  if (state.night === 7) {
    if (save.tapes.length >= 5 && state.wrongDenials === 0) triggerEnding("true_dawn");
    else if (state.suProtected) triggerEnding("cat_guardian");
    else triggerEnding("mirror_134");
    return;
  }

  el("resultImg").classList.add("hidden");
  el("resultBadge").textContent = `06:00 AM · NIGHT ${state.night} SURVIVED`;
  el("resultTitle").textContent = `SHIFT ${state.night} COMPLETE`;
  el("resultBody").textContent =
    `Sanity Remaining: ${state.sanity}%\nAnomalies Repelled Tonight: ${state.anomaliesCaught}\n` +
    (state.night === 3 && state.suProtected ? "\n🐾 Grandma Su left her black cat Cinder on your windowsill for Night 4!" : "") +
    (state.night === 4 ? "\n⚠ WARNING: From Night 5 onward, high-tier mimics can fake 36.4°C body temperature. Trust CCTV, IDs, Intercom & Cinder!" : "");
  if (newTape) {
    el("tapeBox").textContent = `📼 RECOVERED ARCHIVE ${newTape}`;
    el("tapeBox").classList.remove("hidden");
  } else {
    el("tapeBox").classList.add("hidden");
  }
  el("btnRewardRevive").classList.add("hidden");
  el("btnNextAction").textContent = `▶ START NIGHT ${state.night + 1}`;
  el("btnNextAction").onclick = () => startNight(state.night + 1);
  el("modalResult").classList.remove("hidden");
}

function triggerEnding(code) {
  clearInterval(state.timer);
  state.gameRunning = false;
  cgStop();
  if (!save.endings.includes(code)) {
    save.endings.push(code);
    persistSave();
  }
  const map = {
    mirror_134: {
      badge: "ENDING #01 / 04 · CHILLING TWIST",
      title: "13.4°C REFLECTION",
      img: "assets/img/ending_mirror_134.webp",
      body: "You survived all seven nights. At 06:00 AM you stepped into the bright lobby, looked into the tall mirror, and accidentally squeezed the IR scanner.\n\nThe screen blinked ice-blue: 13.4°C · NO PULSE.\n\nWait... who actually walked out of the booth?",
      canRevive: false
    },
    true_dawn: {
      badge: "ENDING #02 / 04 · TRUE ENDING",
      title: "TRUE DAWN (36.7°C)",
      img: "assets/img/ending_mirror_134.webp",
      body: "With all 5 tapes from 2019 pieced together and zero innocent tenants harmed, you broke the apartment's loop.\n\nThe morning sun cuts through the hallway fog. Your IR scanner reads a warm 36.7°C. You hand over the keys and walk free.",
      canRevive: false
    },
    cat_guardian: {
      badge: "ENDING #03 / 04 · SECRET ENDING",
      title: "WATCHMAN & CINDER",
      img: "assets/img/cctv_corridor_cat.webp",
      body: "Because you protected Grandma Su, Cinder never left your windowsill. Whenever a shadow crept down CH-01, her yellow eyes locked onto the glass before it could speak.\n\nYou survived—and chose to stay as Qingshan's permanent night guardian.",
      canRevive: false
    },
    ninth_face: {
      badge: "ENDING #04 / 04 · BREACHED",
      title: "THE NINTH FACE",
      img: "assets/img/ending_ninth_face.webp",
      body: "Your sanity collapsed. The booth lights died one by one.\n\nBy morning, the tenant roster still listed eight apartments—yet nine smiling portraits stared back from the logbook.",
      canRevive: true
    }
  };
  const info = map[code];
  el("resultImg").src = info.img;
  el("resultImg").classList.remove("hidden");
  el("resultBadge").textContent = info.badge;
  el("resultTitle").textContent = info.title;
  el("resultBody").textContent = info.body;
  el("tapeBox").classList.add("hidden");
  if (info.canRevive) {
    el("btnRewardRevive").classList.remove("hidden");
    el("btnRewardRevive").onclick = () => {
      cgRewardAd(() => {
        state.sanity = 100;
        startNight(state.night);
      }, () => {
        state.sanity = 100;
        startNight(state.night);
      });
    };
  } else {
    el("btnRewardRevive").classList.add("hidden");
  }
  el("btnNextAction").textContent = code === "ninth_face" ? "↺ RETRY FROM NIGHT 1" : "▶ ENTER NIGHT 8+ ENDLESS MODE";
  el("btnNextAction").onclick = () => {
    state.sanity = 100;
    if (code === "ninth_face") startNight(1);
    else startNight(8);
  };
  el("modalResult").classList.remove("hidden");
}

// Tool Bindings
el("mistOverlay").addEventListener("click", () => {
  state.mistCleared = true;
  el("mistOverlay").classList.add("hidden");
  playSfx("wipe");
  setLog("Wiped the glass clean—now you can see their face clearly.");
});

el("btnThermal").addEventListener("click", () => {
  if (!state.current) return;
  state.thermalOn = !state.thermalOn;
  el("btnThermal").classList.toggle("active", state.thermalOn);
  const ring = el("thermalRing");
  if (state.thermalOn) {
    const t = parseFloat(state.current.temp);
    ring.classList.remove("hidden");
    ring.classList.toggle("cold", t < 35.0);
    el("thermalReadout").textContent = t < 35.0 ? `${t}°C · NO PULSE` : `${t}°C · NORMAL`;
    setLog(t < 35.0 ? `IR ALERT: ${t}°C! Definitely NOT human!` : `IR reads ${t}°C (normal range—stay sharp on Night 5+!).`, t < 35.0 ? "warn" : "");
  } else {
    ring.classList.add("hidden");
  }
});

function renderCctv(ch) {
  state.cctvCh = ch;
  el("tabCh1").classList.toggle("active", ch === 1);
  el("tabCh2").classList.toggle("active", ch === 2);
  if (ch === 1 && state.current) {
    el("cctvImg").src = state.current.cctvImg;
    el("cctvStamp").textContent = `CH-01 HALLWAY · ${el("hudClock").textContent}`;
    el("cctvNote").textContent = state.current.cctvText;
    if (state.current.isAnomaly && state.current.cctvImg.includes("cat")) vacuumSilence(900);
  } else {
    el("cctvImg").src = "assets/img/cctv_elevator_empty.webp";
    el("cctvStamp").textContent = `CH-02 ELEVATOR · ${el("hudClock").textContent}`;
    el("cctvNote").textContent = "Elevator cab stationary at Lobby Floor. Fluorescent tube flickering.";
  }
}

el("btnCctv").addEventListener("click", () => {
  if (!state.current) return;
  state.paused = true;
  renderCctv(1);
  el("modalCctv").classList.remove("hidden");
});
el("tabCh1").addEventListener("click", () => renderCctv(1));
el("tabCh2").addEventListener("click", () => renderCctv(2));

el("btnDoc").addEventListener("click", () => {
  if (!state.current) return;
  state.paused = true;
  el("docContent").innerHTML = state.current.docHtml;
  el("modalDoc").classList.remove("hidden");
});
el("btnFlagFlaw").addEventListener("click", () => {
  if (!state.current) return;
  setLog(`INSPECTION NOTE: ${state.current.flawDesc}`, state.current.isAnomaly ? "warn" : "ok");
  el("modalDoc").classList.add("hidden");
  state.paused = false;
});

el("btnPhone").addEventListener("click", () => {
  if (!state.current) return;
  playSfx("ptt");
  const enc = state.current;
  const line = enc.isAnomaly ? enc.res.phoneAnomaly : enc.res.phoneHuman;
  setLog(`☎ INTERCOM (${enc.res.apt}): ${line}`, enc.isAnomaly ? "warn" : "ok");
});

el("btnAnswerCall").addEventListener("click", () => {
  stopSfx("ring");
  el("incomingCall").classList.add("hidden");
  if (!state.current) return;
  playSfx("ptt");
  setLog(`☎ RED PHONE: "${state.current.res.phoneAnomaly}"`, "warn");
});

el("btnRoster").addEventListener("click", () => {
  state.paused = true;
  el("rosterList").innerHTML = RESIDENTS.map(r =>
    `<div class="roster-item"><b>APT ${r.apt} · ${r.name}</b> (${r.role})<br/>${r.validNote}</div>`
  ).join("");
  el("modalRoster").classList.remove("hidden");
});

el("btnOpenCodex").addEventListener("click", () => {
  const endNames = {
    mirror_134: "#01 13.4°C Reflection",
    true_dawn: "#02 True Dawn (36.7°C)",
    cat_guardian: "#03 Watchman & Cinder",
    ninth_face: "#04 The Ninth Face"
  };
  el("codexBody").innerHTML =
    `<div class="roster-item"><b>Anomalies Blocked Total:</b> ${save.caught} | <b>Highest Night:</b> ${save.maxNight}</div>` +
    Object.entries(endNames).map(([k, v]) =>
      `<div class="roster-item"><b>${v}</b> — ${save.endings.includes(k) ? "UNLOCKED ✓" : "Locked"}</div>`
    ).join("") +
    TAPES.map((t, i) =>
      `<div class="roster-item">${save.tapes.includes(i) ? t : `📼 TAPE #0${i + 1} — Survive Night ${i + 1} to recover`}</div>`
    ).join("");
  el("modalCodex").classList.remove("hidden");
});

el("btnResetSave").addEventListener("click", () => {
  localStorage.removeItem(SAVE_KEY);
  save = loadSave();
  persistSave();
});

document.querySelectorAll(".btn-close").forEach(btn => {
  btn.addEventListener("click", () => {
    el(btn.dataset.close).classList.add("hidden");
    state.paused = false;
  });
});

el("btnAllow").addEventListener("click", () => resolveDecision(true));
el("btnShutter").addEventListener("click", () => resolveDecision(false));
el("btnStartShift").addEventListener("click", () => { state.sanity = 100; startNight(1); });
el("btnMute").addEventListener("click", () => {
  state.muted = !state.muted;
  el("btnMute").textContent = state.muted ? "🔇" : "🔊";
  if (state.muted) { stopSfx("rain"); stopSfx("ring"); } else if (state.gameRunning) playSfx("rain");
});

persistSave();
