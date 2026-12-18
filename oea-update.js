/* OEA add-on patch — keep existing cover image unchanged.
   Load AFTER the main inline script and BEFORE assessment-engine.js. */
(() => {
'use strict';
const $ = s => document.querySelector(s);
const PARTS_KEY = 'oea_ship_parts_v1';
const ORIGINAL_COVER = 'assets/cover-ship.jpg'; // deliberately not modified
const getParts = () => { try { const value=JSON.parse(localStorage.getItem(PARTS_KEY)||'[]'); return Array.isArray(value)?[...new Set(value.filter(x=>Number.isInteger(x)&&x>=0&&x<16))].sort((x,y)=>x-y):[]; } catch(_) { return []; } };
const setParts = a => { try { const clean=Array.isArray(a)?[...new Set(a.filter(x=>Number.isInteger(x)&&x>=0&&x<16))].sort((x,y)=>x-y):[]; localStorage.setItem(PARTS_KEY,JSON.stringify(clean)); return true; } catch(_) { return false; } };
const allLessonsDone = idx => {
  const d = typeof done === 'function' ? done() : {};
  const mod = COURSE_MODULES[idx];
  return !!mod && mod.lessons.every(l => d[idx+'-'+l.id] === true);
};
const unlocked = idx => idx===0 || Array.from({length:idx},(_,i)=>i).every(allLessonsDone);
const partNames = ['Keel','Hull','Main deck','Superstructure','Bridge','Mast','Navigation array','VHF antennas','Cargo deck','Crane','Deck equipment','Thrusters','Safety systems','Offshore equipment','Final fittings','Completed vessel'];
const rankLevels = ['Third Officer Deck · Level 1','Third Officer Deck · Level 2','Third Officer Deck · Level 3','Second Officer Deck · Level 1','Second Officer Deck · Level 2','Second Officer Deck · Level 3','Chief Officer Deck · Level 1','Chief Officer Deck · Level 2','Chief Officer Deck · Level 3','Master · Level 1','Master · Level 2','Master · Level 3','DP Operator · Level 1','DP Operator · Level 2','DP Operator · Level 3','Senior DP · Level 1','Senior DP · Level 2','Senior DP · Level 3','Master DP · Level 1','Master DP · Level 2','Master DP · Level 3'];
const RANK_POINTS = 200;

function addCSS(){
 if($('#oeaPatchStyles')) return;
 const st=document.createElement('style'); st.id='oeaPatchStyles';
 st.textContent=`
 .notice{color:#203647!important}.notice b,.notice strong{color:#142d40!important}
 .tap-word{display:inline-block;cursor:pointer;padding:1px 2px;border-bottom:2px dotted #147ca2;border-radius:3px;touch-action:manipulation}
 .tap-word:active,.tap-word:focus{background:#ffedb5;outline:2px solid #2583a5}
 .word-meaning{position:sticky;top:58px;z-index:4;box-shadow:0 4px 14px #0015;font-size:15px!important}
 .section-translation .translated-text{white-space:normal!important;line-height:1.65!important}
 .section-translation .translated-text p{margin:0 0 12px;padding:9px 11px;background:#fff;border-left:3px solid #d29a27;border-radius:6px}
 .oea-assistant{display:flex;gap:12px;align-items:center;background:#102d43;color:white;border:1px solid #42657b;border-radius:12px;padding:9px;margin:10px 0}
 .oea-assistant img{width:112px;height:132px;object-fit:contain;object-position:center bottom;border-radius:8px;background:#102d43}
 .oea-speaking-bubble{display:none;position:fixed;right:12px;bottom:14px;z-index:30;width:min(340px,calc(100vw - 24px));background:#102d43;color:#fff;border:1px solid #66879a;border-radius:12px;padding:9px;box-shadow:0 8px 28px #0018;gap:9px;align-items:center}
 .oea-speaking-bubble.show{display:flex}
 .oea-speaking-bubble img{width:112px;height:132px;max-height:30vh;flex:0 0 112px;object-fit:contain;object-position:center;background:transparent;border-radius:7px}
 .oea-speaking-bubble span{display:block;font-size:12px;line-height:1.4;max-height:84px;overflow:auto}
 .oea-speaking-bubble b{display:block;color:#e6b85c;font-size:10px;letter-spacing:.5px;margin-bottom:4px}
 .oea-speaking-bubble.term-mode{border-color:#e6b85c}
 @media(max-width:420px){.oea-speaking-bubble{right:8px;bottom:8px;width:calc(100vw - 16px)}.oea-speaking-bubble img{width:96px;height:112px;max-height:28vh;flex-basis:96px}}
 .oea-assistant b{display:block;color:#e6b85c;font-size:11px;letter-spacing:.7px}
 .oea-assistant span{display:block;font-weight:800;margin:5px 0}
 .oea-assistant small{display:block;color:#c6d9e4;line-height:1.4}
 .oea-exit-row{display:flex;justify-content:flex-end;margin:8px 0}
 .oea-exit{background:#a72a2a!important;border:1px solid #ef9b9b!important;color:white!important}


 .oea-session-quick-button{position:fixed;left:12px;bottom:14px;z-index:99990;background:#183d56;color:#fff;border:1px solid #7895a8;border-radius:999px;padding:9px 13px;font-weight:900;box-shadow:0 4px 14px #0018;cursor:pointer}
 .oea-session-panel{position:fixed;left:10px;bottom:62px;z-index:99991;width:min(330px,calc(100vw - 20px));background:#102d43;color:#fff;border:1px solid #55758a;border-radius:14px;padding:12px;box-shadow:0 8px 24px #001a}
 .oea-session-panel.hidden{display:none!important}
 .oea-session-head{display:flex;justify-content:space-between;align-items:center;color:#e6b85c}
 .oea-session-head button{background:#183d56;color:#fff;border:1px solid #66879a;border-radius:7px;padding:5px 9px}
 .oea-session-panel p,.oea-session-panel small{font-size:12px;color:#c6d9e4;line-height:1.45}
 .oea-session-actions{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:10px 0}
 .oea-session-actions button,.oea-session-restart{background:#e6b85c;color:#102131;border:0;border-radius:8px;padding:9px 5px;font-size:11px;font-weight:900}
 .oea-session-panel label{display:block;font-size:12px;margin:8px 0 4px}
 .oea-session-panel select{width:100%;padding:9px;border-radius:7px;background:#fff;color:#142536}
 .oea-session-restart{width:100%;margin:8px 0}
 .oea-session-notice{position:fixed;left:50%;bottom:68px;transform:translateX(-50%);z-index:100000;background:#102d43;color:#fff;border:1px solid #e6b85c;border-radius:9px;padding:10px 13px;max-width:90vw;font-size:12px;opacity:0;pointer-events:none;transition:opacity .15s}
 .oea-session-notice.show{opacity:1}
 #oeaPauseCover{position:fixed;inset:0;z-index:100001;background:#061321ee;display:flex;align-items:center;justify-content:center;padding:18px}
 #oeaPauseCover section{background:#102d43;color:#fff;border:1px solid #e6b85c;border-radius:14px;padding:22px;text-align:center;max-width:340px}
 #oeaPauseCover h2{color:#e6b85c}
 #oeaPauseCover button{background:#e6b85c;color:#102131;border:0;border-radius:8px;padding:12px;font-weight:900}
 .oea-ship-quick-button{position:fixed;right:12px;top:76px;z-index:99990;background:#e6b85c;color:#102131;border:2px solid #f5d48d;border-radius:999px;padding:9px 13px;font-weight:900;box-shadow:0 4px 14px #0018;cursor:pointer}
 .oea-ship-quick-overlay{position:fixed;inset:0;z-index:99995;background:#03101ddd;display:flex;align-items:center;justify-content:center;padding:12px}
 .oea-ship-quick-overlay.hidden{display:none!important}
 .oea-ship-quick-card{width:min(760px,100%);max-height:92vh;overflow:auto;background:#102d43;color:#fff;border:1px solid #55758a;border-radius:16px;padding:14px}
 .oea-ship-quick-head{display:flex;justify-content:space-between;align-items:center;gap:10px}
 .oea-ship-quick-head h2{font-size:16px;color:#e6b85c;margin:0}
 .oea-ship-quick-head button{background:#183d56;color:white;border:1px solid #66879a;border-radius:8px;padding:8px 12px}
 .oea-ship-quick-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin:12px 0}
 .oea-ship-quick-stats>div{background:#183d56;border:1px solid #355c73;border-radius:9px;padding:9px}
 .oea-ship-quick-stats small{display:block;color:#c6d9e4;font-size:10px}
 .oea-ship-quick-stats b{display:block;color:#f5d48d;font-size:18px;margin-top:3px}
 .oea-ship-quick-vessel{background:#0a2133;border-radius:10px;padding:10px}
 .oea-ship-quick-vessel p,.oea-ship-quick-rank p{font-size:12px;color:#c6d9e4}
 .oea-ship-quick-rank,.oea-ship-quick-modules{margin-top:12px;background:#183d56;border-radius:10px;padding:11px}
 .oea-ship-quick-rank h3,.oea-ship-quick-modules h3{color:#e6b85c;margin:0 0 7px;font-size:14px}
 .oea-ship-quick-earned{display:flex;flex-wrap:wrap;gap:6px;margin-top:7px}.oea-ship-quick-earned span{background:#0a2133;border:1px solid #55758a;border-radius:20px;padding:5px 8px;font-size:10px;color:#f5d48d}
 .oea-ship-quick-modules>div{display:grid;grid-template-columns:1fr auto;gap:5px;margin:8px 0;font-size:11px}
 .oea-ship-quick-modules i{grid-column:1/-1;height:5px;background:#294354;border-radius:8px;overflow:hidden}
 .oea-ship-quick-modules em{display:block;height:100%;background:#e6b85c}
 @media(max-width:520px){.oea-ship-quick-button{top:auto;bottom:14px;right:10px}.oea-ship-quick-stats{grid-template-columns:repeat(2,minmax(0,1fr))}}
 .oea-ship-panel{background:#102d43;border:1px solid #355c73;border-radius:14px;padding:14px;margin:14px 0;color:#fff}
 .oea-ship-panel h3{margin:0 0 5px;color:#e6b85c}
 .oea-ship-svg{width:100%;height:auto;display:block;max-height:190px}
 .oea-part{fill:#e6b85c;opacity:.15;stroke:#f5d48d;stroke-width:1.4}
 .oea-part.on{opacity:1}
 .oea-ship-progress{height:9px;background:#294354;border-radius:12px;overflow:hidden;margin:8px 0}
 .oea-ship-progress i{display:block;height:100%;background:#e6b85c}
 .oea-locked{opacity:.55;filter:grayscale(.8);cursor:not-allowed!important;position:relative}
 .oea-lock-note{display:block;color:#f2c66e;font-size:11px;margin-top:5px}
 .oea-module-state{display:inline-block;margin-top:5px;font-size:11px;color:#f2c66e}
 @media(max-width:420px){.oea-assistant img{width:88px;height:88px}}
 `;
 document.head.appendChild(st);
}
function shipMarkup(){
 const shapes = [
  '<path d="M240 49 L263 49 L263 54 L240 54 Z"/>',
  '<path d="M57 120 L286 120 L285 145 L58 145 Z"/>',
  '<path d="M82 105 L257 105 L286 120 L57 120 Z"/>',
  '<path d="M220 69 L275 69 L275 105 L220 105 Z"/>',
  '<path d="M235 43 L268 43 L268 69 L235 69 Z"/>',
  '<path d="M247 15 L252 15 L252 43 L247 43 Z"/>',
  '<path d="M229 57 L236 57 L236 63 L229 63 Z"/>',
  '<path d="M270 25 L275 25 L275 50 L270 50 Z"/>',
  '<path d="M92 91 L127 91 L127 105 L92 105 Z"/>',
  '<path d="M140 79 L147 79 L165 104 L158 104 Z"/>',
  '<path d="M151 96 L183 96 L183 105 L151 105 Z"/>',
  '<path d="M65 159 L90 159 L85 166 L70 166 Z"/>',
  '<path d="M184 83 L202 83 L202 105 L184 105 Z"/>',
  '<path d="M278 93 L291 93 L291 105 L278 105 Z"/>',
  '<path d="M99 80 L116 80 L116 91 L99 91 Z"/>',
  '<path d="M36 132 L58 146 L285 146 L316 132 L302 159 L76 159 Z"/>'
 ];
 return `<svg class="oea-ship-svg" viewBox="0 0 350 180" role="img" aria-label="Barco que se construye con 16 piezas">${shapes.map((s,i)=>s.replace('<path','<path id="oeaPart'+i+'" class="oea-part"')).join('')}<path d="M20 169 Q75 160 120 169 T220 169 T330 169" fill="none" stroke="#6bb6d0" stroke-width="3"/><path d="M25 176 Q80 168 135 176 T245 176 T330 176" fill="none" stroke="#6bb6d0" stroke-width="2" opacity=".55"/></svg>`;
}
function rankState(){
 const points=Math.max(0,Number(stats().points)||0);
 const unlockedCount=Math.min(rankLevels.length,Math.floor(points/RANK_POINTS));
 const currentIndex=Math.max(0,unlockedCount-1);
 const current=unlockedCount===0?'Candidate · Unranked':rankLevels[currentIndex];
 const next=rankLevels[unlockedCount]||null;
 const progress=unlockedCount>=rankLevels.length?100:Math.min(100,(points-unlockedCount*RANK_POINTS)/RANK_POINTS*100);
 return {points,unlockedCount,current,next,progress};
}
function rankMarkup(){
 const r=rankState();
 return `<div class="oea-rank-panel" id="oeaRankPanel"><h3>CAREER RANK & ACHIEVEMENTS</h3><span class="muted">Ranks are earned through study points; course modules still unlock only in sequence.</span><span class="oea-rank-current">${r.current}</span><div class="oea-ship-progress"><i id="oeaRankProgress" style="width:${r.progress}%"></i></div><b id="oeaRankPoints">${r.points} / ${r.unlockedCount>=rankLevels.length?'MAX':(r.unlockedCount+1)*RANK_POINTS} points</b><p class="muted" id="oeaNextRank">${r.next?'Next achievement: '+r.next:'All career ranks unlocked.'}</p><div class="oea-rank-badges">${rankLevels.map((name,i)=>i<r.unlockedCount?`<span class="oea-rank-badge">${name}</span>`:`<span class="oea-rank-locked">${name}</span>`).join('')}</div></div>`;
}
function updateRank(){
 const panel=$('#oeaRankPanel');if(!panel)return;const r=rankState();
 panel.querySelector('.oea-rank-current').textContent=r.current;
 const bar=$('#oeaRankProgress');if(bar)bar.style.width=r.progress+'%';
 const points=$('#oeaRankPoints');if(points)points.textContent=r.points+' / '+(r.unlockedCount>=rankLevels.length?'MAX':(r.unlockedCount+1)*RANK_POINTS)+' points';
 const next=$('#oeaNextRank');if(next)next.textContent=r.next?'Next achievement: '+r.next:'All career ranks unlocked.';
 panel.querySelectorAll('.oea-rank-badge,.oea-rank-locked').forEach((el,i)=>{const on=i<r.unlockedCount;el.className=on?'oea-rank-badge':'oea-rank-locked';});
}
function renderShip(){
 const home=$('#home'); if(!home||$('#oeaShipPanel')) return;
 const parts=getParts();
 const panel=document.createElement('section');panel.id='oeaShipPanel';panel.className='oea-ship-panel';
 panel.innerHTML=`<h3>BUILD YOUR OFFSHORE VESSEL</h3><p class="muted">Complete each module to earn one ship component. English learning comes first.</p>${shipMarkup()}<div class="oea-ship-progress"><i style="width:${parts.length/16*100}%"></i></div><b id="oeaShipCount">${parts.length}/16 components earned</b>${rankMarkup()}<p class="muted" id="oeaShipNext">${parts.length===16?'Your vessel is complete. All 16 modules finished!':parts.length?`Next component: ${partNames[parts.length]}`:'Start Module 01 to begin building your vessel.'}</p>`;
 const training=home.querySelector('h2'); if(training) training.parentNode.insertBefore(panel,training);
}
function updateShip(){
 const panel=$('#oeaShipPanel');if(!panel)return;
 const parts=getParts(),n=parts.length;
 panel.querySelectorAll('.oea-part').forEach((p,i)=>p.classList.toggle('on',parts.includes(i)));
 const bar=panel.querySelector('.oea-ship-progress i');if(bar)bar.style.width=(n/16*100)+'%';
 const b=$('#oeaShipCount');if(b)b.textContent=n+'/16 components earned';
 updateRank();
 const p=$('#oeaShipNext');if(p)p.textContent=n===16?'Your vessel is complete. All 16 modules finished!':n?`Next component: ${partNames[n]}`:'Start Module 01 to begin building your vessel.';
}
function awardParts(){
 const d=done(),parts=getParts();let changed=false;
 COURSE_MODULES.forEach((m,i)=>{
  if(unlocked(i)&&m.lessons.every(l=>d[i+'-'+l.id]===true)&&!parts.includes(i)){parts.push(i);changed=true;}
 });
 if(changed&&!setParts(parts)){window.showStorageWarning?.('Lesson completion is saved, but the ship component could not be saved. Free device storage and reopen the home screen to retry.');}
 updateShip();
}
function addAssistant(){
  // Old instructor artwork stays disabled; audio uses a clean area-scene panel instead.
  $('#oeaAssistant')?.remove();
}
window.oeaTermPlayback=false;
window.oeaShowSpeakingBubble=function(text,termMode){
  let bubble=document.getElementById('oeaSpeakingBubble');
  if(!bubble){
    bubble=document.createElement('div');bubble.id='oeaSpeakingBubble';bubble.className='oea-speaking-bubble';
    const img=document.createElement('img');img.alt='Maritime training scene';
    const copy=document.createElement('div');copy.className='oea-speaking-copy';
    const heading=document.createElement('b');heading.textContent='MARITIME ENGLISH · LISTENING';
    const spoken=document.createElement('span');spoken.setAttribute('aria-live','polite');
    copy.append(heading,spoken);bubble.append(img,copy);document.body.appendChild(bubble);
  }
  const spoken=bubble.querySelector('span');if(spoken)spoken.textContent=String(text||'');
  bubble.classList.toggle('term-mode',!!termMode);bubble.classList.add('show');
  window.oeaTermPlayback=!!termMode;
};
window.oeaHideSpeakingBubble=function(){const bubble=document.getElementById('oeaSpeakingBubble');if(bubble)bubble.classList.remove('show');window.oeaTermPlayback=false;};
function updateAssistant(){
  $('#oeaAssistant')?.remove();
  window.oeaHideSpeakingBubble?.();
}
function setAssistantSpeaking(termMode){
  window.oeaTermPlayback=!!termMode;
}
function installModuleLocks(){
 if(typeof window.modules!=='function'||window.modules.__oeaLocked)return;
 const original=window.modules;
 const wrapped=function(){
  const d=done();
  $('#moduleGrid').innerHTML=COURSE_MODULES.map((m,i)=>{
   const n=m.lessons.filter(l=>d[i+'-'+l.id]===true).length,ok=unlocked(i);
   const complete=n===m.lessons.length;
   return `<button class="card ${ok?'':'oea-locked'}" data-m="${i}" ${ok?'':'disabled'}><img class="module-photo" src="${MODULE_PHOTOS[i]}" alt="${escapeHTML(m.title)}" loading="lazy" decoding="async"><b>MODULE ${String(i+1).padStart(2,'0')}</b><strong>${escapeHTML(m.title)}</strong><span class="muted">${n}/8 lessons completed</span><div class="progress"><span style="width:${n/8*100}%"></span></div><span class="oea-module-state">${complete?'✓ MODULE COMPLETE':ok?'UNLOCKED':'🔒 Complete the previous module to unlock'}</span></button>`;
  }).join('');
 };
 wrapped.__oeaLocked=true;window.modules=wrapped;
}
function installLessonLock(){
 if(typeof window.lessons!=='function'||window.lessons.__oeaLocked)return;
 const original=window.lessons;
 const wrapped=function(){
  if(!unlocked(mi)){alert('This module is locked. Complete all eight lessons in the previous module first.');show('modules');return;}
  original.apply(this,arguments);
  const mod=COURSE_MODULES[mi],d=typeof done==='function'?done():{},list=$('#lessonList');
  if(!mod||!list)return;
  [...list.querySelectorAll('[data-l]')].forEach((button,index)=>{
   const previous=mod.lessons[index-1],isUnlocked=index===0||!!previous&&d[mi+'-'+previous.id]===true;
   if(!isUnlocked){button.disabled=true;button.setAttribute('aria-disabled','true');button.title='Complete the previous lesson to unlock this one.';button.classList.add('oea-locked');if(!button.textContent.includes('🔒'))button.textContent+=' 🔒';}
   else{button.disabled=false;button.removeAttribute('aria-disabled');button.removeAttribute('title');button.classList.remove('oea-locked');}
  });
 };
 wrapped.__oeaLocked=true;window.lessons=wrapped;
}
function installExamExit(){
 const exam=$('#examContent');
 if(!exam||!exam.children.length||exam.dataset.oeaExit==='1')return;
 exam.dataset.oeaExit='1';
 const row=document.createElement('div');row.className='oea-exit-row';
 row.innerHTML='<button type="button" class="action oea-exit" id="oeaExitExam">SAVE & EXIT EXAM</button>';
 exam.insertBefore(row,exam.firstChild);
}
function exitExam(){
 if(typeof saveCurrentCheckpoint==='function'&&!saveCurrentCheckpoint(false)){if(!confirm('The exam could not be saved on this device. Exit and discard this attempt anyway?'))return;}else if(!confirm('Your unfinished exam answers will be saved on this device. You can continue this same attempt later. Exit the exam now?'))return;
 const exam=$('#examContent');if(exam){exam.replaceChildren();delete exam.dataset.oeaExit;}
 // Clear the private lexical exam data as well as the legacy window property.
 if(typeof currentExamData!=='undefined')currentExamData=null;
 window.currentExamData=null;
 if(typeof examMode!=='undefined')examMode=false;
 $('#tabs')?.classList.remove('hidden');
 $('.translation-tools')?.classList.remove('hidden');
 $('.audio-tools')?.classList.remove('hidden');
 $('#completionPanel')?.classList.remove('hidden');
 document.querySelectorAll('#lesson .content').forEach(x=>x.classList.toggle('active',x.id==='c-vocab'));
 document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x.dataset.tab==='vocab'));
 $('#wordMeaning')?.classList.add('hidden');
 if(typeof stopOeaAudio==='function')stopOeaAudio();
 updateAssistant('Exam attempt discarded. Return to study, then start a fresh exam.');
 window.scrollTo(0,0);
}
function installTranslationParagraphs(){
 if(typeof window.translateSection!=='function'||window.translateSection.__oeaParagraphs)return;
 const original=window.translateSection;
 const wrapped=async function(panel,output,status,button){
  const key='m'+mi+'-l'+li+'-'+panel.id;
  let cache={};try{cache=JSON.parse(localStorage.getItem('oea_translation_cache_v1')||'{}')}catch(_){}
  const render=value=>{
   output.replaceChildren();
   String(value||'').split(/\n{2,}|\n/).map(x=>x.trim()).filter(Boolean).forEach(t=>{
    const p=document.createElement('p');p.textContent=t;output.appendChild(p);
   });
   output.classList.remove('hidden');
  };
  if(cache[key]){render(cache[key]);status.textContent='Traducción guardada en este dispositivo.';button.textContent='Ocultar traducción';return;}
  // Preserve the original translation provider and cache logic, then format its text.
  await original.apply(this,arguments);
  if(!output.classList.contains('hidden'))render(output.textContent);
 };
 wrapped.__oeaParagraphs=true;window.translateSection=wrapped;
}
function installCompletionMessage(){
 const gate=$('#reviewGate');
 if(gate)gate.textContent='Pass all five section tests with at least 80% and retest previously missed questions until each has two consecutive correct answers. Complete the online writing and speaking reviews; recurring grammar issue types must be absent in two consecutive reviews. Then pass the comprehensive exam with at least 85% on its objective questions before manually completing this lesson.';
}
function installRankObserver(){const el=$('#points');if(!el||el.dataset.oeaRankObserver==='1')return;el.dataset.oeaRankObserver='1';new MutationObserver(()=>updateRank()).observe(el,{childList:true,characterData:true,subtree:true});}

