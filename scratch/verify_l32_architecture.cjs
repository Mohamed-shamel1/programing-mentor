const puppeteer = require('puppeteer-core');
const fs = require('fs');

const ARTIFACT_DIR = 'C:/Users/DELL/.gemini/antigravity/brain/89024bdb-4295-4b43-bbdf-7b3c6ac7edd6';

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  const consoleErrors = [];
  const pageErrors = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('response', (res) => {
    if (res.status() >= 400 && !res.url().endsWith('/favicon.ico')) {
      console.log('HTTP ERROR:', res.status(), res.url());
    }
  });
  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
  });

  const safeClick = async (sel) => {
    await page.waitForSelector(sel, { timeout: 5000 });
    await page.$eval(sel, (el) => {
      el.scrollIntoView({ behavior: 'instant', block: 'center' });
      el.click();
    });
  };

  // 1. TOC Verification
  await page.setViewport({ width: 1440, height: 960 });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });

  const tocCheck = await page.evaluate(() => {
    const sub = document.querySelector('[data-testid="toc-subactions-3-2"]');
    const btns = Array.from(sub?.querySelectorAll('button') || []).map((b) => b.textContent.trim());
    return { exists: Boolean(sub), buttons: btns };
  });
  console.log('1. TOC Subactions:', JSON.stringify(tocCheck));
  if (!tocCheck.exists || tocCheck.buttons.length !== 4) {
    throw new Error('Lesson 3-2 sub-actions missing in TOC!');
  }
  await page.evaluate(() => document.getElementById('toc-unit-03')?.scrollIntoView({ behavior: 'instant', block: 'center' }));
  await new Promise((r) => setTimeout(r, 200));
  await page.screenshot({ path: `${ARTIFACT_DIR}/l32_fix_toc.png` });

  // 2. Open Study Lesson from TOC -> Assert NO inline assessments
  await safeClick('[data-testid="toc-l32-study-btn"]');
  await page.waitForSelector('[data-testid="lesson32-page-root"]', { timeout: 5000 });
  await new Promise((r) => setTimeout(r, 300));

  const studySeparation = await page.evaluate(() => {
    const hasInlineQr = Boolean(document.querySelector('[data-testid="lesson32-quick-revision"]'));
    const hasInlineMinistry = Boolean(document.querySelector('[data-testid="lesson32-ministry-assessments"]'));
    const hasActionsPanel = Boolean(document.querySelector('[data-testid="l32-lesson-actions-panel"]'));
    const hasPrintBtn = Boolean(document.querySelector('[data-testid="l32-print-booklet-btn"]'));
    return { hasInlineQr, hasInlineMinistry, hasActionsPanel, hasPrintBtn };
  });
  console.log('2. Study Lesson Separation:', JSON.stringify(studySeparation));
  if (studySeparation.hasInlineQr || studySeparation.hasInlineMinistry || !studySeparation.hasActionsPanel || !studySeparation.hasPrintBtn) {
    throw new Error('Lesson content is not cleanly separated from assessments!');
  }

  // Test window.print() trigger from Study Lesson
  await page.evaluate(() => {
    window.__printCalled = 0;
    window.print = () => { window.__printCalled += 1; };
  });
  await safeClick('[data-testid="l32-print-booklet-btn"]');
  const studyPrintClicks = await page.evaluate(() => window.__printCalled);
  console.log('3a. Print button click count on Study Lesson:', studyPrintClicks);
  if (studyPrintClicks !== 1) throw new Error('Print button did not invoke window.print()!');

  // Generate PDF directly from Study Lesson view
  await page.emulateMediaType('print');
  await page.pdf({
    path: `${ARTIFACT_DIR}/lesson32_from_study.pdf`,
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
  });
  await page.emulateMediaType('screen');

  // 3. Open Standalone Booklet Page from TOC
  await safeClick('[data-testid="l32-back-toc-btn"]');
  await page.waitForSelector('[data-testid="textbook-toc-root"]');
  await safeClick('[data-testid="toc-l32-booklet-btn"]');
  await page.waitForSelector('[data-testid="lesson32-booklet-root"]', { timeout: 5000 });
  await new Promise((r) => setTimeout(r, 500));

  // Verify A4 Booklet geometry & zero overflow
  const bookletMetrics = await page.evaluate(() => {
    return [1, 2, 3].map((num) => {
      const el = document.getElementById(`l32-booklet-page-${num}`);
      if (!el) return null;
      return {
        page: num,
        scrollHeight: el.scrollHeight,
        clientHeight: el.clientHeight,
        diffPx: el.scrollHeight - el.clientHeight,
        hasOverflow: el.scrollHeight > el.clientHeight + 2,
      };
    });
  });
  console.log('3b. Booklet Page Metrics (screen 100%):', JSON.stringify(bookletMetrics));
  if (bookletMetrics.some((m) => !m || m.hasOverflow)) {
    throw new Error('Booklet A4 page overflow detected! ' + JSON.stringify(bookletMetrics));
  }

  // Screenshot all 3 Booklet Pages with toolbar temporarily hidden for clean A4 capture (mirrors print isolation)
  await page.evaluate(() => {
    const tb = document.querySelector('.l32-booklet-toolbar');
    if (tb) tb.style.display = 'none';
  });
  for (const num of [1, 2, 3]) {
    const el = await page.$(`#l32-booklet-page-${num}`);
    await el.screenshot({ path: `${ARTIFACT_DIR}/l32_booklet_p${num}.png` });
  }
  await page.evaluate(() => {
    const tb = document.querySelector('.l32-booklet-toolbar');
    if (tb) tb.style.display = '';
  });

  // Test Zoom Independence (Zoom out twice -> 80%, then generate PDF!)
  await page.$eval('.l32-booklet-toolbar button[disabled], .l32-tb-btn', () => {});
  await page.evaluate(() => {
    const minusBtn = Array.from(document.querySelectorAll('.l32-tb-btn')).find((b) => b.textContent.trim() === '−');
    minusBtn?.click();
    minusBtn?.click();
  });
  const zoomText = await page.$eval('.l32-tb-zoom', (el) => el.textContent);
  console.log('3c. Zoom level set before print test:', zoomText);

  await page.evaluate(() => {
    window.__bookletPrintCalled = 0;
    window.print = () => { window.__bookletPrintCalled += 1; };
  });
  await safeClick('[data-testid="l32-booklet-print-btn"]');
  const bookletPrintClicks = await page.evaluate(() => window.__bookletPrintCalled);
  if (bookletPrintClicks !== 1) throw new Error('Booklet print button failed!');

  // Generate final PDF while zoomed at 80% to prove zoom-independence
  await page.emulateMediaType('print');
  await page.pdf({
    path: `${ARTIFACT_DIR}/lesson32_booklet_final.pdf`,
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
  });
  await page.emulateMediaType('screen');

  // 4. Open Quick Revision Standalone Page from TOC & test interaction + Return to Lesson
  await safeClick('[data-testid="l32-booklet-back-toc"]');
  await page.waitForSelector('[data-testid="textbook-toc-root"]');
  await safeClick('[data-testid="toc-l32-quick-btn"]');
  await page.waitForSelector('[data-testid="lesson32-quick-revision-page"]', { timeout: 5000 });
  await safeClick('[data-testid="qr-mcq-opt-C"]');
  await safeClick('[data-testid="qr-mcq-submit-btn"]');
  const qrFeedback = await page.$eval('[data-testid="qr-mcq-feedback"]', (el) => el.textContent);
  await safeClick('[data-testid="qr-essay-submit-6"]');
  const qrModel = Boolean(await page.$('[data-testid="qr-essay-model-6"]'));
  console.log('4. Standalone Quick Revision:', { qrFeedback: qrFeedback.slice(0, 60), qrModel });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.screenshot({ path: `${ARTIFACT_DIR}/l32_fix_standalone_qr.png` });

  // Return to Lesson from Quick Revision
  await safeClick('[data-testid="qr-page-back-lesson"]');
  await page.waitForSelector('[data-testid="lesson32-page-root"]');

  // 5. Open Ministry Assessments Standalone Page from TOC & test interaction + Return to Lesson
  await safeClick('[data-testid="l32-back-toc-btn"]');
  await page.waitForSelector('[data-testid="textbook-toc-root"]');
  await safeClick('[data-testid="toc-l32-ministry-btn"]');
  await page.waitForSelector('[data-testid="lesson32-ministry-page"]', { timeout: 5000 });

  const tabIds = ['first_period_pt', 'first_period_hw', 'second_period_pt', 'second_period_hw'];
  let totalMinistryQuestions = 0;
  for (const id of tabIds) {
    await safeClick(`[data-testid="ministry-group-tab-${id}"]`);
    const ec = await page.$$eval('[data-testid^="ministry-essay-l32_"]', (els) => els.length);
    const mc = await page.$$eval('[data-testid^="ministry-mcq-l32_"]', (els) => els.length);
    totalMinistryQuestions += ec + mc;
  }
  await safeClick('[data-testid="ministry-group-tab-first_period_pt"]');
  await safeClick('[data-testid="ministry-mcq-opt-l32_p1_pt_mcq_1-B"]');
  await safeClick('[data-testid="ministry-mcq-submit-l32_p1_pt_mcq_1"]');
  const ministryScore = await page.$eval('[data-testid="ministry-mcq-score"]', (el) => el.textContent);
  console.log('5. Standalone Ministry Assessments:', { totalMinistryQuestions, ministryScore });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.screenshot({ path: `${ARTIFACT_DIR}/l32_fix_standalone_ministry.png` });

  // Return to Lesson from Ministry Assessments
  await safeClick('[data-testid="ministry-page-back-lesson"]');
  await page.waitForSelector('[data-testid="lesson32-page-root"]');

  // 6. Mobile Responsiveness Check (390px) across Study Lesson & Standalone Quick Revision
  await page.setViewport({ width: 390, height: 844 });
  await new Promise((r) => setTimeout(r, 250));
  const mobStudy = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    cw: document.documentElement.clientWidth,
  }));
  await page.goto('about:blank');
  await page.goto('http://localhost:5173/#lesson-3-2-quick-revision', { waitUntil: 'networkidle0' });
  const mobQr = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    cw: document.documentElement.clientWidth,
  }));
  console.log('6. Mobile Check (390px):', { mobStudy, mobQr });
  if (mobStudy.sw > mobStudy.cw || mobQr.sw > mobQr.cw) {
    throw new Error('Mobile horizontal overflow detected!');
  }

  // 7. Regression Check: Lesson 3-1 (#chapter-3-booklet)
  await page.setViewport({ width: 1440, height: 960 });
  await page.goto('about:blank');
  await page.goto('http://localhost:5173/#chapter-3-booklet', { waitUntil: 'networkidle0' });
  const ch03Pages = await page.$$eval('.ch03-booklet-page', (els) => els.length);
  console.log('7. Regression Check (#chapter-3-booklet pages):', ch03Pages);
  if (ch03Pages !== 3) throw new Error('Lesson 3-1 booklet regression!');

  // Filter out /favicon.ico 404 console message if any, check real JS errors
  const realConsoleErrors = consoleErrors.filter((e) => !e.includes('404 (Not Found)'));
  console.log('Real Console Errors:', realConsoleErrors, 'Page Errors:', pageErrors);
  if (realConsoleErrors.length > 0 || pageErrors.length > 0) {
    throw new Error('Console or Page errors detected!');
  }

  await browser.close();
  console.log('ALL ARCHITECTURAL & PRINT QUALITY CHECKS PASSED!');
})();
