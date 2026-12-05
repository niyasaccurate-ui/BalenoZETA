/* ==========================================================================
   BALENO NEXA ENGINEERING — INTERACTIVE SCROLL & CONFIGURATOR ENGINE
   ========================================================================== */

(() => {
  'use strict';

  const TOTAL_FRAMES = 240;
  const FRAME_DIR = 'Blue_car_exploding_parts_view_57dee634-ezgif-split';

  const pad3 = (n) => String(n).padStart(3, '0');
  const frameSrc = (n) => `${FRAME_DIR}/ezgif-frame-${pad3(n)}.jpg`;

  /* ------------------------------------------------------------------------
     DATA: 5 CORE BALENO SUBSYSTEMS
     ------------------------------------------------------------------------ */
  const COMPONENT_DATA = {
    engine: {
      code: 'OEM // K12N-DUALJET',
      title: '1.2L K-SERIES DUALJET ENGINE',
      specKicker: 'SUBSYSTEM 01 // POWERTRAIN',
      spotlight: { x: '34%', y: '53%' },
      desc: 'Next-generation 1197 cc 4-cylinder K-Series DualJet petrol engine with Dual VVT, cooled EGR, and Idle Start-Stop technology delivering crisp throttle response and segment-leading fuel efficiency.',
      drawerSpecs: [
        { label: 'DISPLACEMENT', value: '1,197 cc' },
        { label: 'MAX POWER', value: '88.5 bhp @ 6000 rpm' },
        { label: 'PEAK TORQUE', value: '113 Nm @ 4400 rpm' },
        { label: 'MILEAGE (ARAI)', value: '22.35 – 22.94 km/l' }
      ],
      bars: [
        { label: 'THERMAL & FUEL EFFICIENCY', value: '22.94 km/l', pct: 92 },
        { label: 'REFINEMENT & NVH DAMPING', value: 'Dual VVT + ISS', pct: 88 },
        { label: 'LOW-END URBAN TORQUE', value: '113 Nm', pct: 84 }
      ],
      keyGrid: [
        { k: 'CONFIGURATION', v: '4-Cyl, 16-Valve' },
        { k: 'INJECTION', v: 'Dual Jet MPI' },
        { k: 'GEARBOX', v: '5MT / 5AGS' },
        { k: 'EMISSION', v: 'BS6 Phase-II' }
      ]
    },
    wheels: {
      code: 'OEM // ALLOY-R16-PRE',
      title: '16" PRECISION-CUT ALLOY WHEELS',
      specKicker: 'SUBSYSTEM 02 // WHEELS & BRAKING',
      spotlight: { x: '59%', y: '73%' },
      desc: 'Machined dual-tone 16-inch alloy wheels wrapped in low-rolling-resistance 195/55 R16 radial tyres, paired with larger 14-inch ventilated front discs and Electronic Stability Program (ESP).',
      drawerSpecs: [
        { label: 'WHEEL SIZE', value: '16" Precision-Cut' },
        { label: 'TYRE SPEC', value: '195/55 R16' },
        { label: 'FRONT BRAKES', value: 'Ventilated Disc' },
        { label: 'TRACTION TECH', value: 'ABS + EBD + ESP' }
      ],
      bars: [
        { label: 'LATERAL GRIP & STABILITY', value: '195/55 R16', pct: 89 },
        { label: 'BRAKING CONFIDENCE', value: 'ESP + Hill Hold', pct: 91 },
        { label: 'UNSPRUNG WEIGHT BALANCE', value: 'Cast Alloy', pct: 86 }
      ],
      keyGrid: [
        { k: 'RIM FINISH', v: 'Dual-Tone Machined' },
        { k: 'REAR BRAKE', v: 'Drum w/ Booster' },
        { k: 'HILL HOLD', v: 'Standard (AGS/MT)' },
        { k: 'TURNING RADIUS', v: '4.85 meters' }
      ]
    },
    chassis: {
      code: 'OEM // HEARTECT-GEN5',
      title: 'HEARTECT CHASSIS & BODY PANELS',
      specKicker: 'SUBSYSTEM 03 // BODY ARCHITECTURE',
      spotlight: { x: '69%', y: '53%' },
      desc: 'Continuous-frame HEARTECT platform crafted from ultra-high-tensile steel to disperse impact energy smoothly while reducing kerb weight and maximizing cabin & 318L boot volume.',
      drawerSpecs: [
        { label: 'PLATFORM', value: 'HEARTECT Steel' },
        { label: 'AIRBAGS', value: 'Up to 6 Airbags' },
        { label: 'GROUND CLEARANCE', value: '170 mm' },
        { label: 'BOOT CAPACITY', value: '318 Liters' }
      ],
      bars: [
        { label: 'HIGH-TENSILE STEEL RATIO', value: 'Reinforced Frame', pct: 93 },
        { label: 'OCCUPANT PROTECTION', value: '6 Airbags + ISOFIX', pct: 90 },
        { label: 'TORSIONAL RIGIDITY', value: '5th-Gen Monocoque', pct: 87 }
      ],
      keyGrid: [
        { k: 'DIMENSIONS', v: '3990 × 1745 mm' },
        { k: 'WHEELBASE', v: '2,520 mm' },
        { k: 'FUEL TANK', v: '37 Liters' },
        { k: 'KERB WEIGHT', v: '920 – 960 kg' }
      ]
    },
    grille: {
      code: 'OEM // NEXWAVE-GRL',
      title: 'AERODYNAMIC FRONT GRILLE',
      specKicker: 'SUBSYSTEM 04 // AERO & LIGHTING',
      spotlight: { x: '29%', y: '70%' },
      desc: 'Sculpted NEXWave honeycomb grille anchored by a sweeping chrome accent bar, flanked by NEXTre’ 3-element LED projector headlamps and sculpted air-curtain fog housings.',
      drawerSpecs: [
        { label: 'GRILLE DESIGN', value: 'NEXWave Chrome' },
        { label: 'HEADLAMPS', value: 'LED Projector' },
        { label: 'DRL SIGNATURE', value: '3-Point NEXTre’' },
        { k: 'FOG LAMPS', value: 'LED (Alpha)' }
      ],
      bars: [
        { label: 'AERODYNAMIC COOLING FLOW', value: 'Honeycomb Duct', pct: 88 },
        { label: 'NIGHT ILLUMINATION', value: 'LED Projector', pct: 94 },
        { label: 'FRONTAL DRAG REDUCTION', value: 'Air Curtain Bumper', pct: 85 }
      ],
      keyGrid: [
        { k: 'BEZEL FINISH', v: 'Piano Black + Chrome' },
        { k: 'AUTO HEADLAMPS', v: 'Follow-Me-Home' },
        { k: 'WIPERS', v: 'UV-Cut Glass' },
        { k: 'BUMPER PROFILE', v: 'Wide Stance Lower' }
      ]
    },
    infotainment: {
      code: 'OEM // SMARTPLAY-PRO+',
      title: 'SMARTPLAY PRO+ INFOTAINMENT',
      specKicker: 'SUBSYSTEM 05 // DIGITAL COCKPIT',
      spotlight: { x: '56%', y: '38%' },
      desc: '9-inch High-Definition SmartPlay Pro+ touchscreen featuring wireless Apple CarPlay & Android Auto, Arkamys Surround Sense acoustic tuning, 360° View Camera, and pop-up Head-Up Display.',
      drawerSpecs: [
        { label: 'DISPLAY', value: '9" HD IPS Touch' },
        { label: 'SURROUND AUDIO', value: 'Arkamys 6-Speaker' },
        { label: 'TELEMATICS', value: '40+ Suzuki Connect' },
        { label: 'DRIVER HUD', value: 'Color Pop-Up HUD' }
      ],
      bars: [
        { label: 'CONNECTIVITY & VOICE AI', value: 'Hi Suzuki + Wireless', pct: 95 },
        { label: 'CAMERA & PARKING ASSIST', value: '360° Bird-Eye View', pct: 94 },
        { label: 'ACOUSTIC STAGE TUNING', value: 'Arkamys Surround', pct: 89 }
      ],
      keyGrid: [
        { k: 'SMARTPHONE LINK', v: 'Wireless CarPlay / AA' },
        { k: 'REMOTE ACCESS', v: 'Smartwatch + App' },
        { k: 'REAR AC & USB', v: 'Fast Type-C Dual' },
        { k: 'CRUISE CONTROL', v: 'Steering Mounted' }
      ]
    }
  };

  /* ------------------------------------------------------------------------
     DATA: 4 BALENO PRODUCT TRIMS (matching Products/ folder)
     ------------------------------------------------------------------------ */
  const TRIM_DATA = {
    sigma: {
      name: 'Baleno Sigma',
      code: 'GRADE 01 // BASE TRIM',
      price: 666000,
      priceLabel: '₹6.66 Lakh*',
      img: 'Products/Baleno%20Sigma%20(Base%20Trim).png',
      defaultColor: 'Nexa Blue',
      transmissions: ['mt'],
      desc: 'Pure HEARTECT driving dynamics with standard DualJet K-Series efficiency, halogen projector headlamps, automatic climate control, and all-four power windows.',
      features: [
        '1.2L DualJet K-Series Engine with Idle Start-Stop',
        'Halogen Projector Headlamps & LED Tail Lamps',
        'Automatic Climate Control & Rear Defogger',
        'Dual Front Airbags, ABS + EBD, ESP & Hill Hold Assist',
        '15-inch Steel Wheels with Full Wheel Covers'
      ],
      compare: {
        engine: '1.2L DualJet (88.5 bhp)',
        gearbox: '5-Speed MT',
        mileage: '22.35 km/l',
        airbags: '2 Airbags + ESP',
        wheels: '15" Steel + Covers',
        screen: 'Audio Ready',
        hud360: 'Rear Sensors'
      }
    },
    delta: {
      name: 'Baleno Delta',
      code: 'GRADE 02 // VALUE TECH',
      price: 750000,
      priceLabel: '₹7.50 Lakh*',
      img: 'Products/Baleno%20Delta.png',
      defaultColor: 'Opulent Red',
      transmissions: ['mt', 'ags', 'cng'],
      desc: 'Steps up with 7-inch SmartPlay Studio infotainment, AGS automatic and S-CNG powertrain flexibility, electrically foldable ORVMs, and chrome grille accents.',
      features: [
        '7-inch SmartPlay Studio Touchscreen (CarPlay / Android Auto)',
        'Available in 5MT, 5AGS Automatic & S-CNG',
        'Electrically Adjustable & Foldable ORVMs with Turn Indicators',
        'Steering-Mounted Audio & Calling Controls',
        'NEXWave Front Grille Chrome Accent'
      ],
      compare: {
        engine: '1.2L DualJet / S-CNG',
        gearbox: '5MT / 5AGS',
        mileage: '22.94 km/l (AGS)',
        airbags: '2 Airbags + ESP',
        wheels: '15" Steel + Covers',
        screen: '7" SmartPlay Studio',
        hud360: 'Rear Sensors'
      }
    },
    zeta: {
      name: 'Baleno Zeta',
      code: 'GRADE 03 // ZETA EDITION',
      price: 843000,
      priceLabel: '₹8.43 Lakh*',
      img: 'Products/Baleno%20Zeta.png',
      defaultColor: 'Nexa Blue',
      transmissions: ['mt', 'ags', 'cng'],
      desc: 'Our signature connected hatchback featured in the 3D exploded showcase — upgrading to 6 airbags, 16" alloy wheels, LED projectors, and Suzuki Connect telematics.',
      features: [
        '6 Airbags (Front, Side & Curtain) + ESP + Hill Hold',
        '16-inch Painted Alloy Wheels & Chrome Door Handles',
        'LED Projector Headlamps + Rear AC Vents & Type-C Fast Charge',
        '7-inch SmartPlay Pro + 40+ Suzuki Connect Telematics',
        'Push Button Engine Start/Stop & Telescopic Steering'
      ],
      compare: {
        engine: '1.2L DualJet / S-CNG',
        gearbox: '5MT / 5AGS',
        mileage: '22.94 km/l (AGS)',
        airbags: '6 Airbags + ESP',
        wheels: '16" Painted Alloys',
        screen: '7" SmartPlay Pro',
        hud360: 'Reverse Camera'
      }
    },
    alpha: {
      name: 'Baleno Alpha',
      code: 'GRADE 04 // FLAGSHIP',
      price: 938000,
      priceLabel: '₹9.38 Lakh*',
      img: 'Products/Baleno%20Alpha.png',
      defaultColor: 'Opulent Red',
      transmissions: ['mt', 'ags'],
      desc: 'The ultimate NEXA experience combining a color Head-Up Display, 360° surround-view camera, 9-inch SmartPlay Pro+ with Arkamys audio, and machined 16" dual-tone alloys.',
      features: [
        'Color Head-Up Display (HUD) & 360° View Camera',
        '9-inch SmartPlay Pro+ HD Display w/ Wireless CarPlay & AA',
        'Arkamys Surround Sense Audio Tuning',
        '16-inch Precision-Cut Dual-Tone Alloy Wheels',
        'Auto-Dimming IRVM, Cruise Control & UV-Cut Glass'
      ],
      compare: {
        engine: '1.2L DualJet (88.5 bhp)',
        gearbox: '5MT / 5AGS',
        mileage: '22.94 km/l (AGS)',
        airbags: '6 Airbags + ESP',
        wheels: '16" Precision-Cut Alloys',
        screen: '9" SmartPlay Pro+',
        hud360: 'HUD + 360° Camera'
      }
    }
  };

  /* ------------------------------------------------------------------------
     1. 240-FRAME SCROLL ANIMATION CANVAS ENGINE
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('balenoCanvas');
  const ctx = canvas.getContext('2d', { alpha: false });
  const canvasStage = document.getElementById('canvasStage');
  const scrollTrack = document.getElementById('explore');
  const topNav = document.getElementById('topNav');
  const heroIntro = document.getElementById('heroIntroOverlay');
  const interactiveLayer = document.getElementById('viewerInteractiveLayer');
  const loaderPill = document.getElementById('loaderPill');
  const loaderText = document.getElementById('loaderText');
  const hudPhaseBadge = document.getElementById('hudPhaseBadge');
  const hudFrameCounter = document.getElementById('hudFrameCounter');
  const hudProgressFill = document.getElementById('hudProgressFill');
  const phaseButtons = document.querySelectorAll('.phase-btn');
  const isolationSpotlight = document.getElementById('isolationSpotlight');

  const frames = new Array(TOTAL_FRAMES + 1);
  const frameLoaded = new Array(TOTAL_FRAMES + 1).fill(false);
  let loadedCount = 0;

  let currentFrameFloat = 1;
  let targetFrameFloat = 1;
  let lastDrawnFrame = -1;
  let isIsolateMode = false;
  let activePartKey = 'engine';

  function loadSingleFrame(idx) {
    return new Promise((resolve) => {
      if (frames[idx]) {
        resolve();
        return;
      }
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        frameLoaded[idx] = true;
        loadedCount += 1;
        updateLoaderProgress();
        if (idx === 1 && lastDrawnFrame === -1) {
          drawFrame(1);
        }
        resolve();
      };
      img.onerror = () => {
        loadedCount += 1;
        updateLoaderProgress();
        resolve();
      };
      img.src = frameSrc(idx);
      frames[idx] = img;
    });
  }

  function updateLoaderProgress() {
    const pct = Math.min(100, Math.round((loadedCount / TOTAL_FRAMES) * 100));
    loaderText.textContent = `BUFFERING 3D FRAMES ${pct}%`;
    if (loadedCount >= TOTAL_FRAMES) {
      loaderPill.classList.add('done');
    }
  }

  // Priority preload: keyframes first, then remaining frames in parallel batches
  async function preloadSequence() {
    const priority = [1, 40, 80, 120, 150, 180, 210, 240];
    for (let i = 1; i <= TOTAL_FRAMES; i += 10) {
      if (!priority.includes(i)) priority.push(i);
    }
    await Promise.all(priority.map(loadSingleFrame));

    const remaining = [];
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      if (!frames[i]) remaining.push(i);
    }

    const BATCH = 12;
    for (let i = 0; i < remaining.length; i += BATCH) {
      await Promise.all(remaining.slice(i, i + BATCH).map(loadSingleFrame));
    }
  }

  function findClosestLoadedFrame(desired) {
    if (frameLoaded[desired]) return desired;
    for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
      if (desired - offset >= 1 && frameLoaded[desired - offset]) return desired - offset;
      if (desired + offset <= TOTAL_FRAMES && frameLoaded[desired + offset]) return desired + offset;
    }
    return 1;
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvasStage.getBoundingClientRect();
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    lastDrawnFrame = -1;
    drawFrame(Math.round(currentFrameFloat));
  }

  function drawFrame(frameNumber) {
    const clamped = Math.max(1, Math.min(TOTAL_FRAMES, frameNumber));
    const idx = findClosestLoadedFrame(clamped);
    const img = frames[idx];
    if (!img || !frameLoaded[idx]) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth || 1280;
    const ih = img.naturalHeight || 720;

    // Use contain framing so 100% of the exploded 3D UI remains visible on every viewport
    const scale = Math.min(cw / iw, ch / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (cw - dw) / 2;
    const dy = (ch - dh) / 2;

    // Seamless gradient backdrop matching frame 240 sampled edge colors (#161F24 -> #1B2830)
    const grad = ctx.createLinearGradient(0, 0, 0, ch);
    if (clamped < 65) {
      grad.addColorStop(0, '#5a6063');
      grad.addColorStop(1, '#393f42');
    } else {
      grad.addColorStop(0, '#161f24');
      grad.addColorStop(0.6, '#161f26');
      grad.addColorStop(1, '#1b2830');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, cw, ch);

    ctx.drawImage(img, dx, dy, dw, dh);
    lastDrawnFrame = clamped;

    // Align the interactive hotspot & card hitbox overlay to the exact CSS pixel rectangle of the frame
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    interactiveLayer.style.left = `${dx / dpr}px`;
    interactiveLayer.style.top = `${dy / dpr}px`;
    interactiveLayer.style.width = `${dw / dpr}px`;
    interactiveLayer.style.height = `${dh / dpr}px`;
  }

  function computeTargetFromScroll() {
    const rect = scrollTrack.getBoundingClientRect();
    const scrollable = Math.max(1, scrollTrack.offsetHeight - window.innerHeight);
    const scrolled = Math.min(scrollable, Math.max(0, -rect.top));
    const progress = scrolled / scrollable;
    targetFrameFloat = 1 + progress * (TOTAL_FRAMES - 1);

    // Update HUD progress bar
    hudProgressFill.style.width = `${(progress * 100).toFixed(1)}%`;
  }

  function updateStageUI(frameInt) {
    hudFrameCounter.textContent = `FRAME ${pad3(frameInt)} / ${TOTAL_FRAMES}`;

    // Phase label + phase buttons
    let phase = 1;
    if (frameInt >= 140) {
      phase = 3;
      hudPhaseBadge.textContent = '03 // 3D EXPLODED VIEWER';
    } else if (frameInt >= 55) {
      phase = 2;
      hudPhaseBadge.textContent = '02 // DISASSEMBLY TRANSITION';
    } else {
      phase = 1;
      hudPhaseBadge.textContent = '01 // SHOWROOM';
    }

    phaseButtons.forEach((btn) => {
      const f = Number(btn.dataset.targetFrame);
      const isMatch =
        (phase === 1 && f === 1) ||
        (phase === 2 && f === 95) ||
        (phase === 3 && f === 225);
      btn.classList.toggle('active', isMatch);
    });

    // Intro overlay hides smoothly once disassembly begins
    heroIntro.classList.toggle('is-hidden', frameInt > 58);

    // Top nav switches to high-contrast mode when baked-in UI header appears
    topNav.classList.toggle('viewer-overlay-mode', frameInt >= 132);

    // Activate interactive hotspots and card hitboxes on exploded frames
    const showHotspots = frameInt >= 145;
    interactiveLayer.classList.toggle('active', showHotspots);
    interactiveLayer.setAttribute('aria-hidden', String(!showHotspots));
  }

  function renderLoop() {
    const diff = targetFrameFloat - currentFrameFloat;
    if (Math.abs(diff) > 0.05) {
      currentFrameFloat += diff * 0.22;
    } else {
      currentFrameFloat = targetFrameFloat;
    }

    const frameInt = Math.max(1, Math.min(TOTAL_FRAMES, Math.round(currentFrameFloat)));
    if (frameInt !== lastDrawnFrame) {
      drawFrame(frameInt);
      updateStageUI(frameInt);
    }

    requestAnimationFrame(renderLoop);
  }

  function scrollToFrame(frameNum) {
    const scrollable = Math.max(1, scrollTrack.offsetHeight - window.innerHeight);
    const ratio = (Math.max(1, Math.min(TOTAL_FRAMES, frameNum)) - 1) / (TOTAL_FRAMES - 1);
    const targetY = scrollTrack.offsetTop + ratio * scrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  }

  /* ------------------------------------------------------------------------
     2. 3D COMPONENT HOTSPOTS, DRAWER & ISOLATE SPARE PARTS TOGGLE
     ------------------------------------------------------------------------ */
  const partDrawer = document.getElementById('partInspectorDrawer');
  const drawerCode = document.getElementById('drawerCode');
  const drawerTitle = document.getElementById('drawerTitle');
  const drawerDesc = document.getElementById('drawerDesc');
  const drawerSpecs = document.getElementById('drawerSpecs');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const drawerIsolateBtn = document.getElementById('drawerIsolateBtn');

  const isolatePartsBtn = document.getElementById('isolatePartsBtn');
  const canvasIsolateHitbox = document.getElementById('canvasIsolateHitbox');
  const sparePartsBar = document.getElementById('sparePartsBar');
  const sparePills = document.querySelectorAll('.spare-pill');

  function updateSpotlightPosition(partKey) {
    const info = COMPONENT_DATA[partKey];
    if (!info) return;
    isolationSpotlight.style.background = `radial-gradient(circle 210px at ${info.spotlight.x} ${info.spotlight.y}, rgba(78, 214, 208, 0.24) 0%, rgba(12, 20, 24, 0.78) 65%)`;
  }

  function selectComponentPart(partKey, openDrawer = true) {
    const info = COMPONENT_DATA[partKey];
    if (!info) return;
    activePartKey = partKey;

    // Sync hotspots & hitboxes
    document.querySelectorAll('.car-hotspot, .frame-hitbox[data-part]').forEach((el) => {
      el.classList.toggle('selected', el.dataset.part === partKey);
    });

    // Sync spare pills
    sparePills.forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.part === partKey);
    });

    // Update spotlight
    updateSpotlightPosition(partKey);

    // Populate Drawer
    drawerCode.textContent = info.code;
    drawerTitle.textContent = info.title;
    drawerDesc.textContent = info.desc;
    drawerSpecs.innerHTML = info.drawerSpecs
      .map(
        (s) => `
        <div class="drawer-spec-item">
          <span>${s.label}</span>
          <strong>${s.value}</strong>
        </div>`
      )
      .join('');

    if (openDrawer) {
      partDrawer.classList.add('open');
    }

    // Also keep Specifications section in sync
    renderSpecSubsystem(partKey);
  }

  function setIsolateMode(enabled) {
    isIsolateMode = enabled;
    canvasStage.classList.toggle('isolated-mode', enabled);
    isolatePartsBtn.classList.toggle('active', enabled);
    isolatePartsBtn.setAttribute('aria-pressed', String(enabled));
    sparePartsBar.classList.toggle('active', enabled);

    if (enabled) {
      if (Math.round(currentFrameFloat) < 150) {
        scrollToFrame(225);
      }
      selectComponentPart(activePartKey, true);
    }
  }

  document.querySelectorAll('.car-hotspot, .frame-hitbox[data-part]').forEach((el) => {
    el.addEventListener('click', () => {
      selectComponentPart(el.dataset.part, true);
    });
  });

  drawerCloseBtn.addEventListener('click', () => {
    partDrawer.classList.remove('open');
  });

  drawerIsolateBtn.addEventListener('click', () => {
    setIsolateMode(!isIsolateMode);
  });

  isolatePartsBtn.addEventListener('click', () => {
    setIsolateMode(!isIsolateMode);
  });

  canvasIsolateHitbox.addEventListener('click', () => {
    setIsolateMode(!isIsolateMode);
  });

  sparePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      selectComponentPart(pill.dataset.part, true);
    });
  });

  phaseButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      scrollToFrame(Number(btn.dataset.targetFrame));
    });
  });

  document.getElementById('quickJumpViewer').addEventListener('click', () => {
    scrollToFrame(225);
  });

  /* ------------------------------------------------------------------------
     3. NAVIGATION ACTIVE LINK & MOBILE DRAWER
     ------------------------------------------------------------------------ */
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNavDrawer = document.getElementById('mobileNavDrawer');

  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mobileNavDrawer.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = link.dataset.nav;
      mobileNavDrawer.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');

      if (target === 'viewer-3d') {
        e.preventDefault();
        scrollToFrame(225);
      } else if (target === 'explore') {
        e.preventDefault();
        scrollToFrame(1);
      }
    });
  });

  function updateActiveNavOnScroll() {
    const y = window.scrollY;
    const productsTop = document.getElementById('products').offsetTop - 160;
    const specsTop = document.getElementById('specifications').offsetTop - 160;
    const buildTop = document.getElementById('build-price').offsetTop - 200;

    let activeKey = 'explore';
    if (y >= buildTop) {
      activeKey = 'build-price';
    } else if (y >= specsTop) {
      activeKey = 'specifications';
    } else if (y < productsTop && Math.round(currentFrameFloat) >= 140) {
      activeKey = 'viewer-3d';
    }

    navLinks.forEach((l) => {
      l.classList.toggle('active', l.dataset.nav === activeKey);
    });
  }

  /* ------------------------------------------------------------------------
     4. PRODUCTS FILTER, COMPARISON & QUICK-SPEC MODAL
     ------------------------------------------------------------------------ */
  const filterChips = document.querySelectorAll('.filter-chip');
  const productCards = document.querySelectorAll('.product-card');
  const compareCheckboxes = document.querySelectorAll('.compare-checkbox');
  const comparePanel = document.getElementById('comparePanel');
  const compareTableWrap = document.getElementById('compareTableWrap');
  const clearCompareBtn = document.getElementById('clearCompareBtn');

  const trimModal = document.getElementById('trimModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalTrimImg = document.getElementById('modalTrimImg');
  const modalTrimCode = document.getElementById('modalTrimCode');
  const modalTrimTitle = document.getElementById('modalTrimTitle');
  const modalTrimPrice = document.getElementById('modalTrimPrice');
  const modalTrimDesc = document.getElementById('modalTrimDesc');
  const modalFeatureList = document.getElementById('modalFeatureList');
  const modalBuildBtn = document.getElementById('modalBuildBtn');
  let modalSelectedTrim = 'zeta';

  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const f = chip.dataset.filter;
      filterChips.forEach((c) => c.classList.toggle('active', c === chip));
      productCards.forEach((card) => {
        const tags = card.dataset.tags.split(' ');
        card.classList.toggle('hidden-card', !tags.includes(f));
      });
    });
  });

  function renderCompareTable() {
    const selected = Array.from(compareCheckboxes)
      .filter((cb) => cb.checked)
      .map((cb) => cb.value);

    if (selected.length < 2) {
      comparePanel.hidden = true;
      return;
    }

    comparePanel.hidden = false;
    const rows = [
      { key: 'engine', label: 'ENGINE' },
      { key: 'gearbox', label: 'TRANSMISSION' },
      { key: 'mileage', label: 'ARAI MILEAGE' },
      { key: 'airbags', label: 'SAFETY' },
      { key: 'wheels', label: 'WHEELS' },
      { key: 'screen', label: 'INFOTAINMENT' },
      { key: 'hud360', label: 'PARKING / HUD' }
    ];

    const headerCols = selected
      .map((k) => `<th>${TRIM_DATA[k].name.toUpperCase()} (${TRIM_DATA[k].priceLabel})</th>`)
      .join('');

    const bodyRows = rows
      .map((r) => {
        const cells = selected.map((k) => `<td>${TRIM_DATA[k].compare[r.key]}</td>`).join('');
        return `<tr><td><strong>${r.label}</strong></td>${cells}</tr>`;
      })
      .join('');

    compareTableWrap.innerHTML = `
      <table class="compare-table">
        <thead><tr><th>SPECIFICATION</th>${headerCols}</tr></thead>
        <tbody>${bodyRows}</tbody>
      </table>`;
  }

  compareCheckboxes.forEach((cb) => cb.addEventListener('change', renderCompareTable));
  clearCompareBtn.addEventListener('click', () => {
    compareCheckboxes.forEach((cb) => (cb.checked = false));
    renderCompareTable();
  });

  document.querySelectorAll('.inspect-trim-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.trim;
      const t = TRIM_DATA[key];
      if (!t) return;
      modalSelectedTrim = key;
      modalTrimImg.src = t.img;
      modalTrimImg.alt = t.name;
      modalTrimCode.textContent = t.code;
      modalTrimTitle.textContent = t.name;
      modalTrimPrice.textContent = `${t.priceLabel} (Ex-Showroom)`;
      modalTrimDesc.textContent = t.desc;
      modalFeatureList.innerHTML = t.features.map((f) => `<li>${f}</li>`).join('');
      trimModal.hidden = false;
    });
  });

  modalCloseBtn.addEventListener('click', () => (trimModal.hidden = true));
  trimModal.addEventListener('click', (e) => {
    if (e.target === trimModal) trimModal.hidden = true;
  });

  modalBuildBtn.addEventListener('click', () => {
    trimModal.hidden = true;
    selectConfigTrim(modalSelectedTrim);
    document.getElementById('build-price').scrollIntoView({ behavior: 'smooth' });
  });

  document.querySelectorAll('.configure-trim-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectConfigTrim(btn.dataset.trim);
      document.getElementById('build-price').scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ------------------------------------------------------------------------
     5. SPECIFICATIONS SECTION INTERACTIVITY
     ------------------------------------------------------------------------ */
  const specCards = document.querySelectorAll('.comp-card');
  const specCode = document.getElementById('specCode');
  const specTitle = document.getElementById('specTitle');
  const specDescription = document.getElementById('specDescription');
  const specBars = document.getElementById('specBars');
  const specKeyGrid = document.getElementById('specKeyGrid');
  let activeSpecKey = 'engine';

  function renderSpecSubsystem(key) {
    const info = COMPONENT_DATA[key];
    if (!info) return;
    activeSpecKey = key;

    specCards.forEach((c) => c.classList.toggle('active', c.dataset.part === key));
    specCode.textContent = info.specKicker;
    specTitle.textContent = info.title;
    specDescription.textContent = info.desc;

    specBars.innerHTML = info.bars
      .map(
        (b) => `
        <div>
          <div class="spec-bar-row-head">
            <span>${b.label}</span>
            <strong>${b.value}</strong>
          </div>
          <div class="spec-bar-track">
            <div class="spec-bar-fill" style="width:${b.pct}%"></div>
          </div>
        </div>`
      )
      .join('');

    specKeyGrid.innerHTML = info.keyGrid
      .map(
        (kv) => `
        <div class="spec-kv-box">
          <span>${kv.k}</span>
          <strong>${kv.v}</strong>
        </div>`
      )
      .join('');
  }

  specCards.forEach((card) => {
    card.addEventListener('click', () => renderSpecSubsystem(card.dataset.part));
  });

  document.getElementById('specIsolateBtn').addEventListener('click', () => {
    activePartKey = activeSpecKey;
    scrollToFrame(225);
    setTimeout(() => setIsolateMode(true), 450);
  });

  document.getElementById('jumpTo3dFromSpecs').addEventListener('click', () => {
    scrollToFrame(225);
  });

  /* ------------------------------------------------------------------------
     6. SHOWROOM GALLERY FILTER & LIGHTBOX
     ------------------------------------------------------------------------ */
  const galleryFilterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');

  galleryFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.gfilter;
      galleryFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      galleryItems.forEach((item) => {
        item.classList.toggle('hidden-item', cat !== 'all' && item.dataset.gcat !== cat);
      });
    });
  });

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxTitle.textContent = item.dataset.title || '';
      lightboxDesc.textContent = item.dataset.caption || '';
      lightboxModal.hidden = false;
    });
  });

  lightboxCloseBtn.addEventListener('click', () => (lightboxModal.hidden = true));
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) lightboxModal.hidden = true;
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      trimModal.hidden = true;
      lightboxModal.hidden = true;
      partDrawer.classList.remove('open');
    }
  });

  /* ------------------------------------------------------------------------
     7. BUILD & PRICE LIVE CONFIGURATOR & FORM SUBMISSION
     ------------------------------------------------------------------------ */
  const cfgState = {
    trim: 'zeta',
    color: 'Nexa Blue',
    colorHex: '#1C548E',
    trans: 'mt',
    transDelta: 0
  };

  const formatINR = (num) => '₹' + Math.round(num).toLocaleString('en-IN');

  const trimPills = document.querySelectorAll('.cfg-pill');
  const swatches = document.querySelectorAll('.swatch');
  const transBtns = document.querySelectorAll('.trans-btn');
  const accCheckboxes = document.querySelectorAll('.acc-checkbox');
  const downSlider = document.getElementById('downPaymentSlider');
  const tenureSlider = document.getElementById('tenureSlider');

  function selectConfigTrim(trimKey) {
    if (!TRIM_DATA[trimKey]) return;
    cfgState.trim = trimKey;
    const t = TRIM_DATA[trimKey];

    trimPills.forEach((p) => p.classList.toggle('active', p.dataset.trim === trimKey));

    // Sync default color swatch to match the trim's studio photo
    const matchingSwatch = Array.from(swatches).find((s) => s.dataset.color === t.defaultColor);
    if (matchingSwatch) {
      swatches.forEach((x) => x.classList.toggle('active', x === matchingSwatch));
      cfgState.color = matchingSwatch.dataset.color;
      cfgState.colorHex = matchingSwatch.dataset.hex;
      document.getElementById('selectedColorName').textContent = cfgState.color.toUpperCase();
    }

    // Enable/disable transmissions supported by this trim
    transBtns.forEach((btn) => {
      const supported = t.transmissions.includes(btn.dataset.trans);
      btn.disabled = !supported;
      if (!supported && btn.classList.contains('active')) {
        cfgState.trans = 'mt';
        cfgState.transDelta = 0;
      }
    });
    transBtns.forEach((btn) => btn.classList.toggle('active', btn.dataset.trans === cfgState.trans));

    updateConfigTotals();
  }

  function updateConfigTotals() {
    const t = TRIM_DATA[cfgState.trim];
    const exShowroom = t.price;
    const transAdd = cfgState.transDelta;
    let accTotal = 0;
    accCheckboxes.forEach((cb) => {
      if (cb.checked) accTotal += Number(cb.dataset.price);
    });

    const taxable = exShowroom + transAdd;
    const rtoInsurance = Math.round(taxable * 0.13);
    const onRoad = taxable + rtoInsurance + accTotal;

    const transLabelMap = {
      mt: '5-Speed Manual',
      ags: '5-Speed AGS Auto',
      cng: 'S-CNG Bi-Fuel'
    };

    document.getElementById('buildBadge').textContent = `CONFIGURING // ${cfgState.trim.toUpperCase()}`;
    document.getElementById('buildPreviewImg').src = t.img;
    document.getElementById('buildColorGlow').style.background = `radial-gradient(circle at 50% 55%, ${cfgState.colorHex}44, transparent 68%)`;
    document.getElementById('summaryTrimName').textContent = t.name;
    document.getElementById('summarySubline').textContent = `${cfgState.color} • ${transLabelMap[cfgState.trans]}`;
    document.getElementById('summaryOnRoad').textContent = formatINR(onRoad);

    document.getElementById('pbExShowroom').textContent = formatINR(exShowroom);
    document.getElementById('pbTrans').textContent = transAdd === 0 ? 'Included' : `+${formatINR(transAdd)}`;
    document.getElementById('pbAccessories').textContent = formatINR(accTotal);
    document.getElementById('pbTax').textContent = formatINR(rtoInsurance);

    // EMI Calculation (8.9% p.a.)
    const down = Math.min(Number(downSlider.value), onRoad - 100000);
    const months = Number(tenureSlider.value);
    const principal = Math.max(50000, onRoad - down);
    const monthlyRate = 0.089 / 12;
    const emi =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);

    document.getElementById('downPaymentVal').textContent = formatINR(down);
    document.getElementById('tenureVal').textContent = `${months} Months`;
    document.getElementById('emiMonthly').textContent = `${formatINR(emi)} / mo`;
  }

  trimPills.forEach((p) => p.addEventListener('click', () => selectConfigTrim(p.dataset.trim)));

  swatches.forEach((s) => {
    s.addEventListener('click', () => {
      swatches.forEach((x) => x.classList.toggle('active', x === s));
      cfgState.color = s.dataset.color;
      cfgState.colorHex = s.dataset.hex;
      document.getElementById('selectedColorName').textContent = s.dataset.color.toUpperCase();
      updateConfigTotals();
    });
  });

  transBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.disabled) return;
      transBtns.forEach((b) => b.classList.toggle('active', b === btn));
      cfgState.trans = btn.dataset.trans;
      cfgState.transDelta = Number(btn.dataset.delta);

      const notes = {
        mt: 'All-new smooth 5MT gearbox paired with Idle Start-Stop technology.',
        ags: 'Auto Gear Shift with Creep function and Hill Hold Assist for city traffic.',
        cng: 'Factory-fitted S-CNG kit delivering 30.61 km/kg efficiency.'
      };
      document.getElementById('transNote').textContent = notes[cfgState.trans];
      updateConfigTotals();
    });
  });

  accCheckboxes.forEach((cb) => cb.addEventListener('change', updateConfigTotals));
  downSlider.addEventListener('input', updateConfigTotals);
  tenureSlider.addEventListener('input', updateConfigTotals);

  const inquiryForm = document.getElementById('inquiryForm');
  const formFeedback = document.getElementById('formFeedback');

  inquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('custName').value.trim();
    const phone = document.getElementById('custPhone').value.trim();
    const email = document.getElementById('custEmail').value.trim();
    const city = document.getElementById('custCity').value;
    const testDrive = document.getElementById('bookTestDrive').checked;

    if (!name || phone.length < 8 || !email.includes('@') || !city) {
      formFeedback.className = 'form-feedback error';
      formFeedback.textContent = 'Please complete your name, valid phone number, email address, and showroom city.';
      return;
    }

    const refId = 'NXB-' + Math.floor(100000 + Math.random() * 900000);
    const total = document.getElementById('summaryOnRoad').textContent;
    const trimName = TRIM_DATA[cfgState.trim].name;

    formFeedback.className = 'form-feedback success';
    formFeedback.innerHTML = `
      <strong>Configuration Reserved — Ref #${refId}</strong><br />
      Thank you, ${name}. Your <strong>${trimName}</strong> (${cfgState.color}, ${cfgState.trans.toUpperCase()}) at <strong>${total}</strong> has been logged for <strong>${city}</strong>${testDrive ? ' with priority doorstep test drive requested' : ''}.
    `;
  });

  /* ------------------------------------------------------------------------
     INITIALIZE EVERYTHING
     ------------------------------------------------------------------------ */
  window.addEventListener('resize', resizeCanvas);
  window.addEventListener(
    'scroll',
    () => {
      computeTargetFromScroll();
      updateActiveNavOnScroll();
    },
    { passive: true }
  );

  resizeCanvas();
  computeTargetFromScroll();
  renderSpecSubsystem('engine');
  selectConfigTrim('zeta');
  preloadSequence();
  requestAnimationFrame(renderLoop);
})();
