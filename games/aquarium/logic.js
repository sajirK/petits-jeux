// Logique de "L’Aquarium" : chaque poisson veut un aliment précis.
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.AquariumLogic = factory();
})(typeof self !== "undefined" ? self : this, function () {
  const FISH = [
    { id: "orange", e: "🐠", name: "le poisson orange", wants: "algue" },
    { id: "bleu", e: "🐟", name: "le poisson bleu", wants: "crevette" },
    { id: "jaune", e: "🐡", name: "le poisson-ballon", wants: "flocon" },
    { id: "violet", e: "🦈", name: "le petit requin", wants: "crevette" },
    { id: "rose", e: "🐙", name: "la pieuvre", wants: "algue" },
  ];
  const FOODS = {
    algue: { e: "🌿", name: "une algue" },
    crevette: { e: "🦐", name: "une crevette" },
    flocon: { e: "🍥", name: "un flocon" },
    ver: { e: "🪱", name: "un ver" }, // distracteur
  };

  const LEVELS = {
    1: { rounds: 4, fish: 1, foods: 2, bites: 1 },
    2: { rounds: 4, fish: 2, foods: 3, bites: 1 },
    3: { rounds: 4, fish: 3, foods: 4, bites: 1 },
    4: { rounds: 4, fish: 3, foods: 4, bites: 2 }, // certains veulent 2 bouchées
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
    const chosen = shuffle(FISH, rng).slice(0, cfg.fish).map((f) => ({
      ...f,
      bitesLeft: cfg.bites === 2 && rng() < 0.5 ? 2 : 1,
    }));
    // Aliments : les bons + distracteurs
    const needed = [...new Set(chosen.map((f) => f.wants))];
    let pool = [...needed];
    const allFoods = Object.keys(FOODS);
    while (pool.length < cfg.foods) {
      const extra = allFoods[Math.floor(rng() * allFoods.length)];
      if (!pool.includes(extra)) pool.push(extra);
    }
    pool = shuffle(pool, rng).slice(0, cfg.foods);
    return { fish: chosen, foods: pool };
  }

  function isCorrect(fish, foodId) {
    return fish.wants === foodId;
  }

  return { FISH, FOODS, LEVELS, setup, isCorrect, shuffle };
});
