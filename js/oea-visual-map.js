/* OEA V4 — semantic visual routing for vocabulary and lesson audio.
   Exact term images take priority; fallback images are selected by maritime subject area.
   The original main branch is untouched. */
(() => {
  'use strict';
  if (window.OEAVisualMapperInstalled) return;
  window.OEAVisualMapperInstalled = true;

  // Vocabulary images must be exact, reviewed photographic assets.
  // Do not use generic crew/document/radar/engine-room pictures as substitutes.
  // Add a term here only after its dedicated image has been checked and bundled locally.
  const TERM_IMAGES = Object.create(null);

  function sceneFor(value) {
    const text = normalize(value);
    if (/engine|machinery|pump|generator|valve|maintenance|hydraulic|electrical|pressure|actuator|shaft|compressor/.test(text)) return 'assets/engine-room.jpg';
    if (/platform|offshore|rig|installation|personnel transfer|wellhead|subsea|weather|wind|wave|current|sea state|swell|visibility/.test(text)) return 'assets/offshore-platform.jpg';
    if (/deck|cargo|crane|mooring|inspection|lifting|secur|hose|bollard|anchor|winch|lashing/.test(text)) return 'assets/deck-cargo.jpg';
    if (/radio|vhf|gmdss|communication|call sign|pa system|public address|announcement/.test(text)) return 'assets/radio-vhf.jpg';
    if (/radar|navigation|bridge|watch|passage plan|heading|collision|compass|ecdis|ais|pilotage/.test(text)) return 'assets/bridge-navigation.jpg';
    if (/safety|fire|emergency|muster|lifeboat|risk|hazard|medical|injury|spill|evacuation|man overboard/.test(text)) return 'assets/safety-emergency.jpg';
    if (/dynamic positioning|\\bdp\\b|thruster|joystick|reference|station keeping/.test(text)) return 'assets/dp-operations.jpg';
    if (/crew|personnel|team|officer|department|rank|supervisor|meeting|handover/.test(text)) return 'assets/module-photos/13_team-leadership.jpg';
    return '';
  }
  function termImage(value) {
    const key = normalize(value);
    return TERM_IMAGES[key] || '';
  }

  function normalize(value) {
    return String(value || '').toLowerCase().replace(/[’']/g,"'").replace(/[^a-z0-9]+/g,' ').trim().replace(/\s+/g,' ');
  }
  function sceneFor(value) {
    const text = normalize(value);
    if (/engine|machinery|pump|generator|valve|maintenance|hydraulic|electrical|pressure|actuator|shaft|compressor/.test(text)) return 'assets/engine-room.jpg';
    if (/platform|offshore|rig|installation|personnel transfer|wellhead|subsea|weather|wind|wave|current|sea state|swell|visibility/.test(text)) return 'assets/offshore-platform.jpg';
    if (/deck|cargo|crane|mooring|inspection|lifting|secur|hose|bollard|anchor|winch|lashing/.test(text)) return 'assets/deck-cargo.jpg';
    if (/radio|vhf|gmdss|communication|call sign|pa system|public address|announcement/.test(text)) return 'assets/radio-vhf.jpg';
    if (/radar|navigation|bridge|watch|passage plan|heading|collision|compass|ecdis|ais|pilotage/.test(text)) return 'assets/bridge-navigation.jpg';
    if (/safety|fire|emergency|muster|lifeboat|risk|hazard|medical|injury|spill|evacuation|man overboard/.test(text)) return 'assets/safety-emergency.jpg';
    if (/dynamic positioning|\bdp\b|thruster|joystick|reference|station keeping/.test(text)) return 'assets/dp-operations.jpg';
    if (/crew|personnel|team|officer|department|rank|supervisor|meeting|handover/.test(text)) return 'assets/module-photos/13_team-leadership.jpg';
    if (/document|report|checklist|permit|certificate|manifest|invoice|record|email|quotation|purchase order/.test(text)) return 'assets/terms/document.svg';
    return '';
  }
  function termImage(value) {
    const key = normalize(value);
    if (TERM_IMAGES[key]) return TERM_IMAGES[key];
    const match = TERM_GROUPS.find(item => item.re.test(key));
    return match ? match.src : sceneFor(value);
  }
  function activeContext(button, spoken) {
    const isTerm = !!button.closest('.term-audio');
    if (isTerm) {
      const lessonArea = (document.getElementById('lessonTitle')?.textContent || '') + ' ' + (document.getElementById('lessonObjective')?.textContent || '');
      return { kind:'term', term:spoken, src:termImage(spoken) };
    }
    const grammar = !!button.closest('#c-grammar');
    const instruction = grammar || /^(instruction|in this grammar|grammar focus|remember:)/i.test(spoken.trim());
    const lessonArea = (document.getElementById('lessonTitle')?.textContent || '') + ' ' + (document.getElementById('lessonObjective')?.textContent || '');
    const sceneSrc = sceneFor(spoken) || sceneFor(lessonArea) || 'assets/bridge-navigation.jpg';
    return instruction ? { kind:'instructor', sceneSrc } : { kind:'scene', sceneSrc };
  }

  document.addEventListener('click', event => {
    const word = event.target.closest('[data-word]');
    if (word) window.oeaLastMeaningTerm = word.dataset.word || '';
    const button = event.target.closest('[data-speak]');
    if (!button) return;
    let spoken = '';
    try { spoken = decodeURIComponent(button.dataset.speak || ''); } catch (_) { spoken = button.dataset.speak || ''; }
    const context = activeContext(button, spoken);
    window.oeaVisualContext = context;
    window.oeaTermPlayback = context.kind === 'term';
  }, true);

  function addImage(node, term) {
    if (!node || node.querySelector('.oea-term-image')) return;
    const src = termImage(term);
    if (!src) return;
    const img = document.createElement('img');
    img.className = 'oea-term-image';
    img.src = src;
    img.alt = 'Maritime item: ' + term;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.style.cssText = 'display:block;width:100%;max-width:360px;max-height:180px;object-fit:contain;object-position:left center;margin:8px 0 2px;border-radius:8px;background:#e7eef1;';
    node.appendChild(img);
  }
  const meaningObserver = new MutationObserver(() => {
    const mainMeaning = document.getElementById('wordMeaning');
    const mainTerm = mainMeaning?.dataset?.term || window.oeaLastMeaningTerm || '';
    if (mainMeaning && !mainMeaning.classList.contains('hidden')) addImage(mainMeaning, mainTerm);
    document.querySelectorAll('.module-word-meaning').forEach(node => {
      const term = node.dataset.term || node.closest('.word')?.querySelector('[data-word]')?.dataset.word || '';
      addImage(node, term);
    });
  });
  meaningObserver.observe(document.documentElement, { childList:true, subtree:true, characterData:true });
  // A tapped vocabulary meaning is a temporary preview, not a sticky panel.
  // Close it automatically after the translation and matching image have been visible.
  let meaningHideTimer = 0;
  let activeMeaningBox = null;
  document.addEventListener('click', event => {
    const word = event.target.closest('[data-word]');
    if (!word) return;
    window.clearTimeout(meaningHideTimer);
    window.setTimeout(() => {
      const moduleCard = word.closest('#moduleVocab .word');
      const box = moduleCard?.querySelector('.module-word-meaning') || document.getElementById('wordMeaning');
      if (!box) return;
      if (activeMeaningBox && activeMeaningBox !== box) {
        activeMeaningBox.classList.add('hidden');
        activeMeaningBox.querySelectorAll('.oea-term-image').forEach(image => image.remove());
      }
      activeMeaningBox = box;
      meaningHideTimer = window.setTimeout(() => {
        box.classList.add('hidden');
        box.querySelectorAll('.oea-term-image').forEach(image => image.remove());
        if (activeMeaningBox === box) activeMeaningBox = null;
      }, 5500);
    }, 0);
  }, true);

  window.oeaTermImageFor = termImage;
})();