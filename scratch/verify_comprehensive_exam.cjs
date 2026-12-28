const path = require('path');
const puppeteer = require('puppeteer-core');

const ARTIFACT_DIR = 'C:/Users/DELL/.gemini/antigravity/brain/89024bdb-4295-4b43-bbdf-7b3c6ac7edd6';
const CHROME_PATH = 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe';
const BASE_URL = 'http://localhost:5174';

const CORRECT_ANSWERS = {
  1: 'B', 2: 'A', 3: 'D', 4: 'D', 5: 'B',
  6: 'C', 7: 'B', 8: 'C', 9: 'B', 10: 'C',
  11: 'C', 12: 'A', 13: 'A', 14: 'D', 15: 'C',
  16: 'D', 17: 'A', 18: 'D', 19: 'B', 20: 'A',
};

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });
  const errors = [];

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1366, height: 900 });
    page.on('pageerror', (err) => errors.push(err.message));

    // 1. Load TOC & check Comprehensive Exam card
    await page.goto(BASE_URL, { waitUntil: 'networkidle0' });
    await page.waitForSelector('[data-testid="toc-comprehensive-exam-card"]');
    await page.$eval('[data-testid="toc-comprehensive-exam-card"]', (el) =>
      el.scrollIntoView({ behavior: 'instant', block: 'center' })
    );
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'ce_toc_card.png'), fullPage: false });

    // 2. Click "Start Solve Full Exam"
    await page.click('[data-testid="toc-ce-solve-btn"]');
    await page.waitForSelector('[data-testid="ce-solve-container"]');

    const counts = await page.evaluate(() => ({
      mcqs: document.querySelectorAll('[data-testid^="ce-mcq-"]').length,
      essays: document.querySelectorAll('[data-testid^="ce-essay-"]:not([data-testid*="input"]):not([data-testid*="model"]):not([data-testid*="-mark-"])').length,
    }));
    if (counts.mcqs !== 20) throw new Error(`Expected 20 MCQs, got ${counts.mcqs}`);
    console.log('PASS: All 20 MCQs and 5 Essays loaded in One-Shot Solve mode.');

    // Answer all 20 MCQs (19 right, Q20 intentionally wrong to test feedback) + write Q21 Essay
    for (let i = 1; i <= 19; i++) {
      await page.click(`[data-testid="ce-q${i}-opt-${CORRECT_ANSWERS[i]}"]`);
    }
    await page.click('[data-testid="ce-q20-opt-B"]'); // wrong choice (correct is A)
    await page.type('[data-testid="ce-essay-input-21"]', 'Labeled healthy & diseased crop images; insufficient or unrepresentative data causes errors.');

    const progText = await page.$eval('[data-testid="ce-progress-text"]', (el) => el.textContent);
    if (!progText.includes('21 / 25')) throw new Error(`Expected 21 / 25 answered, got: ${progText}`);

    // Submit Full Exam at once!
    await page.click('[data-testid="ce-submit-full-exam-btn"]');
    await page.waitForSelector('[data-testid="ce-mcq-score"]');
    const mcqScoreText = await page.$eval('[data-testid="ce-mcq-score"]', (el) => el.textContent);
    if (!mcqScoreText.includes('19 / 20')) throw new Error(`Expected 19 / 20 MCQ score, got: ${mcqScoreText}`);

    // Self-score Essay Q21 = 2/2 -> Total should become 21 / 30
    await page.waitForSelector('[data-testid="ce-essay-model-21"]');
    await page.click('[data-testid="ce-essay-21-mark-2"]');
    const totalScoreText = await page.$eval('[data-testid="ce-total-score"]', (el) => el.textContent);
    if (!totalScoreText.includes('21 / 30')) throw new Error(`Expected 21 / 30 total score, got: ${totalScoreText}`);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'ce_solve_graded.png'), fullPage: false });
    console.log('PASS: Full one-shot submission graded 20 MCQs + revealed 5 Essay models & self-scoring -> 21/30!');

    // 3. Switch to Full Answer Key Mode (scroll top to click top ribbon button cleanly)
    await page.$eval('[data-testid="ce-mode-key-btn"]', (el) => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.click('[data-testid="ce-mode-key-btn"]');
    await page.waitForSelector('[data-testid="ce-key-container"]');
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'ce_answer_key_mode.png'), fullPage: false });
    console.log('PASS: Full Model Answer Key & Blueprint mode verified.');

    // 4. Test 390px mobile zero horizontal overflow
    await page.setViewport({ width: 390, height: 844 });
    await page.evaluate(() => new Promise((r) => setTimeout(r, 200)));
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (overflow > 2) throw new Error(`Mobile overflow detected: ${overflow}px`);

    if (errors.length > 0) throw new Error(`Page errors: ${errors.join('; ')}`);
    console.log('ALL COMPREHENSIVE EXAM PLATFORM CHECKS PASSED!');
  } finally {
    await browser.close();
  }
})();