function addShipQuickAccess(){
 if($('#oeaShipQuickButton'))return;
 const button=document.createElement('button');
 button.id='oeaShipQuickButton';button.type='button';button.className='oea-ship-quick-button';
 button.textContent='🚢 MY SHIP';
 button.setAttribute('aria-label','View vessel progress and achievements');
 const overlay=document.createElement('div');
 overlay.id='oeaShipQuickOverlay';overlay.className='oea-ship-quick-overlay hidden';
 overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-labelledby','oeaShipQuickTitle');
 overlay.innerHTML='<section class="oea-ship-quick-card"><div class="oea-ship-quick-head"><h2 id="oeaShipQuickTitle">MY VESSEL · MY PROGRESS</h2><button type="button" id="oeaShipQuickClose" aria-label="Close vessel progress">✕</button></div><div id="oeaShipQuickContent"></div></section>';
 document.body.append(button,overlay);
 button.addEventListener('click',()=>{renderShipQuickView();overlay.classList.remove('hidden');});
 overlay.addEventListener('click',e=>{if(e.target===overlay||e.target.closest('#oeaShipQuickClose'))overlay.classList.add('hidden');});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!overlay.classList.contains('hidden'))overlay.classList.add('hidden');});
}
function renderShipQuickView(){
 const box=$('#oeaShipQuickContent');if(!box)return;
 const d=done(),completed=COURSE_MODULES.reduce((n,m,i)=>n+m.lessons.filter(l=>d[i+'-'+l.id]===true).length,0);
 const modulesDone=COURSE_MODULES.filter((m,i)=>m.lessons.every(l=>d[i+'-'+l.id]===true)).length;
 const parts=getParts(),r=rankState(),progress=Math.round(completed/128*100);
 const svg=shipMarkup().replace(/oeaPart/g,'oeaQuickPart');
 box.innerHTML=`<div class="oea-ship-quick-stats"><div><small>LESSONS</small><b>${completed}/128</b></div><div><small>MODULES</small><b>${modulesDone}/16</b></div><div><small>POINTS</small><b>${Math.max(0,Number(stats().points)||0)}</b></div><div><small>SHIP PARTS</small><b>${parts.length}/16</b></div></div>
 <div class="oea-ship-quick-vessel">${svg}<div class="oea-ship-progress"><i style="width:${parts.length/16*100}%"></i></div><p>${parts.length===16?'Your offshore vessel is complete.':parts.length?'Next component: '+partNames[parts.length]:'Complete your first module to begin building your vessel.'}</p></div>
 <div class="oea-ship-quick-rank"><h3>${r.current}</h3><p>${r.next?'Next achievement: '+r.next:'All career ranks unlocked.'}</p><div class="oea-ship-progress"><i style="width:${r.progress}%"></i></div><h3>ACHIEVEMENTS EARNED</h3><div class="oea-ship-quick-earned">${rankLevels.filter((name,i)=>i<r.unlockedCount).map(name=>'<span>✓ '+escapeHTML(name)+'</span>').join('')||'<span>Complete activities to earn your first career rank.</span>'}</div></div>
 <div class="oea-ship-quick-modules"><h3>MODULE PROGRESS</h3>${COURSE_MODULES.map((m,i)=>{const n=m.lessons.filter(l=>d[i+'-'+l.id]===true).length;return '<div><span>'+String(i+1).padStart(2,'0')+' · '+escapeHTML(m.title)+'</span><b>'+n+'/8</b><i><em style="width:'+n/8*100+'%"></em></i></div>'}).join('')}</div>
 <p class="muted">Overall course progress: ${progress}% · Your current lesson or exam remains open behind this panel.</p>`;
}


