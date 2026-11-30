// Numéro de version de l'application (mis à jour par : npm run release -- <version> "<note>")
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.APP_VERSION = factory();
})(typeof self !== "undefined" ? self : this, function () {
  return {
    version: "2.1.1",
    date: "2026-11-30",
    notes: ["Trois nouveaux jeux : Cuisine des Animaux, Pompiers de la Forêt, Super Vétérinaire"],
  };
});
