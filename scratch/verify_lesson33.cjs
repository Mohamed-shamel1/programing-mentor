const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');
const { execSync } = require('child_process');

const ARTIFACT_DIR = 'C:/Users/DELL/.gemini/antigravity/brain/89024bdb-4295-4b43-bbdf-7b3c6ac7edd6';
const BASE_URL = 'http://localhost:5173';
const CHROME_PATH = 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe';

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const consoleErrors = [];
  const pageErrors = [];
  const failedUrls = [];

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1366, height: 900 });

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const text = msg.text();
        if (!text.includes('404 (Not Found)')) consoleErrors.push(text);
      }
    });
    page.on('pageerror', (err) => {
      pageErrors.push(err.message);
    });
    page.on('response', (res) => {
      if (res.status() >= 400 && !res.url().endsWith('/favicon.ico')) {
        failedUrls.push(`${res.status()} ${res.url()}`);
      }
    });

    // 1. Load TOC & Verify Lesson 3-3 links
    await page.goto(BASE_URL, { waitUntil: 'networkidle0' });
    await page.waitForSelector('[data-testid="toc-l33-study-btn"]');
    await page.$eval('[data-testid="toc-subactions-3-3"]', (el) => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'l33_toc_unit03.png'), fullPage: false });

    const tocSubIds = [
      'toc-l33-study-btn',
      'toc-l33-booklet-btn',
      'toc-l33-demo-btn',
      'toc-l33-quick-btn',
      'toc-l33-ministry-btn',
      'toc-l33-tree-first_period_pt',
      'toc-l33-tree-first_period_hw',
      'toc-l33-tree-second_period_pt',
      'toc-l33-tree-second_period_hw',
      'toc-l33-tree-third_period_model_a',
      'toc-l33-tree-third_period_model_b',
      'toc-l33-tree-third_period_model_c',
    ];
    for (const tid of tocSubIds) {
      const exists = await page.$(`[data-testid="${tid}"]`);
      if (!exists) throw new Error(`Missing TOC button: ${tid}`);
    }
    console.log('PASS: All 12 TOC Lesson 3-3 entry buttons & Ministry Period links present.');

    // 2. Navigate to Study Lesson 3-3 & check images + zero inline assessments
    await page.click('[data-testid="toc-l33-study-btn"]');
    await page.waitForSelector('[data-testid="lesson33-page-root"]');
    await page.evaluate(() => new Promise((r) => setTimeout(r, 300)));

    const brokenImages = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('[data-testid="lesson33-page-root"] img'));
      return imgs.filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.src);
    });
    if (brokenImages.length > 0) {
      throw new Error(`Broken images on Study Lesson 3-3: ${brokenImages.join(', ')}`);
    }
    console.log('PASS: All official textbook images loaded properly on Study Lesson.');

    const inlineQuizLeak = await page.$('[data-testid="lesson33-quick-revision-body"], [data-testid="lesson33-ministry-body"]');
    if (inlineQuizLeak) {
      throw new Error('FAIL: Assessments leaked inside Study Lesson page!');
    }
    console.log('PASS: Zero inline quizzes inside Study Lesson 3-3.');

    // Screenshot Study Hero & Demo
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'l33_study_hero.png'), fullPage: false });

    // 3. Test Interactive 3-Stage Registration Demo
    await page.$eval('[data-testid="l33-interactive-demo"]', (el) => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.click('[data-testid="demo-stage-2-btn"]');
    await page.waitForSelector('[data-testid="demo-css-before-btn"]');
    await page.click('[data-testid="demo-css-before-btn"]');
    await page.click('[data-testid="demo-css-after-btn"]');

    await page.click('[data-testid="demo-stage-3-btn"]');
    await page.waitForSelector('[data-testid="demo-registered-count"]');
    // Test invalid email validation (select-all + backspace reliably)
    await page.$eval('[data-testid="demo-input-email"]', (el) => el.select());
    await page.keyboard.press('Backspace');
    await page.type('[data-testid="demo-input-email"]', 'invalid-email');
    await page.click('[data-testid="demo-register-submit"]');
    const errText = await page.$eval('[data-testid="demo-status-message"]', (el) => el.textContent);
    if (!errText.includes('Validation Error')) throw new Error(`Expected validation error, got: ${errText}`);

    // Test valid email submission
    await page.$eval('[data-testid="demo-input-email"]', (el) => el.select());
    await page.keyboard.press('Backspace');
    await page.type('[data-testid="demo-input-email"]', 'ali.hassan@school.edu.eg');
    await page.click('[data-testid="demo-register-submit"]');
    const okText = await page.$eval('[data-testid="demo-status-message"]', (el) => el.textContent);
    const countText = await page.$eval('[data-testid="demo-registered-count"]', (el) => el.textContent);
    if (!okText.includes('Registration Successful') || !countText.includes('2')) {
      throw new Error(`Expected success and count=2, got: ${okText} / ${countText}`);
    }
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'l33_interactive_demo.png'), fullPage: false });
    console.log('PASS: 3-Stage Student Registration interactive demo works 100% locally.');

    // Test Responsive Mini-Demo toggle
    await page.click('[data-testid="resp-toggle-mobile"]');
    const viewMode = await page.$eval('.l33-resp-stage', (el) => el.getAttribute('data-view-mode'));
    if (viewMode !== 'mobile') throw new Error('Responsive preview mobile switch failed');
    await page.click('[data-testid="resp-toggle-desktop"]');

    // 4. Test Print from Study Lesson (PDF generation)
    const studyPdfPath = path.join(ARTIFACT_DIR, 'lesson33_from_study.pdf');
    await page.pdf({
      path: studyPdfPath,
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
    });

    // 5. Open Standalone Booklet Preview & test Zoom + PDF Export + Page Overflow metrics
    await page.click('[data-testid="l33-open-booklet-btn"]');
    await page.waitForSelector('[data-testid="lesson33-booklet-root"]');
    await page.evaluate(() => new Promise((r) => setTimeout(r, 300)));

    // Measure overflow & check each A4 page height vs 297mm (~1122.5px)
    const a4Metrics = await page.evaluate(() => {
      const pages = Array.from(document.querySelectorAll('.l33-a4-page'));
      return pages.map((p, idx) => {
        const rect = p.getBoundingClientRect();
        return {
          page: idx + 1,
          clientHeight: p.clientHeight,
          scrollHeight: p.scrollHeight,
          overflowPx: p.scrollHeight - p.clientHeight,
          widthPx: Math.round(rect.width),
        };
      });
    });
    console.log('A4 Booklet Metrics:', JSON.stringify(a4Metrics));
    for (const m of a4Metrics) {
      if (m.overflowPx > 2) {
        throw new Error(`A4 Booklet Page ${m.page} overflows by ${m.overflowPx}px! (scrollHeight=${m.scrollHeight}, clientHeight=${m.clientHeight})`);
      }
    }

    // Screenshot each booklet page cleanly
    for (let i = 1; i <= 3; i++) {
      const el = await page.$(`#l33-booklet-page-${i}`);
      await el.screenshot({ path: path.join(ARTIFACT_DIR, `l33_booklet_p${i}.png`) });
    }

    // Apply zoom 70% before printing to verify zoom invariance in @media print!
    await page.click('[data-testid="lesson33-booklet-root"] button:has-text("−")').catch(async () => {
      const minusBtn = await page.$('.l33-booklet-toolbar button');
      // click zoom out twice cleanly by finding − button text
      await page.evaluate(() => {
        const btns = Array.from(document.querySelectorAll('.l33-booklet-toolbar button'));
        const dec = btns.find((b) => b.textContent.trim() === '−');
        if (dec) { dec.click(); dec.click(); }
      });
    });

    const bookletPdfPath = path.join(ARTIFACT_DIR, 'lesson33_booklet_final.pdf');
    await page.pdf({
      path: bookletPdfPath,
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
    });

    // Verify both PDFs have strictly 3 A4 Portrait pages using Python pypdf
    const pdfCheckOut = execSync(
      `python -c "import pypdf; r1=pypdf.PdfReader(r'${studyPdfPath}'); r2=pypdf.PdfReader(r'${bookletPdfPath}'); print(len(r1.pages), round(float(r1.pages[0].mediabox.width),2), round(float(r1.pages[0].mediabox.height),2), len(r2.pages), round(float(r2.pages[0].mediabox.width),2), round(float(r2.pages[0].mediabox.height),2))"`
    ).toString().trim();
    console.log('PDF Page Count & Dimensions Check:', pdfCheckOut);
    const [p1Count, w1, h1, p2Count] = pdfCheckOut.split(' ').map(Number);
    if (p1Count !== 3 || p2Count !== 3 || w1 > h1) {
      throw new Error(`Invalid PDF dimensions or page count! Got: ${pdfCheckOut}`);
    }

    // 6. Test Independent Quick Revision (10 Questions)
    await page.click('[data-testid="l33-booklet-back-lesson"]');
    await page.waitForSelector('[data-testid="l33-card-open-qr"]');
    await page.click('[data-testid="l33-card-open-qr"]');
    await page.waitForSelector('[data-testid="lesson33-quick-revision-page"]');

    // Solve 1 MCQ & verify score updates from 0 to 1
    await page.click('[data-testid="qr-mcq-l33-qr-m1"] button:nth-child(3)'); // option C
    await page.click('[data-testid="submit-qr-mcq-l33-qr-m1"]');
    const qrScoreText = await page.$eval('[data-testid="l33-qr-mcq-score"]', (el) => el.textContent);
    if (!qrScoreText.startsWith('1 / 5')) {
      throw new Error(`Expected Quick Revision score 1 / 5, got: ${qrScoreText}`);
    }

    // Switch to Essay tab & reveal 1 Essay model answer
    await page.click('[data-testid="l33-qr-tab-essay"]');
    await page.click('[data-testid="reveal-qr-essay-l33-qr-e1"]');
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'l33_quick_revision.png'), fullPage: false });

    // 7. Test Independent Ministry Assessments (40 Official Questions across 7 groups)
    await page.click('[data-testid="l33-qr-to-ministry"]');
    await page.waitForSelector('[data-testid="lesson33-ministry-page"]');

    const groupIds = [
      'first_period_pt',
      'first_period_hw',
      'second_period_pt',
      'second_period_hw',
      'third_period_model_a',
      'third_period_model_b',
      'third_period_model_c',
    ];
    let countedQuestions = 0;
    for (const gid of groupIds) {
      await page.click(`[data-testid="ministry-tab-${gid}"]`);
      const count = await page.evaluate(() => {
        return document.querySelectorAll('.l33-question-card').length;
      });
      countedQuestions += count;
    }
    if (countedQuestions !== 40) {
      throw new Error(`Expected 40 Ministry Questions across 7 groups, got ${countedQuestions}`);
    }
    console.log('PASS: Verified all 40 Official Ministry Questions across First, Second, and Third Period (Models A/B/C).');
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'l33_ministry_page.png'), fullPage: false });

    // Launch Teacher Presentation Mode from Ministry Assessments & verify Next auto-resets reveal!
    await page.click('[data-testid="l33-ministry-teacher-btn"]');
    await page.waitForSelector('[data-testid="interactive-stage-container"]');
    await page.click('[data-testid="toggle-model-answer-btn"]');
    await page.waitForSelector('[data-testid="model-answer-card"]');
    // Press ArrowLeft (Next) and confirm reveal resets
    await page.keyboard.press('ArrowLeft');
    const leakedReveal = await page.$('[data-testid="model-answer-card"]');
    if (leakedReveal) throw new Error('FAIL: Teacher stage did not auto-hide model answer on question change');
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'l33_teacher_stage.png'), fullPage: false });
    await page.click('[data-testid="back-to-selector-btn"]');

    // 8. Check Mobile 390px Horizontal Overflow on Study Lesson + TOC
    await page.setViewport({ width: 390, height: 844 });
    await page.click('[data-testid="l33-ministry-back-lesson"]');
    await page.waitForSelector('[data-testid="lesson33-page-root"]');
    await page.evaluate(() => new Promise((r) => setTimeout(r, 200)));
    const mobileOverflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (mobileOverflow > 2) {
      throw new Error(`Mobile 390px horizontal overflow on Study Lesson 3-3: ${mobileOverflow}px`);
    }
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'l33_mobile_390px.png'), fullPage: false });

    // 9. Regression Check: Lesson 3-2 still loads cleanly
    await page.setViewport({ width: 1366, height: 900 });
    await page.click('[data-testid="l33-back-toc-btn"]');
    await page.waitForSelector('[data-testid="toc-l32-study-btn"]');
    await page.click('[data-testid="toc-l32-study-btn"]');
    await page.waitForSelector('[data-testid="lesson32-page-root"]');

    if (consoleErrors.length > 0 || pageErrors.length > 0 || failedUrls.length > 0) {
      throw new Error(`Console/Page Errors detected: ${JSON.stringify({ consoleErrors, pageErrors, failedUrls })}`);
    }

    console.log('ALL VERIFICATION CHECKS PASSED SUCCESSFULLY!');
  } finally {
    await browser.close();
  }
})();
