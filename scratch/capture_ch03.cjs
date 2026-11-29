const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 1200 });
  await page.goto('http://localhost:5173/#chapter-3-booklet', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1200));

  const p1 = await page.$('#ch03-page-1');
  if (p1) {
    await p1.screenshot({ path: 'C:/Users/DELL/.gemini/antigravity/brain/89024bdb-4295-4b43-bbdf-7b3c6ac7edd6/current_ch03_page1.png' });
    console.log('Page 1 captured');
  }

  const p2 = await page.$('#ch03-page-2');
  if (p2) {
    await p2.screenshot({ path: 'C:/Users/DELL/.gemini/antigravity/brain/89024bdb-4295-4b43-bbdf-7b3c6ac7edd6/current_ch03_page2.png' });
    console.log('Page 2 captured');
  }

  const p3 = await page.$('#ch03-page-3');
  if (p3) {
    await p3.screenshot({ path: 'C:/Users/DELL/.gemini/antigravity/brain/89024bdb-4295-4b43-bbdf-7b3c6ac7edd6/current_ch03_page3.png' });
    console.log('Page 3 captured');
  }

  // Also check heights and overflows
  const metrics = await page.evaluate(() => {
    return [1, 2, 3].map(num => {
      const el = document.getElementById(`ch03-page-${num}`);
      if (!el) return null;
      return {
        num,
        scrollHeight: el.scrollHeight,
        clientHeight: el.clientHeight,
        hasOverflow: el.scrollHeight > el.clientHeight
      };
    });
  });
  console.log('Metrics:', JSON.stringify(metrics, null, 2));

  await browser.close();
})();
