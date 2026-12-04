import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import QRCode from 'qrcode';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'public', 'brochure');

const langs = ['en', 'ru', 'uk', 'zh'] as const;

function waitForServer(url: string, timeoutMs = 60000): Promise<void> {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const tick = async () => {
      try {
        const res = await fetch(url);
        if (res.ok || res.status === 404) {
          resolve();
          return;
        }
      } catch {
        /* retry */
      }
      if (Date.now() - start > timeoutMs) {
        reject(new Error(`Timed out waiting for ${url}`));
        return;
      }
      setTimeout(tick, 400);
    };
    void tick();
  });
}

async function main() {
  fs.mkdirSync(outDir, { recursive: true });
  await QRCode.toFile(path.join(outDir, 'qr-ixc-ua.svg'), 'https://ixc.ua', {
    type: 'svg',
    margin: 1,
    width: 256,
  });

  const preview = spawn('npx', ['vite', '--host', '127.0.0.1', '--port', '4179'], {
    cwd: root,
    stdio: 'pipe',
    shell: true,
  });

  const origin = 'http://127.0.0.1:4179';
  try {
    await waitForServer(origin);
    const browser = await chromium.launch();
    const page = await browser.newPage();

    for (const lang of langs) {
      const prefix = lang === 'en' ? '' : `/${lang}`;
      const oneUrl = `${origin}${prefix}/brochure/one-pager`;
      const fullUrl = `${origin}${prefix}/brochure/full`;

      await page.goto(oneUrl, { waitUntil: 'networkidle' });
      await page.waitForSelector('.brochure-sheet-one');
      await page.evaluate(() => document.fonts.ready);
      await page.pdf({
        path: path.join(outDir, `ixc-one-pager.${lang}.pdf`),
        format: 'A4',
        landscape: false,
        printBackground: true,
        margin: { top: '0', right: '0', bottom: '0', left: '0' },
      });

      await page.goto(fullUrl, { waitUntil: 'networkidle' });
      await page.waitForSelector('.brochure-sheet-portrait');
      await page.evaluate(() => document.fonts.ready);
      await page.pdf({
        path: path.join(outDir, `ixc-full.${lang}.pdf`),
        format: 'A4',
        landscape: false,
        printBackground: true,
        margin: { top: '0', right: '0', bottom: '0', left: '0' },
      });
      console.log(`Exported ${lang} one-pager + full`);
    }

    await browser.close();
  } finally {
    preview.kill('SIGTERM');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
