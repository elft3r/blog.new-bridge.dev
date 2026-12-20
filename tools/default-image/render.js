// Renders default-image.html to assets/images/default.png (1200x630) with Playwright.
// Usage: node tools/default-image/render.js
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.goto('file://' + path.join(__dirname, 'default-image.html'));
  await page.evaluate(() => document.fonts.ready);
  await (await page.$('#image')).screenshot({ path: path.join(__dirname, '../../assets/images/default.png') });
  await browser.close();
})();
