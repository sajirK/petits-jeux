// Logique de "La Laverie des habits" : trier par couleur (et motif).
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.LaverieLogic = factory();
})(typeof self !== "undefined" ? self : this, function () {
  const COLORS = [
    { id: "rouge", e: "🔴", name: "rouge", hex: "#ef476f" },
    { id: "bleu", e: "🔵", name: "bleu", hex: "#118ab2" },
    { id: "vert", e: "🟢", name: "vert", hex: "#06d6a0" },
    { id: "jaune", e: "🟡", name: "jaune", hex: "#ffd166" },
  ];
  const PATTERNS = ["uni", "rayures", "pois"];
  const CLOTHES_E = ["👕", "👖", "🧦", "👗", "🧥", "🧣"];

  const LEVELS = {
    1: { rounds: 4, colors: 2, patterns: false, machine: false, whiteRule: false },
    2: { rounds: 4, colors: 3, patterns: false, machine: true, whiteRule: false },
    3: { rounds: 4, colors: 3, patterns: true, machine: true, whiteRule: false },
    4: { rounds: 4, colors: 3, patterns: true, machine: true, whiteRule: true },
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
    const cols = shuffle(COLORS, rng).slice(0, cfg.colors);
    const items = [];
    // 2-3 habits par couleur
    cols.forEach((c) => {
      const n = 2 + Math.floor(rng() * 2);
      for (let i = 0; i < n; i++) {
        const pat = cfg.patterns ? PATTERNS[Math.floor(rng() * PATTERNS.length)] : "uni";
        items.push({
          id: `${c.id}-${pat}-${i}`,
          color: c.id,
          pattern: pat,
          e: CLOTHES_E[Math.floor(rng() * CLOTHES_E.length)],
          hex: c.hex,
          isWhite: false,
        });
      }
    });
    // Expert : ajouter un blanc
    if (cfg.whiteRule) {
      items.push({
        id: "blanc-uni-0",
        color: "blanc",
        pattern: "uni",
        e: "👕",
        hex: "#f8f9fa",
        isWhite: true,
      });
    }
    return { colors: cols, items: shuffle(items, rng), whiteRule: cfg.whiteRule, machine: cfg.machine };
  }

  // Vérifie qu'un panier (liste d'items) est mono-couleur (et mono-motif si demandé)
  function isCleanBasket(items, requirePattern) {
    if (!items.length) return true;
    const col = items[0].color;
    if (items.some((it) => it.color !== col)) return false;
    if (requirePattern) {
      const pat = items[0].pattern;
      if (items.some((it) => it.pattern !== pat)) return false;
    }
    // Blanc ne doit pas être avec du rouge
    if (items.some((it) => it.isWhite) && items.some((it) => it.color === "rouge")) return false;
    return true;
  }

  return { COLORS, LEVELS, setup, isCleanBasket, shuffle };
});
