/* OFFSHORE ENGLISH ACADEMY — Service Worker
   Cache V4 audit repair: expanded section assessments, listening checks and current course assets.
   Does not access or clear localStorage (progress, points, reviews or translations). */

const CACHE = "oea-course-v4-rescued-visuals-batches13-38-r4-20261217";

const MODULES = Array.from({ length: 16 }, (_, i) => "./course-data" + (i + 1) + ".js");
const MODULE_IMAGES = [
  "./assets/module-photos/01_bridge-communication.jpg",
  "./assets/module-photos/02_navigation-watch.jpg",
  "./assets/module-photos/03_safety-briefing.jpg",
  "./assets/module-photos/04_deck-inspection.jpg",
  "./assets/module-photos/05_cargo-operations.jpg",
  "./assets/module-photos/06_firefighting.jpg",
  "./assets/module-photos/07_engine-room.jpg",
  "./assets/module-photos/08_medical-emergency.jpg",
  "./assets/module-photos/09_offshore-vessel.jpg",
  "./assets/module-photos/10_radar-ecdis.jpg",
  "./assets/module-photos/11_deck-securing.jpg",
  "./assets/module-photos/12_platform-operations.jpg",
  "./assets/module-photos/13_team-leadership.jpg",
  "./assets/module-photos/14_lifesaving-equipment.jpg",
  "./assets/module-photos/15_engine-department.jpg",
  "./assets/module-photos/16_master-interview.jpg"
];
const CORE = [
  "./", "./index.html", "./manifest.webmanifest", "./assets/cover-ship.jpg",
  "./assets/icon-192.png", "./assets/icon-512.png",
  // Rescued vocabulary illustrations routed by the semantic visual map; pre-cache for offline use.\n  "./assets/generated_batches/OEA_batch21_25_separadas/backload-segregation.png",\n  "./assets/generated_batches/OEA_batch21_25_separadas/cargo-documentation-pack.png",\n  "./assets/generated_batches/OEA_batch21_25_separadas/loading-sequence-revision.png",\n  "./assets/generated_batches/OEA_batch21_25_separadas/offshore-supply-manifest.png",\n  "./assets/generated_batches/OEA_batch22_25_separadas/cargo-delivery-discrepancy.png",\n  "./assets/generated_batches/OEA_batch21_25_separadas/deck-cargo-securing-inspection.png",\n  "./assets/generated_batches/OEA_batch26_25_separadas/service-provider-report.png",\n  "./assets/generated_batches/OEA_batch24_25_separadas/passenger-transfer-manifest.png",\n  "./assets/generated_batches/OEA_batch24_25_separadas/personnel-transfer-record.png",\n  "./assets/generated_batches/OEA_batch26_25_separadas/deficiency-notice.png",\n  "./assets/generated_batches/OEA_batch28_25_separadas/are-you-on-duty-today.png",\n  // Batch 18: 14 visually approved term illustrations (technical caveats shown in the viewer).
  "./assets/generated_batches/OEA_batch18_25_separadas/ais-target.png",
  "./assets/generated_batches/OEA_batch18_25_separadas/arpa-vector.png",
  "./assets/generated_batches/OEA_batch18_25_separadas/cpa-limit.png",
  "./assets/generated_batches/OEA_batch18_25_separadas/dp-annual-trials.png",
  "./assets/generated_batches/OEA_batch18_25_separadas/dp-operating-mode.png",
  "./assets/generated_batches/OEA_batch18_25_separadas/generator-load-sharing.png",
  "./assets/generated_batches/OEA_batch18_25_separadas/parallel-indexing.png",
  "./assets/generated_batches/OEA_batch18_25_separadas/position-keeping-capability.png",
  "./assets/generated_batches/OEA_batch18_25_separadas/power-reserve-margin.png",
  "./assets/generated_batches/OEA_batch18_25_separadas/radar-overlay.png",
  "./assets/generated_batches/OEA_batch18_25_separadas/safety-contour.png",
  "./assets/generated_batches/OEA_batch18_25_separadas/set-and-drift.png",
  "./assets/generated_batches/OEA_batch18_25_separadas/speed-over-ground.png",
  "./assets/generated_batches/OEA_batch18_25_separadas/tcpa-limit.png",
  "./assets/01_mesa_de_cartas.jpg", "./assets/02_controles_de_proa.jpg",
  "./assets/03_consola_dp.jpg", "./assets/04_socaire.jpg",
  "./assets/05_cubierta.jpg", "./assets/06_departamento_de_maquinas.jpg",
  "./assets/07_cocina.jpg", "./assets/08_instruccion_general_monitor.jpg", "./oea-update.js",
  "./assessment-engine.js", "./js/oea-scene-enhancer.js", "./js/oea-visual-map.js",
   
   
   
   

  "./assets/terms/logbook.svg", "./assets/terms/crew.svg", "./assets/terms/bollard.svg", "./assets/terms/document.svg",
  "./assets/terms/department-assignment.svg", "./assets/terms/reporting-line.svg",
  "./assets/terms/crew-rank-officers.jpg", "./assets/terms/crew-complement.svg",
  "./assets/terms/watch.svg",
  "./assets/terms/watch-merchant-bridge.jpg",
  "./assets/terms/radar-range-scale-merchant-tanker.jpg",
  "./assets/terms/radar-overlay-bulk-carrier.jpg",
  "./assets/terms/helm-order-merchant-freighter.jpg",
  "./assets/terms/rudder-angle-indicator-passenger-ship.jpg",
  "./assets/terms/engine-telegraph-photo.jpg",
  "./assets/terms/fire-main-photo.jpg",
  "./assets/terms/handover.svg",
  "./assets/terms/briefing.svg",
  "./assets/terms/update.svg",
  "./assets/terms/permission.svg",
  "./assets/terms/instruction.svg",
  "./assets/terms/report.svg",
  "./assets/terms/status.svg",
  "./assets/terms/delay.svg",
  "./assets/terms/condition.svg",
  "./assets/terms/confirm.svg",
  "./assets/terms/available.svg",
  "./assets/terms/proceed.svg",
  "./assets/terms/underway.svg",
  "./assets/terms/underway-fast-giant.jpg",
  "./assets/terms/offshore-supply-vessel-harvey-condor.jpg",
  "./assets/terms/dp-vessel-hos-black-rock.jpg",
  "./assets/terms/maneuvering-c-rambler.jpg",
  "./assets/terms/entering-port-avery-island.jpg",
  "./assets/terms/alongside-fast-hauler-fast-tiger.jpg",
  "./assets/terms/vessel-call-sign.svg",
  "./assets/terms/confirm.svg",
  "./assets/terms/available.svg",
  "./assets/terms/proceed.svg",
  "./assets/terms/underway.svg",
  "./assets/terms/vessel-call-sign.svg",
  ...MODULE_IMAGES, ...MODULES
];
  // Approved visual assets from batches 15–38 are routed by js/oea-visual-map.js.
  // They are intentionally cached on first successful online request by the fetch handler below,
  // rather than bulk-precached, to avoid a large all-or-nothing PWA install.
const OPTIONAL_SCENES = [
  "./assets/bridge-navigation.jpg", "./assets/radio-vhf.jpg",
  "./assets/engine-room.jpg", "./assets/dp-operations.jpg",
  "./assets/deck-cargo.jpg", "./assets/safety-emergency.jpg",
  "./assets/offshore-platform.jpg", "./assets/listening-questions.jpg",
  "./assets/technical-explanation.jpg", "./assets/encouragement.jpg"
];
self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // All scene images used by lessons are required for a complete offline install.
    await cache.addAll([...CORE, ...OPTIONAL_SCENES]);
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("oea-course-") && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const requestURL = new URL(request.url);
  if (requestURL.origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok) {
        const cache = await caches.open(CACHE);
        await cache.put(request, response.clone());
      }
      return response;
    } catch (_) {
      if (request.mode === "navigate") {
        const offlinePage = await caches.match("./index.html");
        if (offlinePage) return offlinePage;
      }
      return new Response("This resource is not available offline.", {
        status: 503, statusText: "Service Unavailable",
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    }
  })());
});
