// Offline na academia: páginas pela rede primeiro (pega atualização), cache se sem sinal. Imagens do cache.
const CACHE = "treino-v3";
const ARQUIVOS = ["./", "index.html", "programas.js", "manifest.webmanifest", "icon-192.png", "icon-180.png",
  "img/Barbell_Hip_Thrust_0.jpg",
  "img/Barbell_Hip_Thrust_1.jpg",
  "img/Dumbbell_Bench_Press_0.jpg",
  "img/Dumbbell_Bench_Press_1.jpg",
  "img/Dumbbell_Bicep_Curl_0.jpg",
  "img/Dumbbell_Bicep_Curl_1.jpg",
  "img/Dumbbell_Lunges_0.jpg",
  "img/Dumbbell_Lunges_1.jpg",
  "img/Dumbbell_Step_Ups_0.jpg",
  "img/Dumbbell_Step_Ups_1.jpg",
  "img/Farmers_Walk_0.jpg",
  "img/Farmers_Walk_1.jpg",
  "img/Hyperextensions_Back_Extensions_0.jpg",
  "img/Hyperextensions_Back_Extensions_1.jpg",
  "img/Leg_Extensions_0.jpg",
  "img/Leg_Extensions_1.jpg",
  "img/Leg_Press_0.jpg",
  "img/Leg_Press_1.jpg",
  "img/Leverage_Chest_Press_0.jpg",
  "img/Leverage_Chest_Press_1.jpg",
  "img/Leverage_Shoulder_Press_0.jpg",
  "img/Leverage_Shoulder_Press_1.jpg",
  "img/Pallof_Press_0.jpg",
  "img/Pallof_Press_1.jpg",
  "img/Plank_0.jpg",
  "img/Plank_1.jpg",
  "img/Reverse_Machine_Flyes_0.jpg",
  "img/Reverse_Machine_Flyes_1.jpg",
  "img/Seated_Cable_Rows_0.jpg",
  "img/Seated_Cable_Rows_1.jpg",
  "img/Seated_Leg_Curl_0.jpg",
  "img/Seated_Leg_Curl_1.jpg",
  "img/Single_Leg_Glute_Bridge_0.jpg",
  "img/Single_Leg_Glute_Bridge_1.jpg",
  "img/Standing_Calf_Raises_0.jpg",
  "img/Standing_Calf_Raises_1.jpg",
  "img/Stiff-Legged_Dumbbell_Deadlift_0.jpg",
  "img/Stiff-Legged_Dumbbell_Deadlift_1.jpg",
  "img/Thigh_Abductor_0.jpg",
  "img/Thigh_Abductor_1.jpg",
  "img/Thigh_Adductor_0.jpg",
  "img/Thigh_Adductor_1.jpg",
  "img/Triceps_Pushdown_-_Rope_Attachment_0.jpg",
  "img/Triceps_Pushdown_-_Rope_Attachment_1.jpg",
  "img/Triceps_Pushdown_0.jpg",
  "img/Triceps_Pushdown_1.jpg",
  "img/V-Bar_Pulldown_0.jpg",
  "img/V-Bar_Pulldown_1.jpg",
  "img/Wide-Grip_Lat_Pulldown_0.jpg",
  "img/Wide-Grip_Lat_Pulldown_1.jpg",
];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  if (url.pathname.includes("/img/")) { e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))); return; }
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
