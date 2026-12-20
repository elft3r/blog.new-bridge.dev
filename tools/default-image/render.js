// Renders default-image.html, with the logo from assets/images/logo.svg, to
// assets/images/default.png (1200x630) with Playwright.
// Usage: node tools/default-image/render.js
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const root = path.join(__dirname, '../..');
const html = fs.readFileSync(path.join(__dirname, 'default-image.html'), 'utf8')
  .replace('<!-- LOGO -->', fs.readFileSync(path.join(root, 'assets/images/logo.svg'), 'utf8'));
const tmp = path.join(__dirname, '.render.html');

(async () => {
  fs.writeFileSync(tmp, html);
  try {
    const browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    await page.goto('file://' + tmp);
    await page.evaluate(() => document.fonts.ready);
    await (await page.$('#image')).screenshot({ path: path.join(root, 'assets/images/default.png') });
    await browser.close();
  } finally {
    fs.unlinkSync(tmp);
  }
})();
