// Prints resume/?lang=en and ?lang=nl to assets/resume-en.pdf and assets/resume-nl.pdf.
// Run from the repo root while `python -m http.server 8765` serves the site.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const browser = await chromium.launch();
  for (const lang of ['en', 'nl']) {
    const page = await browser.newPage();
    await page.goto(`http://localhost:8765/resume/?lang=${lang}`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const out = path.join(__dirname, '..', 'assets', `resume-${lang}.pdf`);
    await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
    console.log('wrote', out);
    await page.close();
  }
  await browser.close();
})();
