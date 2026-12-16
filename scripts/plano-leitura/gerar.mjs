// Gera o PDF (A4), o pôster PNG (A3, 300 dpi) e a imagem de compartilhamento (1200x630) do plano de leitura com o Chrome instalado.
// Uso: node scripts/plano-leitura/gerar.mjs
import { execFileSync } from 'node:child_process';
import { mkdtempSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const chrome = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const pagina = new URL('./imprimir.html', import.meta.url).href;
const destino = fileURLToPath(new URL('../../public/plano-leitura-2027/plano-leitura-2027', import.meta.url));
const perfil = mkdtempSync(join(tmpdir(), 'plano-leitura-'));
const base = ['--headless=new', '--disable-gpu', `--user-data-dir=${perfil}`, '--virtual-time-budget=8000'];

execFileSync(chrome, [...base, '--no-pdf-header-footer', `--print-to-pdf=${destino}.pdf`, pagina]);
execFileSync(chrome, [...base, '--hide-scrollbars', '--window-size=1588,1123', '--force-device-scale-factor=3.124', `--screenshot=${destino}.png`, `${pagina}?poster`]);
const og = join(destino, '../compartilhar.png');
execFileSync(chrome, [...base, '--hide-scrollbars', '--window-size=1200,630', '--force-device-scale-factor=1', `--screenshot=${og}`, new URL('./compartilhar.html', import.meta.url).href]);
console.log(`compartilhar: ${Math.round(statSync(og).size / 1024)} KB`);
for (const ext of ['pdf', 'png']) console.log(`${ext}: ${Math.round(statSync(`${destino}.${ext}`).size / 1024)} KB`);
