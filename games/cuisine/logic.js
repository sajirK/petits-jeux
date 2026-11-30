// Logique de "La Cuisine des Animaux"
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.CuisineLogic = factory();
})(typeof self !== "undefined" ? self : this, function () {

  const INGREDIENTS = {
    pain:       { e: "🍞", name: "le pain" },
    pate:       { e: "🫓", name: "la pâte" },
    riz:        { e: "🍚", name: "le riz" },
    bol:        { e: "🥣", name: "le bol" },
    banane:     { e: "🍌", name: "la banane" },
    fraise:     { e: "🍓", name: "la fraise" },
    pomme:      { e: "🍎", name: "la pomme" },
    orange:     { e: "🍊", name: "l'orange" },
    raisin:     { e: "🍇", name: "le raisin" },
    tomate:     { e: "🍅", name: "la tomate" },
    carotte:    { e: "🥕", name: "la carotte" },
    salade:     { e: "🥬", name: "la salade" },
    champignon: { e: "🍄", name: "le champignon" },
    fromage:    { e: "🧀", name: "le fromage" },
    oeuf:       { e: "🥚", name: "l'œuf" },
    lait:       { e: "🥛", name: "le lait" },
    miel:       { e: "🍯", name: "le miel" },
    beurre:     { e: "🧈", name: "le beurre" },
    confiture:  { e: "🫐", name: "la confiture" },
    poisson:    { e: "🐟", name: "le poisson" },
    viande:     { e: "🥩", name: "la viande" },
  };

  const RECIPES = {
    pizza: {
      name: "une pizza", icon: "🍕",
      say: "Je veux une pizza aux champignons !",
      steps: [
        { tool: "pate", action: "place", say: "Pose la pâte." },
        { tool: "tomate", action: "place", say: "Ajoute de la tomate." },
        { tool: "fromage", action: "place", say: "Mets du fromage." },
        { tool: "champignon", action: "place", say: "Ajoute les champignons." },
        { tool: null, action: "cook", say: "Fais cuire la pizza !" },
      ],
    },
    smoothie: {
      name: "un smoothie", icon: "🥤",
      say: "Un smoothie banane-fraise s'il te plaît !",
      steps: [
        { tool: "bol", action: "place", say: "Prends un bol." },
        { tool: "banane", action: "place", say: "Ajoute la banane." },
        { tool: "fraise", action: "place", say: "Ajoute les fraises." },
        { tool: "lait", action: "place", say: "Verse un peu de lait." },
        { tool: null, action: "mix", say: "Mélange bien !" },
      ],
    },
    salade: {
      name: "une salade", icon: "🥗",
      say: "Je voudrais une belle salade de carottes !",
      steps: [
        { tool: "salade", action: "place", say: "Mets de la salade." },
        { tool: "carotte", action: "cut", say: "Coupe la carotte." },
        { tool: "tomate", action: "place", say: "Ajoute des tomates." },
        { tool: "fromage", action: "place", say: "Un peu de fromage." },
      ],
    },
    tartine: {
      name: "une tartine", icon: "🥪",
      say: "Une tartine beurre-confiture, s'il te plaît !",
      steps: [
        { tool: "pain", action: "place", say: "Prends une tranche de pain." },
        { tool: "beurre", action: "place", say: "Étale le beurre." },
        { tool: "confiture", action: "place", say: "Ajoute la confiture." },
      ],
    },
    omelette: {
      name: "une omelette", icon: "🍳",
      say: "J'aimerais une omelette aux champignons !",
      steps: [
        { tool: "oeuf", action: "place", say: "Casse les œufs." },
        { tool: "champignon", action: "cut", say: "Coupe les champignons." },
        { tool: "fromage", action: "place", say: "Ajoute du fromage." },
        { tool: null, action: "cook", say: "Fais cuire l'omelette !" },
      ],
    },
    fruitbowl: {
      name: "un bol de fruits", icon: "🍇",
      say: "Un bol de fruits frais, merci !",
      steps: [
        { tool: "bol", action: "place", say: "Prends un bol." },
        { tool: "pomme", action: "cut", say: "Coupe la pomme." },
        { tool: "banane", action: "place", say: "Ajoute la banane." },
        { tool: "fraise", action: "place", say: "Ajoute les fraises." },
        { tool: "raisin", action: "place", say: "Termine avec du raisin." },
      ],
    },
    rizpoisson: {
      name: "du riz au poisson", icon: "🐟",
      say: "Du riz avec du poisson, s'il te plaît !",
      steps: [
        { tool: "riz", action: "place", say: "Mets du riz." },
        { tool: "poisson", action: "place", say: "Ajoute le poisson." },
        { tool: "carotte", action: "cut", say: "Coupe des carottes." },
        { tool: null, action: "cook", say: "Fais cuire le tout !" },
      ],
    },
  };

  const ANIMALS = [
    { e: "🦁", name: "le lion" },
    { e: "🐼", name: "le panda" },
    { e: "🐰", name: "le lapin" },
    { e: "🐷", name: "le cochon" },
    { e: "🦊", name: "le renard" },
    { e: "🦖", name: "le dinosaure" },
    { e: "🐻", name: "l'ours" },
    { e: "🐵", name: "le singe" },
    { e: "🐸", name: "la grenouille" },
    { e: "🐯", name: "le tigre" },
    { e: "🐮", name: "la vache" },
    { e: "🐧", name: "le pingouin" },
  ];

  const LEVELS = {
    1: { rounds: 3, recipes: ["tartine", "smoothie", "salade"], trayExtra: 1, glow: true },
    2: { rounds: 4, recipes: ["tartine", "smoothie", "salade", "pizza", "fruitbowl"], trayExtra: 2, glow: true },
    3: { rounds: 5, recipes: Object.keys(RECIPES), trayExtra: 3, glow: false },
    4: { rounds: 6, recipes: Object.keys(RECIPES), trayExtra: 4, glow: false },
  };

  function shuffle(arr, rng = Math.random) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function session(level, rng = Math.random) {
    const cfg = LEVELS[level];
    const animals = shuffle(ANIMALS, rng);
    const recipeIds = [];
    let pool = shuffle(cfg.recipes, rng);
    for (let i = 0; i < cfg.rounds; i++) {
      if (!pool.length) pool = shuffle(cfg.recipes, rng);
      recipeIds.push(pool.pop());
    }
    return {
      patients: recipeIds.map((rid, i) => ({
        recipeId: rid,
        recipe: RECIPES[rid],
        animal: animals[i % animals.length],
      })),
      level,
      cfg,
    };
  }

  function trayFor(recipe, level, rng = Math.random) {
    const cfg = LEVELS[level];
    const needed = [...new Set(recipe.steps.filter((s) => s.tool).map((s) => s.tool))];
    const others = shuffle(Object.keys(INGREDIENTS).filter((k) => !needed.includes(k)), rng).slice(0, cfg.trayExtra);
    return shuffle([...needed, ...others], rng);
  }

  return { INGREDIENTS, RECIPES, ANIMALS, LEVELS, session, trayFor, shuffle };
});
