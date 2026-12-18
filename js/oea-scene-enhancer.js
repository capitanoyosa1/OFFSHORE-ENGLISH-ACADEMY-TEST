/* OFFSHORE ENGLISH ACADEMY — Listen-only visual presenter
   The visual mapper selects one of the eight instructor images for non-term audio,
   or the exact vocabulary image for a term. Nothing is shown before Listen. */
(() => {
  'use strict';
  if (window.OEASceneEnhancerInstalled) return;
  window.OEASceneEnhancerInstalled = true;

  function addDisplayRules() {
    if (document.getElementById('oeaSceneDisplayRules')) return;
    const style = document.createElement('style');
    style.id = 'oeaSceneDisplayRules';
    style.textContent = `
      #oeaSpeakingBubble{position:fixed!important;inset:8px!important;width:auto!important;height:auto!important;max-width:none!important;max-height:none!important;box-sizing:border-box!important;z-index:999999!important;display:none!important;flex-direction:column!important;justify-content:center!important;align-items:center!important;gap:14px!important;padding:16px!important;overflow:auto!important;text-align:center!important;background:#102d43!important;border:2px solid #e6b85c!important;border-radius:18px!important}
      #oeaSpeakingBubble.show{display:flex!important}
      #oeaSpeakingBubble img{display:block!important;width:auto!important;height:auto!important;max-width:min(96%,900px)!important;max-height:64vh!important;min-width:0!important;min-height:0!important;flex:0 1 auto!important;object-fit:contain!important;object-position:center!important;background:#102d43!important;border-radius:12px!important}
      #oeaSpeakingBubble b{font-size:14px!important}
      #oeaSpeakingBubble span{font-size:17px!important;line-height:1.5!important}
      @media(max-width:600px){#oeaSpeakingBubble img{max-width:98%!important;max-height:62vh!important}#oeaSpeakingBubble{padding:10px!important;gap:10px!important}}
    `;
    document.head.appendChild(style);
  }

  function applyListenVisual() {
    const bubble = document.getElementById('oeaSpeakingBubble');
    if (!bubble || !bubble.classList.contains('show')) return;
    addDisplayRules();
    const img = bubble.querySelector('img');
    if (!img) return;
    const visual = window.oeaVisualContext || {};
    const isTerm = visual.kind === 'term';
    const src = isTerm ? visual.src : visual.sceneSrc;
    bubble.style.backgroundImage = 'none';
    img.style.display = src ? 'block' : 'none';
    img.style.visibility = 'visible';
    img.onerror = () => { img.style.visibility = 'hidden'; };
    img.onload = () => { img.style.visibility = 'visible'; };
    if (src && img.getAttribute('src') !== src) img.src = src;
    if (!src) img.removeAttribute('src');
    img.alt = isTerm
      ? ('Exact maritime vocabulary image: ' + (visual.term || 'technical term'))
      : 'Maritime English instructor selected for this instruction, question or explanation';
  }

  const observer = new MutationObserver(applyListenVisual);
  observer.observe(document.documentElement, {
    childList:true,
    subtree:true,
    attributes:true,
    attributeFilter:['class']
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('[data-speak]')) return;
    requestAnimationFrame(applyListenVisual);
    setTimeout(applyListenVisual, 80);
    setTimeout(applyListenVisual, 220);
  }, true);
  window.addEventListener('pageshow', applyListenVisual);
})();
