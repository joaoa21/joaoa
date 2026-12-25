// Gera as versões menores das imagens da página de iGaming (nome-w360.webp...). Rodar ao trocar ou incluir uma peça:
//   node scripts/igaming-tamanhos.mjs
import fs from 'node:fs';
import os from 'node:os';
import sharp from 'sharp';
import { M, X } from '../src/igaming/medidas.js';
import { menores } from '../src/igaming/tamanhos.js';

const RAIZ = 'public/projetos/igaming/assets/';
const lista = [...Object.keys(M).filter((n) => !n.startsWith('vivo-')).map((n) => [`lp/${n}.webp`, M[n][0]]), ...Object.entries(X).flatMap(([d, l]) => l.map(([f, w]) => [`${d}/${f}`, w]))];
let feitas = 0;
const uma = async ([f, largura]) => {
  const de = RAIZ + f;
  if (!fs.existsSync(de)) return console.log('não existe:', f);
  for (const w of menores(largura)) {
    const para = de.replace('.webp', `-w${w}.webp`);
    if (fs.existsSync(para) && fs.statSync(para).mtimeMs >= fs.statSync(de).mtimeMs) continue;
    await sharp(de).resize({ width: w }).webp({ quality: 80, alphaQuality: 90, effort: 5, smartSubsample: true }).toFile(para);
    feitas++;
  }
};
await Promise.all(Array.from({ length: Math.max(2, os.cpus().length >> 1) }, async () => { while (lista.length) await uma(lista.pop()); }));
console.log('versões geradas:', feitas);
