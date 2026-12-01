// Logique de "L’Orchestre des animaux" : suite visuelle + sonore.
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.OrchestreLogic = factory();
})(typeof self !== "undefined" ? self : this, function () {
  const ANIMALS = [
    { id: "tambour", e: "🥁", name: "le tambour", f: 150, color: "#ef476f" },
    { id: "flute", e: "flute", name: "la flûte", f: 523.25, color: "#118ab2", emoji: "🪈" },
    { id: "cloche", e: "🔔", name: "la cloche", f: 783.99, color: "#ffd166" },
    { id: "miaou", e: "🐱", name: "le chat", f: 400, color: "#06d6a0" },
    { id: "chien", e: "🐶", name: "le chien", f: 220, color: "#f15bb5" },
  ];

  // Fix emoji for flute
  ANIMALS[1].e = "🪈";

  const LEVELS = {
    1: { rounds: 4, length: 2, animals: 3, speed: 700 },
    2: { rounds: 4, length: 3, animals: 4, speed: 600 },
    3: { rounds: 4, length: 4, animals: 4, speed: 550 },
    4: { rounds: 4, length: 5, animals: 4, speed: 450 },
  };

  function sequence(len, nAnimals, rng = Math.random) {
    const out = [];
    while (out.length < len) {
      const n = Math.floor(rng() * nAnimals);
      if (out.length >= 2 && out[out.length - 1] === n && out[out.length - 2] === n) continue;
      out.push(n);
    }
    return out;
  }

  return { ANIMALS, LEVELS, sequence };
});
