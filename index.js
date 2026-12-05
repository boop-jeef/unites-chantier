'use strict';

// Facteurs vers l'unité de base de chaque grandeur.
const UNITES = {
  longueur: { mm: 0.001, cm: 0.01, dm: 0.1, m: 1, km: 1000 },
  surface: { mm2: 1e-6, cm2: 1e-4, dm2: 0.01, m2: 1, a: 100, ha: 10000, km2: 1e6 },
  volume: { cm3: 1e-6, l: 0.001, dm3: 0.001, hl: 0.1, m3: 1 },
  masse: { g: 0.001, kg: 1, q: 100, t: 1000 },
};

function grandeurDe(unite) {
  for (const g of Object.keys(UNITES)) {
    if (Object.prototype.hasOwnProperty.call(UNITES[g], unite)) return g;
  }
  return null;
}

/** Convertit une valeur entre deux unités de la même grandeur (ex. 2.5 m3 -> l). */
function convertir(valeur, de, vers) {
  if (typeof valeur !== 'number' || !Number.isFinite(valeur)) {
    throw new TypeError('valeur : nombre fini attendu');
  }
  const g1 = grandeurDe(de);
  const g2 = grandeurDe(vers);
  if (!g1) throw new RangeError('unité inconnue : ' + de);
  if (!g2) throw new RangeError('unité inconnue : ' + vers);
  if (g1 !== g2) throw new RangeError('grandeurs différentes : ' + de + ' (' + g1 + ') et ' + vers + ' (' + g2 + ')');
  return (valeur * UNITES[g1][de]) / UNITES[g1][vers];
}

/** Volume (m3) -> masse (t) à partir d'une masse volumique en kg/m3 fournie par l'appelant. */
function volumeVersMasse(volumeM3, masseVolumiqueKgM3) {
  if (!(volumeM3 >= 0) || !(masseVolumiqueKgM3 > 0)) throw new RangeError('valeurs positives attendues');
  return (volumeM3 * masseVolumiqueKgM3) / 1000;
}

/** Pente : pourcentage <-> degrés. */
function penteEnDegres(pourcent) {
  return (Math.atan(pourcent / 100) * 180) / Math.PI;
}
function penteEnPourcent(degres) {
  if (Math.abs(degres) >= 90) throw new RangeError('angle entre -90 et 90 degrés (exclus)');
  return Math.tan((degres * Math.PI) / 180) * 100;
}

/** Quantité à commander avec une marge de chutes (ex. 42 m2 de carrelage + 10 %). */
function avecChutes(quantite, pourcentChutes) {
  if (!(quantite >= 0) || !(pourcentChutes >= 0)) throw new RangeError('valeurs positives attendues');
  return quantite * (1 + pourcentChutes / 100);
}

module.exports = { UNITES, convertir, volumeVersMasse, penteEnDegres, penteEnPourcent, avecChutes };
