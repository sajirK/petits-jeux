// Logique du "Super Vétérinaire" — extension du Docteur des animaux
// Ajoute les animaux de la ferme + soins de bien-être (brosser, nourrir, traire…)
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.VeterinaireLogic = factory();
})(typeof self !== "undefined" ? self : this, function () {

  const TOOLS = {
    desinfectant: { e: "🧴", name: "le désinfectant" },
    pansement:    { e: "🩹", name: "le pansement" },
    thermometre:  { e: "🌡️", name: "le thermomètre" },
    sirop:        { e: "🥄", name: "le sirop" },
    glace:        { e: "🧊", name: "la poche de glace" },
    loupe:        { e: "🔍", name: "la loupe" },
    pince:        { e: "🥢", name: "la pince" },
    stethoscope:  { e: "🩺", name: "le stéthoscope" },
    eponge:       { e: "🧽", name: "l'éponge" },
    radio:        { e: "📷", name: "l'appareil de radio" },
    platre:       { e: "🧻", name: "le plâtre" },
    brosse:       { e: "🪥", name: "la brosse" },
    foin:         { e: "🌾", name: "le foin" },
    seau:         { e: "🪣", name: "le seau" },
    collier:      { e: "📿", name: "le collier" },
    carotte:      { e: "🥕", name: "la carotte" },
    doudou:       { e: "🧸", name: "le doudou" },
  };

  const ZONES = {
    front: [50, 15, 11], bouche: [50, 36, 9], joue: [63, 28, 8],
    ventre: [50, 66, 15], patte: [22, 60, 9], jambe: [63, 88, 10],
    dos: [50, 50, 14],
  };

  const AILMENTS = {
    bobo: {
      intro: "Aïe ! Je suis tombé, j'ai un bobo sur la joue !", icon: "🤕", simple: true,
      steps: [
        { tool: "desinfectant", zone: "joue", type: "rub", amount: 2.0, say: "Frotte le bobo avec le désinfectant." },
        { tool: "pansement", zone: "joue", type: "place", count: 1, say: "Pose un pansement." },
      ],
    },
    boue: {
      intro: "J'ai sauté dans les flaques ! Je suis tout sale !", icon: "🟤", simple: true,
      steps: [{ tool: "eponge", zone: "mud", type: "mud", say: "Frotte les taches de boue avec l'éponge." }],
    },
    ventre: {
      intro: "Oh là là, j'ai mal au ventre !", icon: "🍬", simple: true,
      steps: [
        { tool: "stethoscope", zone: "ventre", type: "rub", amount: 2.2, say: "Écoute son ventre avec le stéthoscope." },
        { tool: "sirop", zone: "bouche", type: "place", count: 2, say: "Donne-lui du sirop." },
      ],
    },
    fievre: {
      intro: "J'ai chaud, j'ai froid… je suis malade !", icon: "🤒",
      steps: [
        { tool: "thermometre", zone: "bouche", type: "place", count: 1, say: "Mets le thermomètre." },
        { tool: "sirop", zone: "bouche", type: "place", count: 2, say: "Donne du sirop." },
        { tool: "glace", zone: "front", type: "place", count: 1, say: "Pose la glace sur le front." },
      ],
    },
    epine: {
      intro: "Aïe ! J'ai marché sur quelque chose qui pique !", icon: "🌵",
      steps: [
        { tool: "loupe", zone: "patte", type: "rub", amount: 1.6, say: "Cherche avec la loupe." },
        { tool: "pince", zone: "patte", type: "pull", say: "Attrape l'épine avec la pince !" },
        { tool: "pansement", zone: "patte", type: "place", count: 1, say: "Un pansement pour finir." },
      ],
    },
    jambe: {
      intro: "Je suis tombé, j'ai très mal à la jambe !", icon: "🦴",
      steps: [
        { tool: "radio", zone: "jambe", type: "rub", amount: 2.0, say: "Passe l'appareil de radio." },
        { tool: "platre", zone: "jambe", type: "place", count: 2, say: "Mets le plâtre." },
      ],
    },
    poil: {
      intro: "Mon poil est tout emmêlé, tu peux me brosser ?", icon: "✨", simple: true,
      steps: [
        { tool: "brosse", zone: "dos", type: "rub", amount: 2.5, say: "Brosse mon dos tout doucement." },
      ],
    },
    faim: {
      intro: "J'ai très faim ! Tu as du foin ?", icon: "😋", simple: true,
      steps: [
        { tool: "foin", zone: "bouche", type: "place", count: 2, say: "Donne-moi du foin !" },
      ],
    },
    carotte: {
      intro: "Une carotte, s'il te plaît !", icon: "🥕", simple: true,
      steps: [
        { tool: "carotte", zone: "bouche", type: "place", count: 1, say: "Donne la carotte." },
      ],
    },
    traire: {
      intro: "Il est l'heure de la traite !", icon: "🥛",
      steps: [
        { tool: "seau", zone: "ventre", type: "place", count: 2, say: "Place le seau et trayons !" },
      ],
    },
    collier: {
      intro: "J'ai perdu mon collier…", icon: "😢", simple: true,
      steps: [
        { tool: "collier", zone: "front", type: "place", count: 1, say: "Remets-moi mon collier." },
      ],
    },
    doudou: {
      intro: "J'ai un peu peur… j'ai besoin de mon doudou.", icon: "🥺", simple: true,
      steps: [
        { tool: "doudou", zone: "ventre", type: "place", count: 1, say: "Donne-lui le doudou." },
      ],
    },
  };

  const ANIMALS = [
    ["🐮", "#f8f9fa", "#ced4da"],
    ["🐑", "#f8f9fa", "#adb5bd"],
    ["🐔", "#ffe8cc", "#ffc078"],
    ["🐴", "#c68b59", "#a0693f"],
    ["🐷", "#ffb3c6", "#ff8fab"],
    ["🐐", "#e9ecef", "#adb5bd"],
    ["🦆", "#ffe066", "#fab005"],
    ["🐶", "#c68b59", "#a0693f"],
    ["🐱", "#f4a259", "#d9822b"],
    ["🐰", "#e9ecef", "#ced4da"],
    ["🐻", "#8d5524", "#6f4518"],
    ["🐼", "#f8f9fa", "#343a40"],
    ["🦊", "#f77f00", "#d45d00"],
    ["🦁", "#f6bd60", "#d9a441"],
  ];

  const LEVELS = {
    1: { rounds: 3, ailments: ["bobo", "poil", "faim", "carotte", "boue"], tray: 4, glow: true, amountScale: 0.85, maxCount: 2 },
    2: { rounds: 4, ailments: ["bobo", "poil", "faim", "ventre", "boue", "collier", "doudou"], tray: 6, glow: true, amountScale: 1, maxCount: 2 },
    3: { rounds: 5, ailments: Object.keys(AILMENTS), tray: 8, glow: false, amountScale: 1, maxCount: 3 },
    4: { rounds: 6, ailments: Object.keys(AILMENTS), tray: 10, glow: false, amountScale: 1.15, maxCount: 3 },
  };

  function shuffle(arr, rng) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function stepsFor(ailmentId, level) {
    const cfg = LEVELS[level];
    return AILMENTS[ailmentId].steps.map((s) => ({
      ...s,
      amount: s.amount ? +(s.amount * cfg.amountScale).toFixed(2) : undefined,
      count: s.count ? Math.min(s.count, cfg.maxCount) : undefined,
    }));
  }

  function trayFor(ailmentIds, level, rng = Math.random) {
    const cfg = LEVELS[level];
    const needed = [...new Set(ailmentIds.flatMap((a) => AILMENTS[a].steps.map((s) => s.tool)))];
    const others = shuffle(Object.keys(TOOLS).filter((t) => !needed.includes(t)), rng);
    const size = Math.max(cfg.tray, needed.length);
    return shuffle([...needed, ...others].slice(0, size), rng);
  }

  function session(level, rng = Math.random) {
    const cfg = LEVELS[level];
    const ailments = [];
    let pool = [];
    for (let i = 0; i < cfg.rounds; i++) {
      if (!pool.length) pool = shuffle(cfg.ailments, rng);
      ailments.push(pool.pop());
    }
    const animals = shuffle(ANIMALS, rng);
    const patients = ailments.map((a, i) => ({
      ailment: a,
      animal: animals[i % animals.length],
      steps: stepsFor(a, level),
    }));
    const tray = trayFor(level === 1 ? [] : ailments, level, rng);
    return { patients, tray };
  }

  const isRightTool = (step, tool) => step && step.tool === tool;
  const inZone = (pt, zoneId, extra = 1) => {
    const z = ZONES[zoneId];
    if (!z) return false;
    return Math.hypot(pt[0] - z[0], pt[1] - z[1]) < z[2] * 1.6 * extra;
  };

  return { TOOLS, ZONES, AILMENTS, ANIMALS, LEVELS, stepsFor, trayFor, session, isRightTool, inZone };
});
