// 宇大附中 4教科ドリル Service Worker（オフライン演習対応・ネット接続時は最新化）
const CACHE_NAME = "udai-drill-v9";
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./data_japanese.js",
  "./data_japanese_drill.js",
  "./data_japanese_kanji_ext.js",
  "./data_japanese_vocab_ext.js",
  "./data_japanese_bushu.js",
  "./data_math.js",
  "./data_science.js",
  "./data_science_plant.js",
  "./data_social.js",
  "./data_social_industry.js",
  "./data_social_chiri2.js",
  "./data_social_civics2.js",
  "./data_social_history2.js",
  "./img_japanese.js",
  "./img_math.js",
  "./img_science.js",
  "./img_science_plant.js",
  "./img_social.js",
  "./img_social_chiri2.js",
  "./img_social_civics2.js",
  "./img_social_history2.js",
  "./kanji_strokes.js",
  "./img/chiri2/climograph_abashiri.svg",
  "./img/chiri2/climograph_akita.svg",
  "./img/chiri2/climograph_asahikawa.svg",
  "./img/chiri2/climograph_blind_a.svg",
  "./img/chiri2/climograph_blind_b.svg",
  "./img/chiri2/climograph_blind_c.svg",
  "./img/chiri2/climograph_blind_d.svg",
  "./img/chiri2/climograph_blind_e.svg",
  "./img/chiri2/climograph_blind_f.svg",
  "./img/chiri2/climograph_choshi.svg",
  "./img/chiri2/climograph_fukui.svg",
  "./img/chiri2/climograph_kagoshima.svg",
  "./img/chiri2/climograph_kanazawa.svg",
  "./img/chiri2/climograph_kochi.svg",
  "./img/chiri2/climograph_kofu.svg",
  "./img/chiri2/climograph_matsumoto.svg",
  "./img/chiri2/climograph_naha.svg",
  "./img/chiri2/climograph_sendai.svg",
  "./img/chiri2/climograph_takamatsu.svg",
  "./img/chiri2/climograph_tokyo.svg",
  "./img/chiri2/crop_calendar.svg",
  "./img/chiri2/current_fishery.svg",
  "./img/chiri2/current_props.svg",
  "./img/chiri2/current_route.svg",
  "./img/chiri2/current_shiome.svg",
  "./img/chiri2/fen_foehn.svg",
  "./img/chiri2/fen_oroshi.svg",
  "./img/chiri2/monsoon_summer.svg",
  "./img/chiri2/monsoon_winter.svg",
  "./img/chiri2/typhoon_circles.svg",
  "./img/civics2/c1_rights_arrows.svg",
  "./img/civics2/c2_article13_hub.svg",
  "./img/civics2/c3_public_welfare_scale.svg",
  "./img/civics2/c4_separation_of_powers.svg",
  "./img/civics2/c5_local_autonomy_flow.svg",
  "./img/civics2/c6_tax_cycle.svg",
  "./img/civics2/c7_election_foundation.svg",
  "./img/history2/timeline_zones.svg",
  "./img/plant/btb_tubes.svg",
  "./img/plant/combo_experiment.svg",
  "./img/plant/day_night_gas.svg",
  "./img/plant/flower_calendar.svg",
  "./img/plant/germination_exp.svg",
  "./img/plant/germination_exp2.svg",
  "./img/plant/iodine_steps.svg",
  "./img/plant/plant_lifecycle.svg",
  "./img/plant/stem_dicot.svg",
  "./img/plant/stem_monocot.svg",
  "./img/plant/transpiration_oil.svg",
  "./img/plant/transpiration_vaseline.svg",
  "./img/plant/pl_img_pollination_compare.png",
  "./img/plant/pl_img_monoecious.png",
  "./img/plant/pl_img_flower_section.png",
  "./img/plant/pl_img_seed_bean.png",
  "./img/plant/pl_img_seed_corn.png",
  "./img/plant/pl_img_potato_compare.png",
  "./img/plant/pl_ex_pine.png",
  "./img/plant/pl_ex_persimmon.png",
  "./img/plant/pl_ex_corn.png",
  "./img/plant/pl_ex_rapeseed.png",
  "./img/plant/pl_ex_loofah.png",
  "./img/plant/pl_img_seed_dispersal.png",
  "./img/plant/pl_img_root_hair.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE).catch(() => {});
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Network-first for HTML/JS so updates apply when online, falling back to cache when offline
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || caches.match("./index.html")))
  );
});
