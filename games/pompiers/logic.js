// Logique de "Les Pompiers de la Forêt"
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.PompiersLogic = factory();
})(typeof self !== "undefined" ? self : this, function () {

  const ANIMALS = ["🐰", "🦊", "🐿️", "🐻", "🦉", "🦌", "🦔", "🐦", "🐸", "🦝"];
  const TREES = ["🌲", "🌳", "🌴"];

  const LEVELS = {
    1: { rounds: 3, fires: [1, 2], animals: [1, 1], help: true },
    2: { rounds: 4, fires: [2, 3], animals: [1, 2], help: true },
    3: { rounds: 5, fires: [3, 4], animals: [2, 3], help: false },
    4: { rounds: 6, fires: [4, 5], animals: [2, 4], help: false },
  };

  function shuffle(a, rng = Math.random) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function rand(min, max, rng = Math.random) {
    return min + Math.floor(rng() * (max - min + 1));
  }

  function session(level, rng = Math.random) {
    const cfg = LEVELS[level];
    const rounds = [];
    for (let i = 0; i < cfg.rounds; i++) {
      const nFires = rand(cfg.fires[0], cfg.fires[1], rng);
      const nAnimals = rand(cfg.animals[0], cfg.animals[1], rng);
      rounds.push({
        fires: nFires,
        animals: shuffle(ANIMALS, rng).slice(0, nAnimals),
        trees: shuffle(TREES, rng),
      });
    }
    return { rounds, level, cfg };
  }

  return { ANIMALS, TREES, LEVELS, session, shuffle, rand };
});
