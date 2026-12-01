// Logique du "Train des formes" : reproduire l'ordre des wagons.
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.TrainLogic = factory();
})(typeof self !== "undefined" ? self : this, function () {
  const SHAPES = [
    { id: "cercle", e: "🔵", name: "cercle" },
    { id: "carre", e: "🟥", name: "carré" },
    { id: "triangle", e: "🔺", name: "triangle" },
    { id: "etoile", e: "⭐", name: "étoile" },
    { id: "coeur", e: "❤️", name: "cœur" },
    { id: "diamant", e: "💎", name: "diamant" },
  ];
  const COLORS = ["#ef476f", "#118ab2", "#06d6a0", "#ffd166", "#7b2cbf", "#f15bb5"];

  const LEVELS = {
    1: { rounds: 4, wagons: 3, sameShape: false, memory: false },
    2: { rounds: 4, wagons: 4, sameShape: false, memory: false },
    3: { rounds: 4, wagons: 4, sameShape: true, memory: false }, // mêmes formes, couleurs différentes
    4: { rounds: 4, wagons: 4, sameShape: false, memory: true }, // modèle disparaît après 3s
  };

  function shuffle(arr, rng = Math.random) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function model(level, rng = Math.random) {
    const cfg = LEVELS[level];
    const n = cfg.wagons;
    if (cfg.sameShape) {
      // Même forme, couleurs différentes
      const shape = SHAPES[Math.floor(rng() * 3)]; // formes simples
      const cols = shuffle(COLORS, rng).slice(0, n);
      return cols.map((c, i) => ({ shape: shape.id, e: shape.e, color: c, key: shape.id + i }));
    }
    const chosen = shuffle(SHAPES, rng).slice(0, n);
    return chosen.map((s, i) => ({
      shape: s.id,
      e: s.e,
      color: COLORS[i % COLORS.length],
      key: s.id,
    }));
  }

  function check(modelSeq, playerSeq) {
    if (modelSeq.length !== playerSeq.length) return false;
    return modelSeq.every((m, i) => m.key === playerSeq[i].key);
  }

  return { SHAPES, COLORS, LEVELS, model, check, shuffle };
});
