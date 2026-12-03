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
    if (res.status() >= 400) console.log('HTTP ERROR:', res.status(), res.url());
  });
  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
  });

  await page.setViewport({ width: 1440, height: 960 });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });

  // 1. Check TOC Unit 03 & Lesson 3-2
  const tocCheck = await page.evaluate(() => {
    const unit3 = document.getElementById('toc-unit-03');
    const rows = Array.from(unit3?.querySelectorAll('.toc-lesson-row') || []);
    const l32Row = rows.find((r) => r.textContent.includes('3-2'));
    return {
      unit3Exists: Boolean(unit3),
      l32Text: l32Row ? l32Row.textContent : '',
      l32IsDisabled: l32Row ? l32Row.classList.contains('disabled') : true,
    };
  });
  console.log('1. TOC Check:', JSON.stringify(tocCheck));
  if (!tocCheck.unit3Exists || tocCheck.l32IsDisabled) {
    throw new Error('Lesson 3-2 is missing or disabled in TOC!');
  }

  // Scroll Unit 3 into view & capture TOC screenshot
  await page.evaluate(() => document.getElementById('toc-unit-03')?.scrollIntoView({ block: 'center' }));
  await new Promise((r) => setTimeout(r, 300));
  await page.screenshot({ path: `${ARTIFACT_DIR}/l32_toc_unit03.png` });

  // 2. Click Lesson 3-2 row from TOC
  await page.evaluate(() => {
    const unit3 = document.getElementById('toc-unit-03');
    const rows = Array.from(unit3.querySelectorAll('.toc-lesson-row'));
    const l32Row = rows.find((r) => r.textContent.includes('3-2'));
    l32Row.click();
  });
  await page.waitForSelector('[data-testid="lesson32-page-root"]', { timeout: 5000 });
  await new Promise((r) => setTimeout(r, 600));

  // 3. Verify all sections & all 5 textbook images loaded properly
  const contentCheck = await page.evaluate(() => {
    const requiredIds = [
      'objectives',
      'section-1',
      'section-2',
      'section-3',
      'section-4',
      'section-5',
      'summary',
      'quick-revision',
      'ministry-assessments',
    ];
    const missingSections = requiredIds.filter((id) => !document.getElementById(id));
    const imgs = Array.from(document.querySelectorAll('.l32-paper img')).map((img) => ({
      src: img.getAttribute('src'),
      complete: img.complete,
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight,
    }));
    const tablesCount = document.querySelectorAll('.l32-table').length;
    const svgsCount = document.querySelectorAll('.l32-svg-card svg').length;
    return { missingSections, imgs, tablesCount, svgsCount };
  });
  console.log('2. Content & Visuals Check:', JSON.stringify(contentCheck, null, 2));
  if (contentCheck.missingSections.length > 0) {
    throw new Error('Missing sections: ' + contentCheck.missingSections.join(', '));
  }
  if (contentCheck.imgs.some((i) => !i.complete || i.naturalWidth === 0)) {
    throw new Error('One or more images failed to load!');
  }

  const safeClick = async (sel) => {
    await page.waitForSelector(sel, { timeout: 5000 });
    await page.$eval(sel, (el) => {
      el.scrollIntoView({ behavior: 'instant', block: 'center' });
      el.click();
    });
  };

  // Capture hero + sections screenshots
  await page.screenshot({ path: `${ARTIFACT_DIR}/l32_hero_objectives.png` });

  await page.evaluate(() => document.getElementById('summary')?.scrollIntoView({ behavior: 'instant', block: 'start' }));
  await new Promise((r) => setTimeout(r, 200));
  await page.screenshot({ path: `${ARTIFACT_DIR}/l32_api_summary.png` });

  // 4. Test Quick Revision (5 MCQs + 5 Essays = 10 questions)
  const qrEssayCount = await page.$$eval('[data-testid^="qr-essay-card-"]', (els) => els.length);
  const qrMcqAnswers = ['C', 'B', 'A', 'C', 'B'];
  for (let i = 0; i < qrMcqAnswers.length; i++) {
    await safeClick(`[data-testid="qr-mcq-step-${i + 1}"]`);
    await safeClick(`[data-testid="qr-mcq-opt-${qrMcqAnswers[i]}"]`);
    await safeClick('[data-testid="qr-mcq-submit-btn"]');
  }
  const qrScoreText = await page.$eval('[data-testid="qr-mcq-score"]', (el) => el.textContent);
  const qrSummaryExists = Boolean(await page.$('[data-testid="qr-mcq-final-summary"]'));

  // Test essay interaction
  await page.$eval('[data-testid="qr-essay-input-6"]', (el) => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
  await page.type('[data-testid="qr-essay-input-6"]', 'The mobile app sends an HTTP request and the server processes it and sends back a response.');
  await safeClick('[data-testid="qr-essay-submit-6"]');
  const qrModelVisible = Boolean(await page.$('[data-testid="qr-essay-model-6"]'));

  console.log('3. Quick Revision Check:', JSON.stringify({
    mcqCount: qrMcqAnswers.length,
    essayCount: qrEssayCount,
    totalQr: qrMcqAnswers.length + qrEssayCount,
    qrScoreText,
    qrSummaryExists,
    qrModelVisible,
  }));
  if (qrEssayCount !== 5 || !qrScoreText.includes('5 / 5') || !qrSummaryExists || !qrModelVisible) {
    throw new Error('Quick Revision verification failed!');
  }

  await page.evaluate(() => document.getElementById('quick-revision')?.scrollIntoView({ behavior: 'instant', block: 'start' }));
  await new Promise((r) => setTimeout(r, 200));
  await page.screenshot({ path: `${ARTIFACT_DIR}/l32_quick_revision.png` });

  // 5. Test Official Ministry Assessments (4 groups × [2 Essay + 2 MCQ] = 16 questions)
  const ministryGroups = [
    {
      id: 'first_period_pt',
      mcqs: [
        { qId: 'l32_p1_pt_mcq_1', ans: 'B' },
        { qId: 'l32_p1_pt_mcq_2', ans: 'B' },
      ],
      essayId: 'l32_p1_pt_essay_1',
    },
    {
      id: 'first_period_hw',
      mcqs: [
        { qId: 'l32_p1_hw_mcq_1', ans: 'B' },
        { qId: 'l32_p1_hw_mcq_2', ans: 'C' },
      ],
      essayId: 'l32_p1_hw_essay_1',
    },
    {
      id: 'second_period_pt',
      mcqs: [
        { qId: 'l32_p2_pt_mcq_1', ans: 'A' },
        { qId: 'l32_p2_pt_mcq_2', ans: 'B' },
      ],
      essayId: 'l32_p2_pt_essay_1',
    },
    {
      id: 'second_period_hw',
      mcqs: [
        { qId: 'l32_p2_hw_mcq_1', ans: 'B' },
        { qId: 'l32_p2_hw_mcq_2', ans: 'B' },
      ],
      essayId: 'l32_p2_hw_essay_1',
    },
  ];

  let totalEssaysVerified = 0;
  let totalMcqsVerified = 0;

  for (const grp of ministryGroups) {
    await safeClick(`[data-testid="ministry-group-tab-${grp.id}"]`);
    await page.waitForSelector(`[data-testid="ministry-group-panel-${grp.id}"]`);
    const eCount = await page.$$eval(`[data-testid^="ministry-essay-l32_"]`, (els) => els.length);
    const mCount = await page.$$eval(`[data-testid^="ministry-mcq-l32_"]`, (els) => els.length);
    totalEssaysVerified += eCount;
    totalMcqsVerified += mCount;

    for (const m of grp.mcqs) {
      await safeClick(`[data-testid="ministry-mcq-opt-${m.qId}-${m.ans}"]`);
      await safeClick(`[data-testid="ministry-mcq-submit-${m.qId}"]`);
    }

    await page.$eval(`[data-testid="ministry-essay-input-${grp.essayId}"]`, (el) => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.type(`[data-testid="ministry-essay-input-${grp.essayId}"]`, 'Student test answer');
    await safeClick(`[data-testid="ministry-essay-reveal-${grp.essayId}"]`);
    await page.waitForSelector(`[data-testid="ministry-essay-model-${grp.essayId}"]`, { timeout: 5000 });
  }

  const ministryScoreText = await page.$eval('[data-testid="ministry-mcq-score"]', (el) => el.textContent);
  const ministrySummaryVisible = Boolean(await page.$('[data-testid="ministry-final-summary"]'));

  console.log('4. Ministry Assessments Check:', JSON.stringify({
    groupsCount: ministryGroups.length,
    totalEssaysVerified,
    totalMcqsVerified,
    totalOfficialQuestions: totalEssaysVerified + totalMcqsVerified,
    ministryScoreText,
    ministrySummaryVisible,
  }));

  if (totalEssaysVerified !== 8 || totalMcqsVerified !== 8 || !ministryScoreText.includes('8 / 8') || !ministrySummaryVisible) {
    throw new Error('Ministry Assessments verification failed!');
  }

  await page.evaluate(() => document.getElementById('ministry-assessments')?.scrollIntoView({ block: 'start' }));
  await new Promise((r) => setTimeout(r, 300));
  await page.screenshot({ path: `${ARTIFACT_DIR}/l32_ministry_assessments.png` });

  // 6. Mobile responsiveness check (390px)
  await page.setViewport({ width: 390, height: 844 });
  await new Promise((r) => setTimeout(r, 300));
  const mobileOverflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    hasHorizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
  }));
  console.log('5. Mobile Check (390px):', JSON.stringify(mobileOverflow));
  await page.screenshot({ path: `${ARTIFACT_DIR}/l32_mobile_390px.png` });
  if (mobileOverflow.hasHorizontalOverflow) {
    throw new Error('Mobile horizontal overflow detected!');
  }

  // 7. Regression check: Back to TOC -> open Lesson 3-1 booklet & Lesson 2-1
  await page.setViewport({ width: 1440, height: 960 });
  await safeClick('[data-testid="l32-back-toc-btn"]');
  await page.waitForSelector('[data-testid="textbook-toc-root"]');
  await page.goto('about:blank');
  await page.goto('http://localhost:5173/#chapter-3-booklet', { waitUntil: 'networkidle0' });
  const ch03Exists = Boolean(await page.$('#ch03-page-1'));
  await page.goto('about:blank');
  await page.goto('http://localhost:5173/#lesson-2-1', { waitUntil: 'networkidle0' });
  const l21Exists = Boolean(await page.$('.https-handshake-flow-page'));
  console.log('6. Regression Check (#chapter-3-booklet, #lesson-2-1):', { ch03Exists, l21Exists });

  console.log('Console Errors:', consoleErrors);
  console.log('Page Errors:', pageErrors);
  if (consoleErrors.length > 0 || pageErrors.length > 0 || !ch03Exists || !l21Exists) {
    throw new Error('Console/Page errors or regression failure detected!');
  }

  await browser.close();
  console.log('ALL LESSON 3-2 VERIFICATIONS PASSED!');
})();
