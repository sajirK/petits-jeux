// Logique de "La Météo magique" : habiller l'animal selon le temps.
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.HabitsLogic = factory();
})(typeof self !== "undefined" ? self : this, function () {
  const CLOTHES = {
    bottes: { e: "👢", name: "les bottes" },
    manteau: { e: "🧥", name: "le manteau" },
    chapeau: { e: "👒", name: "le chapeau de soleil" },
    echarpe: { e: "🧣", name: "l'écharpe" },
    parapluie: { e: "☂️", name: "le parapluie" },
    lunettes: { e: "🕶️", name: "les lunettes" },
    gants: { e: "🧤", name: "les gants" },
    casquette: { e: "🧢", name: "la casquette" },
  };

  const WEATHERS = [
    {
      id: "pluie", e: "🌧️", text: "Il pleut !",
      need: ["manteau", "parapluie"], // or bottes
      ok: ["manteau", "parapluie", "bottes"],
      bad: ["chapeau", "lunettes"],
    },
    {
      id: "neige", e: "❄️", text: "Il neige et il fait froid !",
      need: ["manteau", "echarpe"],
      ok: ["manteau", "echarpe", "gants", "bottes"],
      bad: ["chapeau", "lunettes", "casquette"],
    },
    {
      id: "soleil", e: "☀️", text: "Il fait très beau et chaud !",
      need: ["chapeau"],
      ok: ["chapeau", "lunettes", "casquette"],
      bad: ["manteau", "echarpe", "gants"],
    },
    {
      id: "vent", e: "💨", text: "Il y a beaucoup de vent !",
      need: ["echarpe"],
      ok: ["echarpe", "manteau", "casquette"],
      bad: ["chapeau"],
    },
  ];

  const LEVELS = {
    1: { rounds: 4, weathers: 1, choices: 2, combine: false, change: false },
    2: { rounds: 4, weathers: 2, choices: 3, combine: true, change: false },
    3: { rounds: 4, weathers: 4, choices: 4, combine: true, change: false },
    4: { rounds: 4, weathers: 4, choices: 5, combine: true, change: true },
  };

  function shuffle(arr, rng = Math.random) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function setup(level, rng = Math.random) {
    const cfg = LEVELS[level];
    const w = WEATHERS[Math.floor(rng() * Math.min(cfg.weathers, WEATHERS.length))];
    // Choix : les bons + mauvais
    let pool = [...w.ok];
    const bads = shuffle(w.bad, rng);
    while (pool.length < cfg.choices && bads.length) pool.push(bads.pop());
    // Compléter si besoin
    const all = Object.keys(CLOTHES);
    while (pool.length < cfg.choices) {
      const extra = all[Math.floor(rng() * all.length)];
      if (!pool.includes(extra)) pool.push(extra);
    }
    pool = shuffle(pool, rng).slice(0, cfg.choices);
    const required = cfg.combine ? w.need : [w.need[0] || w.ok[0]];
    return { weather: w, clothes: pool, required, combine: cfg.combine };
  }

  function check(required, worn) {
    // Tous les required doivent être présents ; pas de bad critique (simplifié)
    return required.every((r) => worn.includes(r));
  }

  return { CLOTHES, WEATHERS, LEVELS, setup, check, shuffle };
});
