/* OEA V4 — semantic visual routing for vocabulary and lesson audio.
   Exact term images take priority; fallback images are selected by maritime subject area.
   The original main branch is untouched. */
(() => {
  'use strict';
  if (window.OEAVisualMapperInstalled) return;
  window.OEAVisualMapperInstalled = true;

  const TERM_IMAGES = {
    'logbook':'assets/terms/logbook.svg','longbook':'assets/terms/logbook.svg',
    'bridge logbook':'assets/terms/logbook.svg','night order book':'assets/terms/logbook.svg','deck logbook':'assets/terms/logbook.svg',
    'crew':'assets/terms/crew.svg','crew complement':'assets/terms/crew.svg','crew member':'assets/terms/crew.svg',
    'crew list':'assets/terms/crew.svg','crew rank':'assets/terms/crew.svg',
    'bollard':'assets/terms/bollard.svg','mooring bollard':'assets/terms/bollard.svg',
    'report':'assets/terms/document.svg','checklist':'assets/terms/document.svg','permit':'assets/terms/document.svg',
    'certificate':'assets/terms/document.svg','manifest':'assets/terms/document.svg','invoice':'assets/terms/document.svg',
    'packing list':'assets/terms/document.svg','delivery note':'assets/terms/document.svg',
    'work completion certificate':'assets/terms/document.svg','inspection report':'assets/terms/document.svg',
    'station bill':'assets/terms/document.svg','goods received note (grn)':'assets/terms/document.svg'
  };

  const TERM_GROUPS = [
    { re:/\b(logbook|night order book|record book)\b/i, src:'assets/terms/logbook.svg' },
    { re:/\b(crew|crew member|crew complement|crew list|personnel|team|department assignment|rank insignia|chain of command|reporting line|work party|supervisor|task allocation|designated work leader|installation manager)\b/i, src:'assets/terms/crew.svg' },
    { re:/\b(bollard|mooring bollard)\b/i, src:'assets/terms/bollard.svg' },
    { re:/\b(report|checklist|permit|certificate|manifest|invoice|packing list|delivery note|goods received note|document|form|record|minutes|agenda|requisition|purchase order|order book|datasheet|submittal|quotation|budget approval|shipment reference|customs clearance|dispatch advice|consignment|delivery schedule|warehouse release|inventory|transport arrangement|action owner|decision log|follow up deadline|acknowledgement|freight forwarder|delivery discrepancy|tracking|lead time|stock level|email|subject line|carbon copy|supporting documentation|technical specification|technical report)\b/i, src:'assets/terms/document.svg' },
    { re:/\b(radar|ecdis|ais|navigation display|rudder angle indicator|engine telegraph|compass|heading|course|passage plan|lookout|gnss|arpa|cpa|tcpa|under keel clearance|traffic separation|fairway|pilot boarding|blind pilotage|speed over ground|set and drift|cross track error|parallel indexing|sound signal)\b/i, src:'assets/module-photos/10_radar-ecdis.jpg' },
    { re:/\b(vhf|radio|gmdss|handset|call sign|working channel|pa system|loudspeaker|public address|all stations call|announcement|pa amplifier|override switch|read back|closed loop response)\b/i, src:'assets/radio-vhf.jpg' },
    { re:/\b(pump|generator|engine|valve|compressor|hydraulic|actuator|filter|bearing|shaft|machinery|pressure gauge|seal kit|flange gasket|test bench|pressure test|isolation tag|lockout device|function test|spare part|manufacturer part|critical spare|repair scope|component traceability|return to service|pressure decay|relief pressure|vibration reading|test instrument|piston rod|burst protection|power management|bus tie breaker|blackout recovery|redundancy group|cooling water|electrical|damaged insulation|backup circuit|intermittent fault|signal loss|defective repeater)\b/i, src:'assets/engine-room.jpg' },
    { re:/\b(deck|hose|winch|crane|cargo|anchor|manifold|lifting|banksman|hand signal|tool tether|pinch point|handrail|shackle|hook latch|boom angle|tag line|lashing|turnbuckle|dunnage|suspended load|load distribution|load cell|hoisting speed|securing point|friction mat|master link|bow shackle|twistlock|mooring|exclusion zone|approach corridor|standby area|stand off distance|manoeuvring clearance|offloading sequence|supply base|cargo clearance)\b/i, src:'assets/deck-cargo.jpg' },
    { re:/\b(lifeboat|lifejacket|fire|firefighting|muster|alarm|emergency|safety|harness|hard hat|helmet|protective gloves|eye protection|safety footwear|risk|hazard|stop work|manual handling|pre job briefing|toolbox|worksite|restricted access|deficient lighting|barricade|watertight door|flooding|man overboard|lifebuoy|recovery sling|first aid|medical|injury|stretcher|casualty|spill response|oil containment|drain cover|smoke affected|evacuation|assembly station|roll call|abandon ship|shelter area|passenger briefing|mobility assistance|line of fire|dropped object)\b/i, src:'assets/safety-emergency.jpg' },
    { re:/\b(dynamic positioning|dp|thruster|position reference|joystick|taut wire|hydroacoustic|laser reference|motion reference|consequence analysis|footprint plot|reference rejection|drift off|drive off|offset limit|thrust loss|thrust allocation|station keeping|uncommanded thrust|control command mismatch|pitch feedback|environmental force imbalance)\b/i, src:'assets/dp-operations.jpg' },
    { re:/\b(platform|rig|offshore installation|wellhead|subsea|personnel transfer|500 metre zone|weather operating window|sea state|wind gust|wave period|current direction|visibility restriction|weather observation|swell direction|barometric tendency|holding position|transfer readiness|transfer postponement|standby position)\b/i, src:'assets/offshore-platform.jpg' }
  ];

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
      return { kind:'term', term:spoken, src:termImage(spoken) || sceneFor(lessonArea) || 'assets/technical-explanation.jpg' };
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