// Logique du jeu "Le Marché" (testée dans tests/marche.test.js).
// Un animal demande des articles. L'enfant prend les bons, puis paie avec des pièces de 1.
// Niveaux : 1 article → 2 articles → payer juste → 3 articles + rendu de monnaie.
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.MarcheLogic = factory();
})(typeof self !== "undefined" ? self : this, function () {
  const CLIENTS = ["🐻", "🐰", "🦊", "🐼", "🐨", "🐯", "🦁", "🐸", "🐷", "🐮"];
  const ARTICLES = [
    { id: "pomme", e: "🍎", name: "pomme", price: 1 },
    { id: "banane", e: "🍌", name: "banane", price: 1 },
    { id: "pain", e: "🥖", name: "pain", price: 2 },
    { id: "lait", e: "🥛", name: "lait", price: 2 },
    { id: "carotte", e: "🥕", name: "carotte", price: 1 },
    { id: "fromage", e: "🧀", name: "fromage", price: 3 },
    { id: "oeuf", e: "🥚", name: "œuf", price: 1 },
    { id: "raisin", e: "🍇", name: "raisin", price: 2 },
  ];

  const LEVELS = {
    1: { rounds: 4, maxArticles: 1, maxQty: 3, pay: false, change: false },
    2: { rounds: 4, maxArticles: 2, maxQty: 3, pay: false, change: false },
    3: { rounds: 4, maxArticles: 2, maxQty: 3, pay: true, change: false },
    4: { rounds: 4, maxArticles: 3, maxQty: 2, pay: true, change: true },
  };

  function shuffle(arr, rng = Math.random) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function order(level, rng = Math.random) {
    const cfg = LEVELS[level];
    const nArts = 1 + Math.floor(rng() * cfg.maxArticles);
    const chosen = shuffle(ARTICLES, rng).slice(0, nArts);
    const items = chosen.map((a) => ({
      ...a,
      qty: 1 + Math.floor(rng() * cfg.maxQty),
    }));
    const total = items.reduce((s, it) => s + it.qty * it.price, 0);
    // Pour le rendu de monnaie : on donne un billet un peu plus grand
    let given = total;
    if (cfg.change) {
      const extras = [1, 2, 5].filter((x) => total + x <= 15);
      given = total + (extras[Math.floor(rng() * extras.length)] || 1);
    }
    return {
      client: CLIENTS[Math.floor(rng() * CLIENTS.length)],
      items,
      total,
      given,
      pay: cfg.pay,
      change: cfg.change,
      expectedChange: given - total,
    };
  }

  function speech(o) {
    const parts = o.items.map((it) => {
      if (it.qty === 1) return `1 ${it.name}`;
      return `${it.qty} ${it.name}s`;
    });
    if (parts.length === 1) return `Je voudrais ${parts[0]} s'il te plaît !`;
    if (parts.length === 2) return `Je voudrais ${parts[0]} et ${parts[1]} s'il te plaît !`;
    return `Je voudrais ${parts[0]}, ${parts[1]} et ${parts[2]} s'il te plaît !`;
  }

  // Vérifie le panier : quantités exactes
  function checkBasket(orderItems, basket) {
    // basket = { id: qty }
    for (const it of orderItems) {
      if ((basket[it.id] || 0) !== it.qty) return false;
    }
    // Pas d'articles en trop
    for (const id of Object.keys(basket)) {
      if (!orderItems.some((it) => it.id === id) && basket[id] > 0) return false;
    }
    return true;
  }

  function checkPayment(total, paid, given, needChange) {
    if (!needChange) return paid === total;
    // Avec rendu : on a reçu "given", on doit rendre "given - total"
    // Le joueur paie avec des pièces, mais ici "paid" est le montant donné au vendeur
    return paid === total;
  }

  return { CLIENTS, ARTICLES, LEVELS, order, speech, checkBasket, checkPayment, shuffle };
});
