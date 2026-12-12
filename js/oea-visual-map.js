/* OEA V4 — semantic visual routing for vocabulary and lesson audio.
   Specific term images take priority over lesson scenes. The original main branch is untouched. */
(() => {
  'use strict';
  if (window.OEAVisualMapperInstalled) return;
  window.OEAVisualMapperInstalled = true;

  const TERM_IMAGES = {
    'logbook':'assets/terms/logbook.svg',
    'longbook':'assets/terms/logbook.svg',
    'bridge logbook':'assets/terms/logbook.svg',
    'night order book':'assets/terms/logbook.svg',
    'deck logbook':'assets/terms/logbook.svg',
    'crew':'assets/terms/crew.svg',
    'crew complement':'assets/terms/crew.svg',
    'crew member':'assets/terms/crew.svg',
    'crew list':'assets/terms/crew.svg',
    'crew rank':'assets/terms/crew.svg',
    'bollard':'assets/terms/bollard.svg',
    'mooring bollard':'assets/terms/bollard.svg',
    'report':'assets/terms/document.svg',
    'checklist':'assets/terms/document.svg',
    'permit':'assets/terms/document.svg',
    'certificate':'assets/terms/document.svg',
    'manifest':'assets/terms/document.svg',
    'invoice':'assets/terms/document.svg',
    'packing list':'assets/terms/document.svg',
    'delivery note':'assets/terms/document.svg',
    'work completion certificate':'assets/terms/document.svg',
    'inspection report':'assets/terms/document.svg',
    'station bill':'assets/terms/document.svg'
  };

  const TERM_GROUPS = [
    { re:/\b(logbook|night order book|record book)\b/i, src:'assets/terms/logbook.svg' },
    { re:/\b(crew|crew member|crew complement|crew list|personnel|team)\b/i, src:'assets/terms/crew.svg' },
    { re:/\b(bollard|mooring bollard)\b/i, src:'assets/terms/bollard.svg' },
    { re:/\b(report|checklist|permit|certificate|manifest|invoice|packing list|delivery note|goods received note|work completion certificate|inspection report|station bill|document|form|record|minutes|agenda|requisition|purchase order|order book|datasheet|submittal)\b/i, src:'assets/terms/document.svg' },
    { re:/\b(radar|ecdis|ais|navigation display)\b/i, src:'assets/module-photos/10_radar-ecdis.jpg' },
    { re:/\b(vhf|radio|gmdss|handset|call sign|working channel)\b/i, src:'assets/radio-vhf.jpg' },
    { re:/\b(pump|generator|engine|valve|compressor|hydraulic|actuator|filter|bearing|shaft|machinery)\b/i, src:'assets/engine-room.jpg' },
    { re:/\b(deck|hose|winch|crane|cargo|mooring|anchor|manifold|lifting|banksman)\b/i, src:'assets/deck-cargo.jpg' },
    { re:/\b(lifeboat|lifejacket|fire|firefighting|muster|alarm|emergency|safety|harness|helmet)\b/i, src:'assets/safety-emergency.jpg' },
    { re:/\b(dynamic positioning|dp|thruster|position reference|joystick)\b/i, src:'assets/dp-operations.jpg' },
    { re:/\b(platform|rig|offshore installation|wellhead|subsea|personnel transfer)\b/i, src:'assets/offshore-platform.jpg' },
    { re:/\b(bridge|navigation|watchkeeping|passage plan|compass|heading|course|position)\b/i, src:'assets/bridge-navigation.jpg' }
  ];

  function normalize(value) {
    return String(value || '').toLowerCase().replace(/[’']/g,"'").replace(/[^a-z0-9]+/g,' ').trim().replace(/\s+/g,' ');
  }
  function termImage(value) {
    const key = normalize(value);
    if (TERM_IMAGES[key]) return TERM_IMAGES[key];
    const match = TERM_GROUPS.find(item => item.re.test(key));
    return match ? match.src : '';
  }
  function lessonScene(value) {
    const text = normalize(value);
    if (/engine|machinery|pump|generator|valve|maintenance|hydraulic|electrical/.test(text)) return 'assets/engine-room.jpg';
    if (/platform|offshore|rig|installation|personnel transfer/.test(text)) return 'assets/offshore-platform.jpg';
    if (/deck|cargo|crane|mooring|inspection|lifting|secur|hose|bollard/.test(text)) return 'assets/deck-cargo.jpg';
    if (/radio|vhf|gmdss|communication|call sign/.test(text)) return 'assets/radio-vhf.jpg';
    if (/radar|navigation|bridge|watch|passage plan|heading|collision/.test(text)) return 'assets/bridge-navigation.jpg';
    if (/safety|fire|emergency|muster|lifeboat|risk|hazard/.test(text)) return 'assets/safety-emergency.jpg';
    if (/dynamic positioning|dp|thruster/.test(text)) return 'assets/dp-operations.jpg';
    return 'assets/bridge-navigation.jpg';
  }
  function activeContext(button, spoken) {
    const parent = button.closest('#c-grammar');
    const isTerm = !!button.closest('.term-audio');
    if (isTerm) {
      const src = termImage(spoken);
      return { kind:'term', term:spoken, src:src || lessonScene(spoken) };
    }
    const instruction = !!parent || /^(instruction|in this grammar|grammar focus|remember:)/i.test(spoken.trim());
    const sceneSrc = lessonScene(
      (document.getElementById('lessonTitle')?.textContent || '') + ' ' +
      (document.getElementById('lessonObjective')?.textContent || '') + ' ' + spoken
    );
    if (instruction) return { kind:'instructor', sceneSrc };
    return { kind:'scene', sceneSrc };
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
  window.oeaTermImageFor = termImage;
})();