const OEA_SESSION_KEY='oea_session_checkpoint_v1';
function currentSessionKey(){
 const lesson=COURSE_MODULES?.[mi]?.lessons?.[li];
 return lesson?mi+'-'+lesson.id:null;
}
function readSessionStore(){try{const v=JSON.parse(localStorage.getItem(OEA_SESSION_KEY)||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch(_){return {}}}
function captureSession(){
 const key=currentSessionKey();if(!key)return null;
 const examBox=document.querySelector('#examContent'),examCompleted=!!examBox?.querySelector('.exam-results'),examActive=!!examBox?.children.length&&!examCompleted;
 const fields=[...document.querySelectorAll('#lesson input, #lesson textarea, #lesson select')].map((el,i)=>({id:el.id||'',name:el.name||'',type:el.type||el.tagName.toLowerCase(),value:el.value,checked:!!el.checked,index:i,container:el.closest('#examContent')?'exam':(el.closest('.content')?.id||'lesson')}));
 return {key,mi,li,activeTab:document.querySelector('.tab.active')?.dataset.tab||'vocab',examActive,examCompleted,fields,savedAt:new Date().toISOString()};
}
function saveCurrentCheckpoint(showMessage=true){
 const snapshot=captureSession();if(!snapshot){if(showMessage)alert('Open a lesson before saving your study progress.');return false;}
 try{const all=readSessionStore(),previous=all[snapshot.key]||{};if(snapshot.examCompleted){delete previous.examDraft;snapshot.examDraftActive=false;}else if(snapshot.examActive){snapshot.examDraft=snapshot.fields.filter(x=>x.container==='exam');snapshot.examDraftActive=true;}else if(previous.examDraftActive||Array.isArray(previous.examDraft)){snapshot.examDraft=previous.examDraft||[];snapshot.examDraftActive=!!previous.examDraftActive;}snapshot.examActive=!!snapshot.examDraftActive;all[snapshot.key]=snapshot;localStorage.setItem(OEA_SESSION_KEY,JSON.stringify(all));if(showMessage)sessionNotice('Progress saved on this device. You can continue online or offline.');return true;}
 catch(_){if(showMessage)sessionNotice('Could not save. Check available storage on this device.');return false;}
}
function sessionNotice(message){
 let n=$('#oeaSessionNotice');if(!n){n=document.createElement('div');n.id='oeaSessionNotice';n.className='oea-session-notice';document.body.appendChild(n);}
 n.textContent=message;n.classList.add('show');clearTimeout(window.oeaSessionNoticeTimer);window.oeaSessionNoticeTimer=setTimeout(()=>n.classList.remove('show'),2600);
}
function restoreSessionField(item){
 let el=item.id?document.getElementById(item.id):null;
 if(!el&&item.name){const candidates=[...document.querySelectorAll('#lesson [name]')].filter(x=>x.name===item.name);el=candidates.find(x=>x.type==='radio'&&x.value===item.value)||candidates[item.index]||null;}
 if(!el)return;
 if(el.type==='radio'||el.type==='checkbox')el.checked=!!item.checked;
 else if('value'in el)el.value=item.value??'';
}
function restoreCurrentCheckpoint(){
 const key=currentSessionKey(),snap=readSessionStore()[key];if(!snap)return false;
 const examOpen=!!document.querySelector('#examContent')?.children.length;
 if(snap.examDraftActive&&!examOpen){snap.fields.filter(x=>x.container!=='exam').forEach(item=>restoreSessionField(item));sessionNotice('An unfinished exam is saved. Press CONTINUE to reopen it.');return true;}
 if(snap.activeTab&&typeof window.switchTab==='function')window.switchTab(snap.activeTab);
 const fields=examOpen?[...snap.fields.filter(x=>x.container!=='exam'),...(snap.examDraft||snap.fields.filter(x=>x.container==='exam'))]:snap.fields.filter(x=>x.container!=='exam');
 fields.forEach(restoreSessionField);
 if(snap.activeTab){const tab=document.querySelector('[data-tab="'+CSS.escape(snap.activeTab)+'"]');tab?.click();}
 return true;
}
function resumeSavedSession(){
 const key=currentSessionKey(),snap=readSessionStore()[key];if(!snap){sessionNotice('There is no saved activity for this lesson yet.');return;}
 if(snap.examDraftActive&&!document.querySelector('#examContent')?.children.length){
  if(typeof startComprehensiveExam==='function')startComprehensiveExam();
  setTimeout(()=>{restoreCurrentCheckpoint();sessionNotice('Saved exam restored. Continue where you stopped.');},120);
 }else{restoreCurrentCheckpoint();sessionNotice('Saved activity restored.');}
 $('#oeaSessionPanel')?.classList.add('hidden');
}
function restartSessionScope(){
 const scope=$('#oeaRestartScope')?.value||'section',key=currentSessionKey(),all=readSessionStore();
 if(!key){sessionNotice('Open a lesson before restarting an activity.');return;}
 const names={section:'the current section',exam:'the current exam',lesson:'this lesson activity',module:'all saved activities in this module'};
 if(!confirm('Restart '+(names[scope]||'this activity')+'? Unsaved answers will be cleared. Earned points, ship parts and completed lessons will be preserved.'))return;
 if(scope==='module'){
  COURSE_MODULES[mi].lessons.forEach(l=>delete all[mi+'-'+l.id]);
  document.querySelectorAll('#lesson input,#lesson textarea,#lesson select').forEach(el=>{if(el.type==='radio'||el.type==='checkbox')el.checked=false;else if('value'in el)el.value='';});
 }else if(scope==='lesson'){
  delete all[key];document.querySelectorAll('#lesson input,#lesson textarea,#lesson select').forEach(el=>{if(el.type==='radio'||el.type==='checkbox')el.checked=false;else if('value'in el)el.value='';});
 }else if(scope==='exam'){
  const exam=$('#examContent');if(exam){exam.replaceChildren();delete exam.dataset.oeaExit;}
  if(typeof currentExamData!=='undefined')currentExamData=null;window.currentExamData=null;
  if(typeof examMode!=='undefined')examMode=false;
  if(all[key]){delete all[key].examDraft;all[key].examDraftActive=false;all[key].examActive=false;}
 }else{
  const active=document.querySelector('#lesson .content.active');
  if(active)active.querySelectorAll('input,textarea,select').forEach(el=>{if(el.type==='radio'||el.type==='checkbox')el.checked=false;else if('value'in el)el.value='';});
  const snap=all[key];if(snap){const activeNames=[...document.querySelectorAll('#lesson .content.active [name],#lesson .content.active [id]')].map(el=>el.name||el.id);snap.fields=snap.fields.filter(item=>!activeNames.includes(item.name)&&!activeNames.includes(item.id));if(active?.id==='c-exam'){delete snap.examDraft;snap.examDraftActive=false;snap.examActive=false;}}
  all[key]=snap||captureSession();
 }
 try{localStorage.setItem(OEA_SESSION_KEY,JSON.stringify(all));}catch(_){}
 if(scope==='exam'){$('#tabs')?.classList.remove('hidden');$('.translation-tools')?.classList.remove('hidden');$('.audio-tools')?.classList.remove('hidden');$('#completionPanel')?.classList.remove('hidden');}
 sessionNotice('Activity restarted. Your earned achievements remain safe.');
 $('#oeaSessionPanel')?.classList.add('hidden');
}
function addSessionControls(){
 if($('#oeaSessionQuickButton'))return;
 const button=document.createElement('button');button.id='oeaSessionQuickButton';button.type='button';button.className='oea-session-quick-button';button.textContent='💾 SAVE';
 const panel=document.createElement('section');panel.id='oeaSessionPanel';panel.className='oea-session-panel hidden';
 panel.innerHTML='<div class="oea-session-head"><b>STUDY SESSION</b><button type="button" id="oeaSessionClose" aria-label="Close session controls">✕</button></div><p>Save your answers and return to the same point later, even without internet.</p><div class="oea-session-actions"><button type="button" id="oeaSessionSave">SAVE PROGRESS</button><button type="button" id="oeaSessionPause">PAUSE</button><button type="button" id="oeaSessionContinue">CONTINUE</button></div><label for="oeaRestartScope">Restart</label><select id="oeaRestartScope"><option value="section">Current section</option><option value="exam">Current exam</option><option value="lesson">Current lesson activity</option><option value="module">All saved activities in this module</option></select><button type="button" id="oeaSessionRestart" class="oea-session-restart">RESTART SELECTED</button><small>Restarting activities does not erase earned points, ship parts or completed lessons.</small>';
 document.body.append(button,panel);
 button.addEventListener('click',()=>panel.classList.toggle('hidden'));
 $('#oeaSessionClose').addEventListener('click',()=>panel.classList.add('hidden'));
 $('#oeaSessionSave').addEventListener('click',()=>saveCurrentCheckpoint(true));
 $('#oeaSessionPause').addEventListener('click',()=>{saveCurrentCheckpoint(false);if('speechSynthesis'in window)speechSynthesis.pause();$('#oeaPauseCover')?.remove();const cover=document.createElement('div');cover.id='oeaPauseCover';cover.innerHTML='<section><h2>SESSION PAUSED</h2><p>Your progress has been saved on this device.</p><button type="button" id="oeaPauseContinue">CONTINUE STUDYING</button></section>';document.body.appendChild(cover);$('#oeaSessionPanel').classList.add('hidden');$('#oeaPauseContinue').addEventListener('click',()=>{cover.remove();if('speechSynthesis'in window)speechSynthesis.resume();resumeSavedSession();});});
 $('#oeaSessionContinue').addEventListener('click',resumeSavedSession);
 $('#oeaSessionRestart').addEventListener('click',restartSessionScope);
 document.addEventListener('input',e=>{if(e.target.closest('#lesson'))saveCurrentCheckpoint(false);});
 document.addEventListener('click',e=>{if(e.target.closest('[data-l]'))setTimeout(()=>{const lesson=$('#lesson');if(lesson){lesson.dataset.oeaRestored='1';restoreCurrentCheckpoint();}},140);});
 document.addEventListener('change',e=>{if(e.target.closest('#lesson'))saveCurrentCheckpoint(false);});
 document.addEventListener('click',e=>{if(e.target.closest('[data-l]')||e.target.closest('[data-show]'))saveCurrentCheckpoint(false);},true);
 window.addEventListener('beforeunload',()=>saveCurrentCheckpoint(false));
 const lessonRoot=$('#lesson');
 if(lessonRoot){const observer=new MutationObserver(()=>{if(!lessonRoot.classList.contains('hidden')){const snap=readSessionStore()[currentSessionKey()];if(snap&&!lessonRoot.dataset.oeaRestored){lessonRoot.dataset.oeaRestored='1';setTimeout(()=>restoreCurrentCheckpoint(),100);}}else lessonRoot.dataset.oeaRestored='';});observer.observe(lessonRoot,{attributes:true,attributeFilter:['class']});}
}

function checkAndRefresh(){
 addCSS();renderShip();awardParts();addShipQuickAccess();addSessionControls();addAssistant();updateAssistant();installModuleLocks();installLessonLock();installTranslationParagraphs();installExamExit();installCompletionMessage();installRankObserver();
}
document.addEventListener('click',e=>{
 if(e.target.closest('#oeaExitExam')){exitExam();return;}
 if(e.target.closest('[data-tab]'))setTimeout(()=>updateAssistant(),0);
 if(e.target.closest('[data-m]'))setTimeout(()=>{checkAndRefresh();},0);
 if(e.target.closest('[data-l]'))setTimeout(()=>{checkAndRefresh();},0);
 const speakButton=e.target.closest('[data-speak]');if(speakButton){const termMode=!!speakButton.closest('.term-audio');window.oeaTermPlayback=termMode;setAssistantSpeaking(termMode);}
 if(e.target.closest('[data-practice]'))updateAssistant('Microphone practice active. Speak clearly in English.');
 if(e.target.id==='done')setTimeout(()=>{awardParts();modules();renderShip();},50);
});
const observer=new MutationObserver(()=>{installExamExit();});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{checkAndRefresh();observer.observe(document.body,{childList:true,subtree:true});},{once:true});
else {checkAndRefresh();observer.observe(document.body,{childList:true,subtree:true});}
window.addEventListener('storage',e=>{if(e.key==='oea_done'){awardParts();modules();}});
window.addEventListener('online',()=>updateAssistant('Connection restored. Ready to continue studying.'));

// OEA V4 — single image bubble and context-aware word translation.
(() => {
 'use strict';
 let activeBox=null;
 let activeAnchor=null;

 function positionTranslation(){
  const box=activeBox,anchor=activeAnchor;
  if(!box||!anchor||!anchor.isConnected||box.classList.contains('hidden'))return;
  // Module glossary translations stay inside their own word card.
  if(anchor.closest('#moduleVocab .word')){
   box.style.position='static';
   box.style.top='auto';
   box.style.left='auto';
   box.style.right='auto';
   box.style.bottom='auto';
   box.style.width='auto';
   box.style.maxWidth='100%';
   box.style.margin='8px 0 0';
   box.style.zIndex='auto';
   return;
  }
  const rect=anchor.getBoundingClientRect();
  const h=box.offsetHeight||55,w=Math.min(box.offsetWidth||240,window.innerWidth-16);
  let top=rect.top-h-9;
  if(top<8)top=Math.min(window.innerHeight-h-8,rect.bottom+9);
  const left=Math.max(8,Math.min(rect.left,window.innerWidth-w-8));
  box.style.position='fixed';box.style.top=top+'px';box.style.left=left+'px';
  box.style.right='auto';box.style.bottom='auto';box.style.width='max-content';
  box.style.maxWidth='calc(100vw - 16px)';box.style.zIndex='100000';box.style.margin='0';
 }

 const original=window.showWordMeaning;
 if(typeof original==='function'){
  window.showWordMeaning=async function(word,el){
   activeAnchor=el||null;
   const moduleCard=el?.closest('#moduleVocab .word');
   activeBox=moduleCard?.querySelector('.module-word-meaning')||document.getElementById('wordMeaning');
   if(moduleCard&&activeBox){
    activeBox.style.position='static';activeBox.style.width='auto';activeBox.style.maxWidth='100%';
   }
   const result=await original.call(this,word,el);
   // The module card creates its own result node on first tap.
   if(moduleCard)activeBox=moduleCard.querySelector('.module-word-meaning');
   positionTranslation();
   return result;
  };
 }
 window.addEventListener('scroll',positionTranslation,{passive:true});
 window.addEventListener('resize',positionTranslation);
})();
})();
/* OFFSHORE ENGLISH ACADEMY — V29 exam approval gate
   This approval gate is included at the end of oea-update.js.
   Keeps existing course data, localStorage keys, points and review workflow.
   Objective exam pass mark: 85%.
*/
(() => {
  "use strict";

  if (window.__OEA_V29_EXAM_GATE_INSTALLED__) return;
  window.__OEA_V29_EXAM_GATE_INSTALLED__ = true;

  const PASS_MARK = 85;

  function currentLessonKey() {
    try {
      const lesson = COURSE_MODULES?.[mi]?.lessons?.[li];
      if (!lesson || lesson.id == null) return null;
      return `${mi}-${lesson.id}`;
    } catch (_) {
      return null;
    }
  }

  function readExamResult(key) {
    if (!key) return null;
    try {
      return JSON.parse(localStorage.getItem(`oea_exam_v2_${key}`) || "null");
    } catch (_) {
      return null;
    }
  }

  function evaluateAndSaveExam(key) {
    const result = readExamResult(key);
    if (!result) return null;

    const correct = Number(result.correct);
    const total = Number(result.total);
    if (!Number.isInteger(correct) || !Number.isInteger(total) || total !== 15 || correct < 0 || correct > total) {
      return null;
    }

    const percent = Math.round((correct / total) * 10000) / 100;
    const passed = (correct / total) >= (PASS_MARK / 100);
    const updated = {
      ...result,
      passMark: PASS_MARK,
      percent,
      passed
    };

    try {
      localStorage.setItem(`oea_exam_v2_${key}`, JSON.stringify(updated));
    } catch (_) {
      return null;
    }
    return updated;
  }

  // Wrap the existing comprehensive-exam submitter without replacing its
  // questions, review checks, feedback, or existing score calculation.
  const originalSubmit = window.submitComprehensiveExam;
  if (typeof originalSubmit === "function") {
    window.submitComprehensiveExam = async function (...args) {
      const keyBeforeSubmit = currentLessonKey();
      const startedAt = Date.now();
      const returned = await originalSubmit.apply(this, args);

      // Only evaluate a result written by this submission. An incomplete or
      // offline retry must not re-display a stale result from an earlier try.
      const submittedResult = readExamResult(keyBeforeSubmit);
      const savedAt = Date.parse(submittedResult?.at || '');
      if (!Number.isFinite(savedAt) || savedAt < startedAt) return returned;
      const result = evaluateAndSaveExam(keyBeforeSubmit);
      if (result) {
        const reviewsDone=typeof reviewIsDone==='function'&&reviewIsDone(keyBeforeSubmit,'writing')&&reviewIsDone(keyBeforeSubmit,'speaking');
        const message = result.passed && reviewsDone
          ? `EXAMEN APROBADO: ${result.percent}% (mínimo ${PASS_MARK}%).`
          : result.passed
            ? `CALIFICACIÓN OBJETIVA: ${result.percent}% (mínimo ${PASS_MARK}%). Tus revisiones de escritura y speaking siguen pendientes; la lección permanece bloqueada.`
            : `EXAMEN NO APROBADO: ${result.percent}%. Necesitas al menos ${PASS_MARK}%. Puedes repetirlo.`;
        window.alert(message);
      }
      return returned;
    };
  } else {
    console.error("[OEA V29] No se encontró submitComprehensiveExam; el control del examen no se instaló.");
  }

  // Stop the existing completion handler before it can award points or mark
  // the lesson complete unless the current lesson has a passed exam.
  document.addEventListener("click", function (event) {
    const button = event.target?.closest?.("#done");
    if (!button) return;

    const key = currentLessonKey();
    const result = readExamResult(key);
    if (!result || result.passed !== true || Number(result.passMark) !== PASS_MARK) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();

      const detail = result && Number.isFinite(Number(result.percent))
        ? ` Último resultado: ${Number(result.percent)}%.`
        : "";
      window.alert(
        `No puedes completar esta lección todavía. Primero debes aprobar el examen integral con al menos ${PASS_MARK}%.${detail}`
      );
    }
  }, true);

  console.info("[OEA V29] Control de aprobación del examen instalado: 85%.");
})();


