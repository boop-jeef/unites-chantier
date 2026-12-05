'use strict';
const assert = require('node:assert');
const { convertir, volumeVersMasse, penteEnDegres, penteEnPourcent, avecChutes } = require('./index.js');

const proche = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, a + ' != ' + b);

proche(convertir(2.5, 'm3', 'l'), 2500);
proche(convertir(350, 'cm', 'm'), 3.5);
proche(convertir(1.2, 'ha', 'm2'), 12000);
proche(convertir(750, 'kg', 't'), 0.75);
proche(convertir(3, 'a', 'm2'), 300);
assert.throws(() => convertir(1, 'm', 'kg'), RangeError);
assert.throws(() => convertir(1, 'pied', 'm'), RangeError);
assert.throws(() => convertir('1', 'm', 'cm'), TypeError);
proche(volumeVersMasse(2, 2400), 4.8);
proche(penteEnDegres(100), 45);
proche(penteEnPourcent(45), 100);
assert.throws(() => penteEnPourcent(90), RangeError);
proche(avecChutes(42, 10), 46.2);
console.log('OK : tous les tests passent');
