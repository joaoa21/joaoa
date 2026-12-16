// Gera o PDF (A4) e o pôster PNG (A3, 300 dpi) do plano de leitura com o Chrome instalado.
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
for (const ext of ['pdf', 'png']) console.log(`${ext}: ${Math.round(statSync(`${destino}.${ext}`).size / 1024)} KB`);
