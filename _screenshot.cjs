const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'ss_home.png', fullPage: false });
  await page.evaluate(() => window.scrollTo(0, 900));
  await page.waitForTimeout(600);
  await page.screenshot({ path: 'ss_home_colleges.png', fullPage: false });
  await page.goto('http://localhost:3000/colleges', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'ss_colleges.png', fullPage: false });
  await page.goto('http://localhost:3000/admissions', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'ss_admissions.png', fullPage: false });
  await browser.close();
  console.log('done');
})();
