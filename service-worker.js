// Réseau d'abord (les mises à jour arrivent), cache en secours (hors-ligne).
const CACHE = "subzero-abyss-1";
const FILES = ["./", "manifest.json", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "assets/boulder_1.png", "assets/boulder_2.png", "assets/boulder_3.png", "assets/brick_strike.png", "assets/brick_eat.png", "assets/brick_sleep.png", "assets/brick_walk.png", "assets/fog.png", "assets/food_1.png", "assets/food_2.png", "assets/food_3.png", "assets/iris_strike.png", "assets/iris_eat.png", "assets/iris_sleep.png", "assets/iris_walk.png", "assets/layer_01.jpg", "assets/layer_02.jpg", "assets/layer_03.jpg", "assets/layer_04.jpg", "assets/layer_05.jpg", "assets/layer_06.jpg", "assets/layer_07.jpg", "assets/layer_08.jpg", "assets/layer_09.jpg", "assets/layer_10.jpg", "assets/layer_11.jpg", "assets/layer_12.jpg", "assets/layer_13.jpg", "assets/layer_14.jpg", "assets/layer_15.jpg", "assets/layer_16.jpg", "assets/layer_17.jpg", "assets/layer_18.jpg", "assets/layer_19.jpg", "assets/layer_20.jpg", "assets/loading.jpg", "assets/logo.png", "assets/moon.png", "assets/music_day.mp3", "assets/music_night.mp3", "assets/nova_strike.png", "assets/nova_eat.png", "assets/nova_sleep.png", "assets/nova_walk.png", "assets/npc_food_carry.png", "assets/npc_food_idle.png", "assets/npc_food_walk.png", "assets/npc_food_work.png", "assets/npc_o2_carry.png", "assets/npc_o2_idle.png", "assets/npc_o2_walk.png", "assets/npc_o2_work.png", "assets/npc_power_carry.png", "assets/npc_power_idle.png", "assets/npc_power_walk.png", "assets/npc_power_work.png", "assets/npc_ref_carry.png", "assets/npc_ref_idle.png", "assets/npc_ref_walk.png", "assets/npc_ref_work.png", "assets/o2_1.png", "assets/o2_2.png", "assets/o2_3.png", "assets/portrait_brick.png", "assets/portrait_iris.png", "assets/portrait_nova.png", "assets/power_1.png", "assets/power_2.png", "assets/power_3.png", "assets/ref_1.png", "assets/ref_2.png", "assets/ref_3.png", "assets/res_adamantium.png", "assets/res_amethyste.png", "assets/res_argent.png", "assets/res_argile.png", "assets/res_basalte.png", "assets/res_bois.png", "assets/res_cailloux.png", "assets/res_calcaire.png", "assets/res_cendre.png", "assets/res_charbon.png", "assets/res_cobalt.png", "assets/res_cristaux.png", "assets/res_cuivre.png", "assets/res_eau.png", "assets/res_essence_du_neant.png", "assets/res_ether.png", "assets/res_fer.png", "assets/res_feu.png", "assets/res_fossiles.png", "assets/res_fragments_du_vide.png", "assets/res_granit.png", "assets/res_lumiere.png", "assets/res_matiere_noire.png", "assets/res_noyau_magmatique.png", "assets/res_obsidienne.png", "assets/res_or.png", "assets/res_platine.png", "assets/res_quartz.png", "assets/res_soufre.png", "assets/res_soufre_pur.png", "assets/res_spores.png", "assets/res_terre.png", "assets/res_titane.png", "assets/res_tungstene.png", "assets/res_vapeur.png", "assets/sfx_pioche_terre.mp3", "assets/sfx_pioche_pierre.mp3", "assets/sfx_bloc_casse.mp3", "assets/sfx_rocher_tremble.mp3", "assets/sfx_rocher_tombe.mp3", "assets/sfx_mineur_assomme.mp3", "assets/sfx_ressource.mp3", "assets/sfx_coffre.mp3", "assets/sfx_fossile.mp3", "assets/sfx_journal.mp3", "assets/sfx_nouvelle_couche.mp3", "assets/sfx_repas.mp3", "assets/sfx_bouton.mp3", "assets/sfx_victoire.mp3", "assets/sfx_aube.mp3", "assets/sfx_crepuscule.mp3", "assets/sky_day.jpg", "assets/sky_night.jpg", "assets/sun.png", "assets/surface_ground.png", "assets/tree.png", "assets/ui_alliage.png", "assets/ui_atelier.png", "assets/ui_dort.png", "assets/ui_energie.png", "assets/ui_epuise.png", "assets/ui_food.png", "assets/ui_front.png", "assets/ui_lock.png", "assets/ui_logistique.png", "assets/ui_mange.png", "assets/ui_o2.png", "assets/ui_options.png", "assets/ui_ore.png", "assets/ui_stocks.png", "assets/victory.jpg", "assets/void_heart.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("subzero-abyss-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: "no-cache" })
      .then(r => {
        if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true })
        .then(r => r || (e.request.mode === "navigate" ? caches.match("./") : Response.error())))
  );
});
