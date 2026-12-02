const { chromium } = require('C:/Users/wyg/.codex/skills/huashu-design/node_modules/playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  const base = 'file:///C:/Users/wyg/WorkBuddy/2026-12-02-09-48-40/personal-homepage/';

  await page.goto(base + 'skills.html', { waitUntil: 'networkidle' });
  const names = await page.$$eval('.card-name', els => els.map(e => e.textContent));
  const kamiLink = await page.$$eval('.card-link', els => {
    const c = els.find(e => e.innerText.includes('kami-pdf'));
    return c ? c.getAttribute('href') : null;
  });
  await page.goto(base + 'skill.html?id=kami-pdf', { waitUntil: 'networkidle' });
  const detailH1 = await page.$eval('h1', e => e.textContent).catch(() => null);
  const introLink = await page.$$eval('a', els => els.map(e => e.getAttribute('href')).filter(h => h && h.includes('kami-pdf-intro')));
  await page.goto(base + 'kami-pdf-intro/', { waitUntil: 'networkidle' });
  const introTitle = await page.title();

  console.log(JSON.stringify({ names, kamiLink, detailH1, introLink, introTitle, errors }, null, 2));
  await browser.close();
})();
