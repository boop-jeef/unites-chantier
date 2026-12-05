# unites-chantier

Petite bibliothèque JavaScript, sans dépendance, pour les conversions d'unités les plus courantes sur un chantier : longueurs, surfaces, volumes, masses, pentes et marges de chutes.

Publiée par [Art Construction](https://art-construction.ch/), éditeur suisse de logiciels pour les entreprises du bâtiment. La version complète, avec plus de 100 calculateurs gratuits et sans inscription (métré sur plan PDF, coût horaire, isolation, etc.), est en ligne : **[art-construction.ch/outils](https://art-construction.ch/outils/)**.

## Installation

```
npm install github:boop-jeef/unites-chantier
```

## Utilisation

```js
const { convertir, volumeVersMasse, penteEnDegres, penteEnPourcent, avecChutes } = require('unites-chantier');

convertir(2.5, 'm3', 'l');     // 2500
convertir(1.2, 'ha', 'm2');    // 12000
volumeVersMasse(2, 2400);      // 4.8 t (2 m3 à 2400 kg/m3)
penteEnDegres(100);            // 45
penteEnPourcent(45);           // 100
avecChutes(42, 10);            // 46.2 (42 m2 + 10 % de chutes)
```

## Unités reconnues

| Grandeur | Unités |
|---|---|
| Longueur | `mm`, `cm`, `dm`, `m`, `km` |
| Surface | `mm2`, `cm2`, `dm2`, `m2`, `a`, `ha`, `km2` |
| Volume | `cm3`, `l`, `dm3`, `hl`, `m3` |
| Masse | `g`, `kg`, `q`, `t` |

Une unité inconnue ou deux grandeurs différentes lèvent une `RangeError`.

La masse volumique est toujours fournie par l'appelant : la bibliothèque ne contient aucune table de matériaux, car ces valeurs dépendent du produit et du fournisseur.

## Tests

```
npm test
```

## Licence

MIT. Voir `LICENSE`.