/* OEA inline Spanish translations — tap a phrase, heading, question or instruction
   to reveal its Spanish version immediately underneath; translations are cached offline. */
(() => {
  'use strict';
  if (window.__OEA_INLINE_TRANSLATIONS_V2__) return;
  window.__OEA_INLINE_TRANSLATIONS_V2__ = true;
  const CACHE_KEY = 'oea_inline_translation_cache_v2';
  const pending = new WeakSet();
  const style = document.createElement('style');
  style.id = 'oeaInlineTranslationStylesV2';
  style.textContent = `
    .oea-inline-translation{display:block;clear:both;box-sizing:border-box;width:100%;margin:6px 0 10px;padding:8px 11px;background:#e4f0f5;border-left:3px solid #d29a27;border-radius:7px;color:#15384b;font-size:13px;line-height:1.5;white-space:pre-wrap}
    .oea-inline-translation.pending{color:#526879;font-style:italic}
    .oea-inline-translation-trigger{cursor:pointer;text-decoration:underline;text-decoration-style:dotted;text-decoration-color:#8b6b25;text-underline-offset:3px;touch-action:manipulation}
    .oea-inline-translation-trigger:active{background:#ffedb5}
  `;
  document.head.appendChild(style);
  function cacheRead(){try{const v=JSON.parse(localStorage.getItem(CACHE_KEY)||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch(_){return {}}}
  function cacheWrite(v){try{localStorage.setItem(CACHE_KEY,JSON.stringify(v));return true}catch(_){return false}}
  function cleanText(node){return String(node?.innerText||node?.textContent||'').replace(/\\s+/g,' ').trim()}
  function cacheKey(text){return text.toLowerCase().replace(/\\s+/g,' ').trim()}
  function splitText(text){const parts=[];let rest=text;while(rest.length>430){let cut=Math.max(rest.lastIndexOf('. ',430),rest.lastIndexOf('? ',430),rest.lastIndexOf('! ',430),rest.lastIndexOf(' ',430));if(cut<100)cut=430;else if(rest[cut]===' ')cut++;parts.push(rest.slice(0,cut).trim());rest=rest.slice(cut).trim()}if(rest)parts.push(rest);return parts}
  async function translatePart(part){
    try{
      const url='https://api.mymemory.translated.net/get?q='+encodeURIComponent(part)+'&langpair=en|es';
      const response=await fetch(url,{method:'GET',mode:'cors',credentials:'omit'});
      if(response.ok){const data=await response.json(),value=data?.responseData?.translatedText;if(value&&data.responseStatus<400)return decodeEntities(value);}
    }catch(_){}
    const url='https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=es&dt=t&q='+encodeURIComponent(part);
    const response=await fetch(url,{method:'GET',mode:'cors',credentials:'omit'});
    if(!response.ok)throw new Error('Translation service unavailable');
    const data=await response.json();
    const value=Array.isArray(data?.[0])?data[0].map(x=>x?.[0]||'').join(''):'';
    if(!value)throw new Error('Empty translation');
    return value;
  }
  function decodeEntities(value){const el=document.createElement('textarea');el.innerHTML=String(value);return el.value}
  async function translate(text){const parts=splitText(text),out=[];for(const part of parts)out.push(await translatePart(part));return out.join(' ')}
  function eligible(target){
    if(!target||!target.closest)return null;
    const root=target.closest('#lesson,#lessons');
    if(!root)return null;
    if(target.closest('button,a,input,textarea,select,.audio-unit,.tap-word,.word-meaning,.section-translation,.oea-inline-translation,[data-speak],[data-practice]'))return null;
    const selector='h1,h2,h3,h4,h5,p,li,label,summary,b,strong,.gold,.section-title,.instruction,.question-text,.prompt,.scenario,.exam-instruction,.exam-question,.quizq,.exam-turn,.exam-mode-note,.notice,.mastery-note,[data-translate]';
    const node=target.closest(selector);
    if(!node||!cleanText(node))return null;
    if(node.matches('.exam-question,.quizq,.exam-turn')&&node.querySelector('input,button')){
      const child=target.closest('b,strong,p,label,li,.question-text');
      return child&&!child.querySelector('input,button')?child:null;
    }
    return node;
  }
  document.addEventListener('click',async event=>{
    const node=eligible(event.target);
    if(!node||pending.has(node))return;
    const text=cleanText(node);
    if(!text||text.length>2400)return;
    let output=node.nextElementSibling;
    if(output?.classList.contains('oea-inline-translation')){output.remove();node.classList.remove('oea-inline-translation-trigger');return;}
    output=document.createElement('div');
    output.className='oea-inline-translation pending';
    output.setAttribute('role','status');
    output.setAttribute('aria-live','polite');
    output.textContent='Traduciendo al español…';
    node.insertAdjacentElement('afterend',output);
    node.classList.add('oea-inline-translation-trigger');
    const key=cacheKey(text),cache=cacheRead();
    if(cache[key]){output.classList.remove('pending');output.textContent=cache[key];return;}
    if(!navigator.onLine){output.textContent='Esta traducción todavía no está guardada. Conéctate una vez para almacenarla y verla sin conexión.';return;}
    pending.add(node);
    try{
      const result=await translate(text);
      cache[key]=result;cacheWrite(cache);
      if(output.isConnected){output.classList.remove('pending');output.textContent=result;}
    }catch(_){if(output.isConnected)output.textContent='No se pudo obtener la traducción. Comprueba la conexión e inténtalo de nuevo.';}
    finally{pending.delete(node);}
  },true);
  console.info('[OEA] Traducción contextual V2 instalada.');
})();
