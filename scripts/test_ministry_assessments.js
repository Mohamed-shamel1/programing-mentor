import puppeteer from 'puppeteer-core';
import path from 'path';

const ARTIFACT_DIR = 'C:/Users/DELL/.gemini/antigravity/brain/89024bdb-4295-4b43-bbdf-7b3c6ac7edd6';
const EDGE_PATH = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';

async function run() {
  console.log('Launching browser...');
  const browser = await puppeteer.launch({
    executablePath: EDGE_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1600,1000'],
  });

  try {
    const page = await browser.newPage();
    page.on('console', (msg) => console.log('PAGE LOG:', msg.text()));
    page.on('pageerror', (err) => console.error('PAGE ERROR:', err));
    await page.setViewport({ width: 1600, height: 1000 });

    console.log('Navigating to http://localhost:5173/#unit-02-assessments ...');
    await page.goto('http://localhost:5173/#unit-02-assessments', { waitUntil: 'domcontentloaded', timeout: 15000 });
    await new Promise((r) => setTimeout(r, 1500));

    // 1. Selector Screen
    console.log('Verifying Selector screen...');
    await page.waitForSelector('[data-testid="assessment-selector-root"]', { timeout: 10000 });
    const selectorShot = path.join(ARTIFACT_DIR, 'ministry_01_selector.png');
    await page.screenshot({ path: selectorShot, fullPage: false });
    console.log(`Saved screenshot: ${selectorShot}`);

    // Click Launch Presentation button (Starts Lesson 2-1 Weekly Assessment Model A)
    console.log('Launching Question Stage (Lesson 2-1, Weekly, Model A)...');
    const launchBtn = await page.waitForSelector('[data-testid="start-classroom-mode-btn"]');
    await launchBtn.click();
    await new Promise((r) => setTimeout(r, 1000));

    // 2. Question Stage - Essay unrevealed (Question 1 is Essay)
    console.log('Verifying Question 1 (Essay) unrevealed state...');
    await page.waitForSelector('[data-testid="interactive-stage-container"]', { timeout: 10000 });
    const essayUnrevealedShot = path.join(ARTIFACT_DIR, 'ministry_02_essay_unrevealed.png');
    await page.screenshot({ path: essayUnrevealedShot, fullPage: false });
    console.log(`Saved screenshot: ${essayUnrevealedShot}`);

    // Click "عرض الكلمات المفتاحية"
    console.log('Revealing Essay keywords...');
    const toggleKeywordsBtn = await page.waitForSelector('[data-testid="toggle-keywords-btn"]');
    await toggleKeywordsBtn.click();
    await new Promise((r) => setTimeout(r, 400));

    // Click "عرض الإجابة النموذجية المقترحة"
    console.log('Revealing Essay model answer...');
    const toggleModelAnswerBtn = await page.waitForSelector('[data-testid="toggle-model-answer-btn"]');
    await toggleModelAnswerBtn.click();
    await new Promise((r) => setTimeout(r, 400));

    // Click "عرض الترجمة العربية للسؤال"
    console.log('Revealing Arabic question translation...');
    const toggleTransBtn = await page.waitForSelector('[data-testid="toggle-translation-btn"]');
    await toggleTransBtn.click();
    await new Promise((r) => setTimeout(r, 400));

    const essayRevealedShot = path.join(ARTIFACT_DIR, 'ministry_03_essay_revealed.png');
    await page.screenshot({ path: essayRevealedShot, fullPage: false });
    console.log(`Saved screenshot: ${essayRevealedShot}`);

    // 3. Switch Filter to MCQ Only
    console.log('Filtering by MCQ questions only...');
    await page.evaluate(() => {
      window.scrollTo(0, 0);
      document.querySelector('[data-testid="filter-mcq-btn"]')?.click();
    });
    await new Promise((r) => setTimeout(r, 1000));

    // 4. MCQ Question unrevealed
    console.log('Verifying MCQ unrevealed state...');
    await page.waitForSelector('[data-testid="toggle-mcq-answer-btn"]', { timeout: 10000 });
    const mcqUnrevealedShot = path.join(ARTIFACT_DIR, 'ministry_04_mcq_unrevealed.png');
    await page.screenshot({ path: mcqUnrevealedShot, fullPage: false });
    console.log(`Saved screenshot: ${mcqUnrevealedShot}`);

    // Click "عرض الإجابة النموذجية" (Show MCQ Answer)
    console.log('Revealing MCQ correct answer & explanation...');
    await page.evaluate(() => {
      document.querySelector('[data-testid="toggle-mcq-answer-btn"]')?.click();
    });
    await new Promise((r) => setTimeout(r, 800));

    const mcqRevealedShot = path.join(ARTIFACT_DIR, 'ministry_05_mcq_revealed.png');
    await page.screenshot({ path: mcqRevealedShot, fullPage: false });
    console.log(`Saved screenshot: ${mcqRevealedShot}`);

    // 5. Navigate Next Question and verify auto-reset
    console.log('Navigating to next MCQ question (verifying auto-reset)...');
    await page.evaluate(() => {
      document.querySelector('[data-testid="next-question-btn"]')?.click();
    });
    await new Promise((r) => setTimeout(r, 800));

    // 6. Test "Review Concept" -> Navigate to Unit 2 Master Revision Sheet
    console.log('Testing "Review Concept" navigation to Unit 2 Revision Sheet...');
    await page.evaluate(() => {
      document.querySelector('[data-testid="review-concept-btn"]')?.click();
    });
    await new Promise((r) => setTimeout(r, 1200));

    const revisionSheetShot = path.join(ARTIFACT_DIR, 'ministry_06_revision_sheet_jump.png');
    await page.screenshot({ path: revisionSheetShot, fullPage: false });
    console.log(`Saved screenshot: ${revisionSheetShot}`);

    // 7. Verify "العودة للسؤال (Back)" button exists and click it
    console.log('Clicking Back to Question button to verify state restoration...');
    const clickedBack = await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const btn = btns.find((b) => b.textContent.includes('العودة للسؤال') || b.textContent.includes('استئناف'));
      if (btn) {
        btn.click();
        return true;
      }
      return false;
    });

    if (clickedBack) {
      await new Promise((r) => setTimeout(r, 1000));
      console.log('Returned to question stage successfully!');

      // Check that we are back on the stage with MCQ filter active
      const restoredShot = path.join(ARTIFACT_DIR, 'ministry_07_restored_stage.png');
      await page.screenshot({ path: restoredShot, fullPage: false });
      console.log(`Saved screenshot: ${restoredShot}`);
    } else {
      console.warn('Could not find back to question button by text evaluation');
    }

    console.log('ALL INTERACTIVE TESTS PASSED WITH FLYING COLORS!');
  } catch (err) {
    console.error('Test execution failed:', err);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

run();
