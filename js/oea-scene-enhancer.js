/* OFFSHORE ENGLISH ACADEMY — varied full-frame lesson scenes V25
   Reuses the existing speaking bubble. No second instructor or course-data changes. */
(() => {
  'use strict';
  if (window.OEASceneEnhancerInstalled) return;
  window.OEASceneEnhancerInstalled = true;

  const SCENES = [
    { id: 'chart-table', re: /chart table|chartroom|nautical chart|passage plan|chart correction|bearing|route planning|navigation|bridge watch|watchkeeping/i, src: 'assets/01_mesa_de_cartas.jpg' },
    { id: 'bow-controls', re: /bow control|forecastle control|foredeck station|bow station|anchor handling|windlass|forward mooring|bow thruster control/i, src: 'assets/02_controles_de_proa.jpg' },
    { id: 'dp-console', re: /dynamic positioning|\bdp\b|dp console|thruster allocation|position reference|consequence analysis|joystick|station keeping/i, src: 'assets/03_consola_dp.jpg' },
    { id: 'socaire', re: /socaire|mooring station|mooring operation|mooring line|bollard|fairlead|capstan|winch|heaving line|tugger/i, src: 'assets/04_socaire.jpg' },
    { id: 'deck', re: /deck operation|deck inspection|cargo|loading|discharg|crane|lifting|hose handling|lashing|rigging|worksite|permit to work/i, src: 'assets/05_cubierta.jpg' },
    { id: 'engine', re: /engine|machinery|generator|pump|compressor|valve|maintenance|lubricat|cooling|fuel|electrical|hydraulic|workshop/i, src: 'assets/06_departamento_de_maquinas.jpg' },
    { id: 'galley', re: /galley|kitchen|cook|catering|food hygiene|food preparation|cold room|provision|meal service/i, src: 'assets/07_cocina.jpg' },
    { id: 'general-monitor', re: /general communication|general instruction|general briefing|course objective|learning objective|grammar|vocabulary|pronunciation|interview|leadership|crew communication/i, src: 'assets/08_instruccion_general_monitor.jpg' }
  ];
  let lastPhrase = '';
  let lastSrc = '';
  let pendingClick = false;

  function getLessonText() {
    return [
      document.getElementById('lessonModule')?.textContent,
      document.getElementById('lessonTitle')?.textContent,
      document.getElementById('lessonObjective')?.textContent,
      document.querySelector('#lesson .content.active')?.textContent,
      document.querySelector('[data-lesson-title]')?.textContent,
      document.querySelector('main')?.textContent?.slice(0, 1800)
    ].filter(Boolean).join(' ').toLowerCase();
  }
  function getPhrase(bubble) {
    return (bubble.querySelector('span')?.textContent || bubble.textContent || '').trim().toLowerCase();
  }
  function addDisplayRules() {
    if (document.getElementById('oeaSceneDisplayRules')) return;
    const style = document.createElement('style');
    style.id = 'oeaSceneDisplayRules';
    style.textContent = `
      #oeaSpeakingBubble{position:fixed!important;inset:8px!important;width:auto!important;height:auto!important;max-width:none!important;max-height:none!important;box-sizing:border-box!important;z-index:999999!important;display:none!important;flex-direction:column!important;justify-content:center!important;align-items:center!important;gap:14px!important;padding:16px!important;overflow:auto!important;text-align:center!important;background:#102d43!important;border:2px solid #e6b85c!important;border-radius:18px!important}
      #oeaSpeakingBubble.show{display:flex!important}
      #oeaSpeakingBubble img{display:block!important;width:auto!important;height:auto!important;max-width:min(96%,900px)!important;max-height:64vh!important;min-width:0!important;min-height:0!important;flex:0 1 auto!important;object-fit:contain!important;object-position:center!important;background:#102d43!important;border-radius:12px!important;animation:none!important}
      #oeaSpeakingBubble b{font-size:14px!important}
      #oeaSpeakingBubble span{font-size:17px!important;line-height:1.5!important}
      @media(max-width:600px){#oeaSpeakingBubble img{max-width:98%!important;max-height:62vh!important}#oeaSpeakingBubble{padding:10px!important;gap:10px!important}}
    `;
    document.head.appendChild(style);
  }
  function chooseScene(lesson, phrase) {
    // Deterministic: the same phrase/lesson always resolves to the same subject image.
    const phraseMatch = SCENES.find(scene => scene.re.test(phrase));
    const lessonMatch = SCENES.find(scene => scene.re.test(lesson));
    return (phraseMatch || lessonMatch || SCENES.find(scene => scene.id === 'bridge'))?.src || 'assets/bridge-navigation.jpg';
  }
  function applyScene() {
    addDisplayRules();
    const bubble = document.getElementById('oeaSpeakingBubble');
    if (!bubble || !bubble.classList.contains('show')) return;
    const img = bubble.querySelector('img');
    if (!img) return;
    const phrase = getPhrase(bubble);
    if (!phrase) return;
    const visual = window.oeaVisualContext || {};
    if (visual.kind === 'term') {
      bubble.style.backgroundImage = '';
      img.onerror = () => { img.onerror = null; img.style.visibility = 'hidden'; };
      img.onload = () => { img.style.visibility = 'visible'; };
      if (visual.src) { if (img.getAttribute('src') !== visual.src) img.src = visual.src; img.style.display = 'block'; }
      else { img.removeAttribute('src'); img.style.display = 'none'; img.alt = 'No verified image available for this term'; }
      img.alt = visual.src ? ('Maritime vocabulary item: ' + (visual.term || phrase)) : 'No verified image available for this term';
      lastPhrase = phrase;
      pendingClick = false;
      return;
    }
    if (visual.kind === 'instructor') {
      const instructor = document.getElementById('oeaAssistantImage');
      if (instructor && img.getAttribute('src') !== instructor.getAttribute('src')) img.src = instructor.src;
      const lesson = getLessonText();
      const backdrop = visual.sceneSrc || chooseScene(lesson, phrase) || 'assets/bridge-navigation.jpg';
      bubble.style.backgroundImage = 'linear-gradient(rgba(7,24,39,.28),rgba(7,24,39,.58)),url("' + backdrop + '")';
      bubble.style.backgroundSize = 'cover';
      bubble.style.backgroundPosition = 'center';
      img.alt = 'Maritime English instructor teaching in the relevant shipboard area';
      lastPhrase = phrase;
      pendingClick = false;
      return;
    }
    bubble.style.backgroundImage = '';
    const lesson = getLessonText();
    const src = visual.sceneSrc || chooseScene(lesson, phrase) || 'assets/bridge-navigation.jpg';
    lastPhrase = phrase;
    pendingClick = false;
    if (!src) { img.removeAttribute('src'); img.style.display = 'none'; return; }
    img.style.display = 'block';
    if (src !== lastSrc || img.getAttribute('src') !== src) {
      lastSrc = src;
      img.onerror = () => { img.onerror = null; img.style.visibility = 'hidden'; };
      img.onload = () => { img.style.visibility = 'visible'; };
      img.src = src;
      img.alt = 'Maritime training scene matching the spoken dialogue or reading';
    }
  }
  const observer = new MutationObserver(() => applyScene());
  observer.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'], characterData: true });
  document.addEventListener('click', event => {
    if (event.target.closest('[data-speak]')) {
      pendingClick = true;
      requestAnimationFrame(applyScene);
      setTimeout(applyScene, 100);
      setTimeout(applyScene, 260);
    }
  }, true);
  window.addEventListener('pageshow', applyScene);
  applyScene();
})();
