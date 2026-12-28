const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');
const { execSync } = require('child_process');

const EXPORT_DIR = 'f:/programming-ai/exports';
const ARTIFACT_DIR = 'C:/Users/DELL/.gemini/antigravity/brain/89024bdb-4295-4b43-bbdf-7b3c6ac7edd6';
const CHROME_PATH = 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe';

fs.mkdirSync(EXPORT_DIR, { recursive: true });

// ============================================================================
// 25 QUESTIONS DATA — EXACT VERIFIED OFFICIAL WORDING & TEXTBOOK-BASED ITEMS
// ============================================================================
const MCQS = [
  {
    num: 1,
    lesson: '1-1',
    unit: 'Unit 1',
    difficulty: 'Easy',
    sourceType: 'Official Ministry',
    sourceRef: 'Official Ministry Assessment (p. 3 — Lesson 1-1, First Period PT)',
    skillType: 'Direct Knowledge',
    question:
      'Which of the following options represents the main technology or event associated with the 1970s and 1980s?',
    options: {
      A: 'The emergence of smartphones',
      B: 'The widespread use of personal computers (PCs)',
      C: 'The spread of cloud computing',
      D: 'The availability of the Internet for commercial use and the emergence of the World Wide Web',
    },
    correct: 'B',
    rationale: 'Personal computers (PCs) became widespread in the 1970s–1980s; WWW was 1990s; smartphones 2000s; cloud 2010s+.',
  },
  {
    num: 2,
    lesson: '1-2',
    unit: 'Unit 1',
    difficulty: 'Easy',
    sourceType: 'Official Ministry',
    sourceRef: 'Official Ministry Assessment (p. 10 — Lesson 1-2, First Period PT)',
    skillType: 'Concept Understanding',
    question:
      'What is Machine Learning in the context of the hierarchy of AI technologies?',
    options: {
      A: 'A branch of Artificial Intelligence in which models learn patterns from data.',
      B: 'A style that relies exclusively on unconnected neural networks.',
      C: 'A system for generating images and videos exclusively without training data.',
      D: 'A set of strictly programmed and fixed rules.',
    },
    correct: 'A',
    rationale: 'Machine Learning is a subfield of AI in which models automatically learn patterns from training data.',
  },
  {
    num: 3,
    lesson: '1-3',
    unit: 'Unit 1',
    difficulty: 'Easy',
    sourceType: 'Official Ministry',
    sourceRef: 'Official Ministry Assessment (p. 18 — Lesson 1-3, First Period HW)',
    skillType: 'Application',
    question:
      'Which of the following industrial sectors is associated with the task of Optimization of delivery routes?',
    options: {
      A: 'Healthcare',
      B: 'Agriculture',
      C: 'Manufacturing',
      D: 'Logistics',
    },
    correct: 'D',
    rationale: 'Logistics uses AI for demand forecasting and optimization of delivery routes.',
  },
  {
    num: 4,
    lesson: '1-1',
    unit: 'Unit 1',
    difficulty: 'Medium',
    sourceType: 'New (Textbook-Based)',
    sourceRef: 'Author-Crafted — Official Textbook (p. 6: Moore’s Law Physical Limits)',
    skillType: 'Concept Understanding',
    question:
      'As semiconductor engineers try to shrink transistors even further, which pair of physical phenomena limits continued miniaturization under Moore’s Law?',
    options: {
      A: 'Cloud synchronization delay and slow Internet bandwidth',
      B: 'Virtual reality immersion and digital overlay distortion',
      C: 'Algorithmic bias and unrepresentative training samples',
      D: 'Quantum tunneling effect and unintentional leakage current',
    },
    correct: 'D',
    rationale: 'Textbook p. 6 explicitly cites the quantum tunneling effect (electrons slipping through barriers) and leakage current.',
  },
  {
    num: 5,
    lesson: '2-1',
    unit: 'Unit 2',
    difficulty: 'Hard',
    sourceType: 'Official Ministry',
    sourceRef: 'Official Ministry Assessment (p. 30 — Lesson 2-1, First Period PT)',
    skillType: 'Concept Understanding',
    question:
      'Which of the following technologies is primarily used to encrypt session data quickly and efficiently after the handshake and security agreement have been completed?',
    options: {
      A: 'Public-key cryptography',
      B: 'Symmetric cryptography',
      C: 'Digital signature',
      D: 'Digital certificate',
    },
    correct: 'B',
    rationale: 'Public-key cryptography establishes the shared secret during the handshake, then fast symmetric cryptography encrypts the ongoing session data.',
  },
  {
    num: 6,
    lesson: '1-4',
    unit: 'Unit 1',
    difficulty: 'Easy',
    sourceType: 'Official Ministry',
    sourceRef: 'Official Ministry Assessment (p. 25 — Lesson 1-4, Second Period HW)',
    skillType: 'Direct Knowledge',
    question:
      'Among the fundamental principles of AI ethics, which principle requires avoiding unfair discrimination against any specific individual or group?',
    options: {
      A: 'Transparency',
      B: 'Accountability',
      C: 'Fairness',
      D: 'Privacy Protection',
    },
    correct: 'C',
    rationale: 'Fairness is defined in Textbook p. 28 as not unjustly discriminating against any particular person or group.',
  },
  {
    num: 7,
    lesson: '1-3',
    unit: 'Unit 1',
    difficulty: 'Medium',
    sourceType: 'Official Ministry',
    sourceRef: 'Official Ministry Assessment (p. 18 — Lesson 1-3, Second Period PT)',
    skillType: 'Application',
    question:
      'Which of the following represents the main task of Artificial Intelligence in the agricultural sector?',
    options: {
      A: 'Optimization of delivery routes',
      B: 'Predicting harvest time and detecting pests and diseases',
      C: 'Product quality inspection and predictive maintenance',
      D: 'Analyzing medical images and discovering drugs',
    },
    correct: 'B',
    rationale: 'Precision agriculture applies AI to drone/sensor imagery to predict harvest timing and detect pests or crop diseases early.',
  },
  {
    num: 8,
    lesson: '1-2',
    unit: 'Unit 1',
    difficulty: 'Medium',
    sourceType: 'New (Textbook-Based)',
    sourceRef: 'Author-Crafted — Official Textbook (p. 14: Traditional Programming vs. Machine Learning)',
    skillType: 'Comparisons',
    question:
      'An email provider notices that spammers keep changing their wording, making manual fixed keyword rules ineffective. Why does switching to Machine Learning solve this problem more effectively?',
    options: {
      A: 'Because traditional rules require deep neural networks with millions of sensors.',
      B: 'Because Machine Learning completely eliminates the need for any training examples.',
      C: 'Because Machine Learning models learn patterns directly from labeled examples to classify new unseen emails.',
      D: 'Because Machine Learning slows down the processor to inspect one word per hour.',
    },
    correct: 'C',
    rationale: 'Instead of hand-coding every explicit rule, ML learns patterns from labeled spam/ham datasets to generalize to new emails.',
  },
  {
    num: 9,
    lesson: '2-3',
    unit: 'Unit 2',
    difficulty: 'Medium',
    sourceType: 'Official Ministry',
    sourceRef: 'Official Ministry Assessment (p. 45 — Lesson 2-3, Second Period HW)',
    skillType: 'Concept Understanding',
    question:
      'What is meant by the term “Impact” in the context of risk assessment?',
    options: {
      A: 'The likelihood of the event occurring.',
      B: 'The amount of harm if the risk occurs.',
      C: 'The speed of response to the security incident.',
      D: 'The number of times the incident has occurred.',
    },
    correct: 'B',
    rationale: 'In Risk Assessment, Impact measures the magnitude of harm/damage caused if the threat materializes.',
  },
  {
    num: 10,
    lesson: '2-1',
    unit: 'Unit 2',
    difficulty: 'Medium',
    sourceType: 'Official Ministry',
    sourceRef: 'Official Ministry Assessment (p. 31 — Lesson 2-1, Second Period PT)',
    skillType: 'Concept Understanding',
    question:
      'Which technology helps the browser verify the identity of the server and the certificate’s association with the domain name it is connecting to?',
    options: {
      A: 'Symmetric cryptography',
      B: 'Digital signature',
      C: 'Digital certificate',
      D: 'Two-factor authentication',
    },
    correct: 'C',
    rationale: 'During the TLS handshake, the browser inspects the server’s digital certificate to confirm its identity and domain ownership.',
  },
  {
    num: 11,
    lesson: '2-2',
    unit: 'Unit 2',
    difficulty: 'Easy',
    sourceType: 'Official Ministry',
    sourceRef: 'Official Ministry Assessment (p. 36 — Lesson 2-2, First Period PT)',
    skillType: 'Direct Knowledge',
    question:
      'What is the term used for a system or program that monitors network traffic and allows or blocks it according to specific security rules?',
    options: {
      A: 'Virtual Private Network (VPN)',
      B: 'Demilitarized Zone (DMZ)',
      C: 'Firewall',
      D: 'Zero Trust Approach',
    },
    correct: 'C',
    rationale: 'A Firewall monitors incoming/outgoing network traffic and permits or blocks packets based on defined rules.',
  },
  {
    num: 12,
    lesson: '2-2',
    unit: 'Unit 2',
    difficulty: 'Medium',
    sourceType: 'Official Ministry',
    sourceRef: 'Official Ministry Assessment (p. 37 — Lesson 2-2, First Period HW)',
    skillType: 'Application',
    question:
      'Which of the following represents the most appropriate and common use of a Virtual Private Network (VPN) in modern work environments?',
    options: {
      A: 'Securely connecting to the organization’s network from home or while traveling and working remotely.',
      B: 'Protecting endpoint devices from viruses and automatically removing them without additional software.',
      C: 'Monitoring local network traffic and blocking spam email.',
      D: 'Providing platforms that allow users to publish and share content at very high speeds.',
    },
    correct: 'A',
    rationale: 'A VPN creates an encrypted logical private tunnel over a public network so remote employees can access company resources safely.',
  },
  {
    num: 13,
    lesson: '1-1',
    unit: 'Unit 1',
    difficulty: 'Hard',
    sourceType: 'New (Textbook-Based)',
    sourceRef: 'Author-Crafted — Official Textbook (p. 7: Autonomous Driving & Edge Computing)',
    skillType: 'Scenario-Based',
    question:
      'A self-driving vehicle detects a pedestrian stepping onto the road. Why must the vehicle process camera and sensor data using onboard Edge Computing instead of waiting for a remote Cloud server decision?',
    options: {
      A: 'Because even a small network transmission delay can increase accident risk, whereas edge computing processes data instantly on the vehicle.',
      B: 'Because cloud servers cannot store images and only support text messaging.',
      C: 'Because edge computing uses quantum superposition to replace vehicle sensors completely.',
      D: 'Because cloud computing disables all cameras inside autonomous cars.',
    },
    correct: 'A',
    rationale: 'Autonomous driving requires immediate local decisions on the device via Edge Computing because network round-trip latency to the cloud creates safety hazards.',
  },
  {
    num: 14,
    lesson: '2-1',
    unit: 'Unit 2',
    difficulty: 'Medium',
    sourceType: 'New (Textbook-Based)',
    sourceRef: 'Author-Crafted — Official Textbook (pp. 34–35: Hybrid Encryption in HTTPS)',
    skillType: 'Comparisons',
    question:
      'Why does an HTTPS connection combine BOTH public-key cryptography and symmetric cryptography rather than using public-key cryptography for the entire session?',
    options: {
      A: 'Public-key cryptography only works without a browser, while symmetric encryption does not use keys.',
      B: 'Symmetric cryptography verifies domain names, while public-key cryptography stores bank passwords.',
      C: 'Public-key cryptography removes the need for a TLS handshake or digital certificate.',
      D: 'Public-key cryptography safely exchanges the shared key during the handshake, while symmetric cryptography encrypts the remaining data much faster.',
    },
    correct: 'D',
    rationale: 'Public-key cryptography solves key exchange over an open network, while symmetric encryption handles bulk traffic quickly and efficiently.',
  },
  {
    num: 15,
    lesson: '1-2',
    unit: 'Unit 1',
    difficulty: 'Medium',
    sourceType: 'New (Textbook-Based)',
    sourceRef: 'Author-Crafted — Official Textbook (p. 15: Artificial Neural Networks)',
    skillType: 'Concept Understanding',
    question:
      'In an Artificial Neural Network (ANN), what actually changes during the training phase so that the network improves its predictions on new inputs?',
    options: {
      A: 'The monitor brightness and keyboard layout',
      B: 'The physical location of the computer inside the room',
      C: 'The connection weights linking artificial neurons across layers',
      D: 'The fixed explicit if-else rules written manually by the user',
    },
    correct: 'C',
    rationale: 'During ANN training, connection weights between neurons across input, hidden, and output layers are adjusted based on training errors.',
  },
  {
    num: 16,
    lesson: '2-2',
    unit: 'Unit 2',
    difficulty: 'Hard',
    sourceType: 'New (Textbook-Based)',
    sourceRef: 'Author-Crafted — Official Textbook (pp. 44–45: Zero Trust Approach)',
    skillType: 'Best Action',
    question:
      'An employee connects their laptop to the company’s internal office Wi-Fi and requests access to a confidential financial database. According to the Zero Trust Approach, how should the system respond?',
    options: {
      A: 'Grant full database access automatically because the laptop is physically inside the security perimeter.',
      B: 'Route the internal employee through the public DMZ web server without checking credentials.',
      C: 'Block every internal connection permanently even for authorized staff.',
      D: 'Verify the user’s identity, device condition, and access permissions before allowing access, rather than trusting internal location automatically.',
    },
    correct: 'D',
    rationale: 'Zero Trust assumes no implicit trust based on internal network location; every request requires continuous identity, device, and permission verification.',
  },
  {
    num: 17,
    lesson: '1-3',
    unit: 'Unit 1',
    difficulty: 'Medium',
    sourceType: 'New (Textbook-Based)',
    sourceRef: 'Author-Crafted — Official Textbook (pp. 20, 22–23: AI Capabilities & Human Judgment)',
    skillType: 'Best Action',
    question:
      'A hospital uses an AI image-diagnosis tool to highlight suspicious areas on chest X-rays. What is the safest and most appropriate way for the hospital to use this AI tool?',
    options: {
      A: 'Use the AI analysis as a diagnostic aid while relying on qualified physicians’ human judgment for the final decision.',
      B: 'Allow the AI system to prescribe medication automatically without any doctor reviewing the scan.',
      C: 'Stop checking patient privacy rules because medical AI systems never make mistakes.',
      D: 'Replace all hospital doctors immediately because AI excels at ethical and value judgments.',
    },
    correct: 'A',
    rationale: 'AI excels at pattern recognition in medical images, but human judgment and verification remain essential for final high-stakes clinical decisions.',
  },
  {
    num: 18,
    lesson: '1-4',
    unit: 'Unit 1',
    difficulty: 'Hard',
    sourceType: 'New (Textbook-Based)',
    sourceRef: 'Author-Crafted — Official Textbook (pp. 28–29: Black Box & XAI / Ethics)',
    skillType: 'Scenario-Based',
    question:
      'A bank’s AI loan model rejects an applicant, yet neither the developer nor the loan officer can explain which factors caused the rejection. Which problem does this illustrate, and which approach directly addresses it?',
    options: {
      A: 'Hallucination — addressed by faster quantum microprocessors',
      B: 'Copyright violation — addressed by replacing text with QR codes',
      C: 'Cashless payment failure — addressed by disabling online learning',
      D: 'The Black Box problem — addressed by Explainable AI (XAI) and Transparency',
    },
    correct: 'D',
    rationale: 'Opaque AI decision-making is the Black Box problem; Explainable AI (XAI) reveals the factors behind decisions to support Transparency.',
  },
  {
    num: 19,
    lesson: '2-3',
    unit: 'Unit 2',
    difficulty: 'Easy',
    sourceType: 'Official Ministry',
    sourceRef: 'Official Ministry Assessment (p. 46 — Lesson 2-3, Third Period Model A)',
    skillType: 'Direct Knowledge',
    question:
      'The stage used to limit the spread of damage and isolate the affected part is called:',
    options: {
      A: 'Preparation.',
      B: 'Containment.',
      C: 'Recovery.',
      D: 'Eradication.',
    },
    correct: 'B',
    rationale: 'Containment isolates compromised systems (e.g., disconnecting from the network) to stop damage from spreading.',
  },
  {
    num: 20,
    lesson: '2-3',
    unit: 'Unit 2',
    difficulty: 'Easy',
    sourceType: 'New (Textbook-Based)',
    sourceRef: 'Author-Crafted — Official Textbook (pp. 51–53: Risk Assessment Matrix)',
    skillType: 'Concept Understanding',
    question:
      'In the simplified Risk Assessment Matrix, how is the level (size) of a risk calculated, and which category receives top priority?',
    options: {
      A: 'Impact × Likelihood; risks with High Impact and High Likelihood are prioritized first.',
      B: 'Impact + Likelihood; risks with Low Impact and High Likelihood are ignored permanently.',
      C: 'Impact ÷ Likelihood; risks with Low Impact and Low Likelihood are addressed first.',
      D: 'Impact − Likelihood; only risks that have already occurred three times are assessed.',
    },
    correct: 'A',
    rationale: 'Textbook p. 53 defines Risk Size = Impact × Likelihood, prioritizing High Impact & High Likelihood risks first.',
  },
];

const ESSAYS = [
  {
    num: 21,
    lesson: '1-2',
    unit: 'Unit 1',
    difficulty: 'Medium',
    sourceType: 'Official Ministry',
    sourceRef: 'Official Ministry Assessment (p. 12 — Lesson 1-2, Second Period HW #1)',
    promptType: 'Scenario-Based',
    question:
      'Suppose a farmer wants to use an AI system to distinguish between images of healthy crops and those affected by diseases. Explain what type of data the system needs for training, and identify one factor that could cause its prediction to be incorrect.',
    modelAnswer:
      'The AI system needs labeled training images containing sufficient, diverse examples of both healthy crops and diseased crops (covering different crop varieties, growth stages, and disease types). Predictions may be incorrect if the training data is insufficient, biased/unrepresentative (e.g., missing a specific disease), or if new field photos differ in lighting or image quality.',
    rubric: [
      '1 mark: Identifies labeled, representative images of both healthy and diseased crops as required training data.',
      '1 mark: States a valid error cause (e.g., insufficient/unrepresentative training data, unseen disease type, or poor lighting/image quality).',
    ],
  },
  {
    num: 22,
    lesson: '1-1',
    unit: 'Unit 1',
    difficulty: 'Easy',
    sourceType: 'Official Ministry',
    sourceRef: 'Official Ministry Assessment (p. 4 — Lesson 1-1, Second Period PT #2)',
    promptType: 'Compare',
    question:
      'Briefly compare Augmented Reality (AR) and Virtual Reality (VR) in terms of their definitions and how they work.',
    modelAnswer:
      'Augmented Reality (AR) overlays digital information or virtual elements onto real-world images/scenes seen by the user (so the real world remains visible). In contrast, Virtual Reality (VR) places and immerses the user inside a completely computer-generated virtual environment that replaces the physical surroundings.',
    rubric: [
      '1 mark: Correctly defines AR as adding/overlaying digital elements onto real-world scenes.',
      '1 mark: Correctly defines VR as immersing the user in a fully computer-generated virtual environment.',
    ],
  },
  {
    num: 23,
    lesson: '1-4',
    unit: 'Unit 1',
    difficulty: 'Medium',
    sourceType: 'Official Ministry',
    sourceRef: 'Official Ministry Assessment (p. 25 — Lesson 1-4, Second Period PT #2)',
    promptType: 'Compare',
    question:
      'Compare briefly the concepts of responsibility and accountability in the context of artificial intelligence systems.',
    modelAnswer:
      'Responsibility defines the roles and duties assigned to each involved party—such as developers, operators, and users—when building or operating an AI system. Accountability refers to being answerable for the AI system’s decisions, actions, and harmful consequences based on those defined roles.',
    rubric: [
      '1 mark: Explains Responsibility as defining roles and duties across parties (developers, operators, users).',
      '1 mark: Explains Accountability as being answerable for AI decisions and their consequences.',
    ],
  },
  {
    num: 24,
    lesson: '2-1',
    unit: 'Unit 2',
    difficulty: 'Medium',
    sourceType: 'Official Ministry',
    sourceRef: 'Official Ministry Assessment (p. 30 — Lesson 2-1, First Period PT #2)',
    promptType: 'Explain & Distinguish',
    question:
      'Distinguish between the roles of Symmetric cryptography and public-key cryptography during an HTTPS connection.',
    modelAnswer:
      'Public-key cryptography (asymmetric) uses a public/private key pair during the initial TLS handshake to verify identity and securely exchange the shared secret key over an open network. Once agreed, Symmetric cryptography uses that single shared key to encrypt and decrypt the ongoing session data quickly and efficiently.',
    rubric: [
      '1 mark: Explains public-key cryptography’s role in the initial TLS handshake / secure key exchange.',
      '1 mark: Explains symmetric cryptography’s role in fast, efficient encryption of ongoing session data using the shared key.',
    ],
  },
  {
    num: 25,
    lesson: '2-3',
    unit: 'Unit 2',
    difficulty: 'Hard',
    sourceType: 'New (Textbook-Based)',
    sourceRef: 'Author-Crafted — Official Textbook (pp. 51 & 53: Incident Response Order)',
    promptType: 'Give Reasons / Scenario',
    question:
      'A school’s server is infected by malware that spreads across the internal network. Give two reasons why the IT team must complete Containment and Eradication BEFORE performing Recovery from clean backups.',
    modelAnswer:
      'First, Containment must come first to isolate the infected server and stop the malware from spreading further to healthy devices and backup destinations. Second, Eradication must completely remove the malware and its root cause before Recovery; otherwise, restoring files too early leaves the threat active in the system and the same infection will happen again.',
    rubric: [
      '1 mark: Explains Containment isolates the affected system to prevent spread to other machines/backups.',
      '1 mark: Explains Eradication removes the malware cause before Recovery so restored systems are not immediately re-infected.',
    ],
  },
];

// Self-verify Blueprint constraints programmatically before rendering!
(function assertBlueprint() {
  if (MCQS.length !== 20 || ESSAYS.length !== 5) throw new Error('Invalid counts');
  const all = [...MCQS, ...ESSAYS];
  const offCount = all.filter((q) => q.sourceType === 'Official Ministry').length;
  const newCount = all.filter((q) => q.sourceType !== 'Official Ministry').length;
  const diffCounts = all.reduce((acc, q) => {
    acc[q.difficulty] = (acc[q.difficulty] || 0) + 1;
    return acc;
  }, {});
  const lessonMcq = MCQS.reduce((a, q) => ((a[q.lesson] = (a[q.lesson] || 0) + 1), a), {});
  const lessonEss = ESSAYS.reduce((a, q) => ((a[q.lesson] = (a[q.lesson] || 0) + 1), a), {});
  const ansDist = MCQS.reduce((a, q) => ((a[q.correct] = (a[q.correct] || 0) + 1), a), {});
  console.log('Blueprint Audit:', {
    total: all.length,
    official: offCount,
    newStyled: newCount,
    diffCounts,
    lessonMcq,
    lessonEss,
    ansDist,
  });
  if (offCount !== 15 || newCount !== 10) throw new Error('Source split mismatch');
  if (diffCounts.Easy !== 8 || diffCounts.Medium !== 12 || diffCounts.Hard !== 5) {
    throw new Error('Difficulty split mismatch');
  }
})();

function renderMcqHtml(q) {
  return `
    <div class="q-item">
      <div class="q-stem">
        <span class="q-num">${q.num}.</span>
        <span class="q-text">${q.question}</span>
      </div>
      <div class="q-options">
        <div class="q-opt"><span class="opt-circle">A</span> <span>${q.options.A}</span></div>
        <div class="q-opt"><span class="opt-circle">B</span> <span>${q.options.B}</span></div>
        <div class="q-opt"><span class="opt-circle">C</span> <span>${q.options.C}</span></div>
        <div class="q-opt"><span class="opt-circle">D</span> <span>${q.options.D}</span></div>
      </div>
    </div>
  `;
}

function renderEssayHtml(q, linesCount = 5) {
  const lines = Array.from({ length: linesCount }, () => '<div class="answer-line"></div>').join('');
  return `
    <div class="essay-item">
      <div class="essay-head">
        <div class="q-stem">
          <span class="q-num">${q.num}.</span>
          <span class="q-text">${q.question}</span>
        </div>
        <span class="mark-pill">[2 Marks]</span>
      </div>
      <div class="answer-lines">
        ${lines}
      </div>
    </div>
  `;
}

const COMMON_BW_CSS = `
  @page {
    size: A4 portrait;
    margin: 0;
  }
  * {
    box-sizing: border-box;
  }
  html, body {
    margin: 0;
    padding: 0;
    background: #ffffff;
    color: #000000;
    font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .a4-sheet {
    width: 210mm;
    height: 297mm;
    padding: 11mm 13mm 10mm 13mm;
    background: #ffffff;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    page-break-after: always;
    break-after: page;
    position: relative;
  }
  .a4-sheet:last-child {
    page-break-after: avoid;
    break-after: avoid;
  }
  /* Formal Black & White Exam Header */
  .exam-header-box {
    border: 2px solid #000000;
    padding: 8px 12px;
    margin-bottom: 9px;
  }
  .header-top-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1.5px solid #000000;
    padding-bottom: 6px;
    margin-bottom: 7px;
  }
  .brand-title {
    font-size: 13pt;
    font-weight: 900;
    letter-spacing: 0.6px;
    text-transform: uppercase;
  }
  .subject-meta {
    text-align: right;
    font-size: 9pt;
    font-weight: 700;
    line-height: 1.3;
  }
  .exam-main-title {
    text-align: center;
    font-size: 12.5pt;
    font-weight: 900;
    margin: 0 0 7px 0;
    text-transform: uppercase;
    letter-spacing: 0.4px;
  }
  .student-fields-grid {
    display: grid;
    grid-template-columns: 2fr 1fr 1.1fr;
    gap: 8px 14px;
    font-size: 9pt;
    font-weight: 700;
    border-top: 1px solid #4b5563;
    padding-top: 6px;
  }
  .student-meta-sub {
    display: flex;
    justify-content: space-between;
    font-size: 8.8pt;
    font-weight: 700;
    margin-top: 5px;
    padding-top: 4px;
    border-top: 1px dotted #6b7280;
  }
  .field-line {
    display: flex;
    align-items: baseline;
    gap: 5px;
  }
  .blank-rule {
    flex: 1;
    border-bottom: 1px solid #000000;
    min-width: 40px;
    height: 12px;
  }
  .instructions-strip {
    background: #f3f4f6;
    border: 1px solid #374151;
    padding: 5px 10px;
    font-size: 8.5pt;
    margin-bottom: 10px;
    line-height: 1.35;
  }
  .section-bar {
    border-top: 2px solid #000000;
    border-bottom: 1.5px solid #000000;
    background: #f3f4f6;
    padding: 4.5px 9px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 9px;
  }
  .section-bar-title {
    font-size: 10.2pt;
    font-weight: 900;
    text-transform: uppercase;
  }
  .section-bar-marks {
    font-size: 9.2pt;
    font-weight: 800;
  }
  .cont-label {
    font-size: 8.5pt;
    font-weight: 700;
    color: #374151;
    border-bottom: 1px solid #9ca3af;
    padding-bottom: 3px;
    margin-bottom: 9px;
    display: flex;
    justify-content: space-between;
  }
  /* MCQ Questions */
  .q-item {
    margin-bottom: 9.5px;
    padding-bottom: 7.5px;
    border-bottom: 1px dotted #d1d5db;
  }
  .q-item:last-child {
    border-bottom: none;
  }
  .q-stem {
    font-size: 9.8pt;
    font-weight: 700;
    line-height: 1.35;
    margin-bottom: 5px;
    display: flex;
    gap: 6px;
  }
  .q-num {
    font-weight: 900;
    min-width: 22px;
  }
  .q-options {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4px 16px;
    padding-left: 24px;
    font-size: 9.1pt;
    line-height: 1.32;
  }
  .q-opt {
    display: flex;
    align-items: flex-start;
    gap: 6px;
  }
  .opt-circle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 15px;
    height: 15px;
    border: 1px solid #000000;
    border-radius: 50%;
    font-size: 7.8pt;
    font-weight: 800;
    flex-shrink: 0;
    margin-top: 1px;
  }
  /* Essay Questions */
  .essay-item {
    margin-bottom: 13px;
  }
  .essay-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 10px;
  }
  .mark-pill {
    border: 1px solid #000000;
    padding: 1px 6px;
    font-size: 8.2pt;
    font-weight: 800;
    white-space: nowrap;
  }
  .answer-lines {
    margin-top: 5px;
    padding-left: 24px;
  }
  .answer-line {
    border-bottom: 1px dashed #6b7280;
    height: 22px;
    width: 100%;
  }
  /* End & Footer */
  .end-box {
    margin-top: 10px;
    border: 1.5px solid #000000;
    padding: 7px 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 9pt;
    font-weight: 800;
  }
  .sheet-footer {
    margin-top: auto;
    border-top: 1px solid #000000;
    padding-top: 4px;
    display: flex;
    justify-content: space-between;
    gap: 12px;
    font-size: 8pt;
    color: #374151;
    font-weight: 600;
  }
  .sheet-footer span:last-child {
    white-space: nowrap;
  }
`;

// Build 4-page Student Exam HTML
const studentPagesHtml = `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="UTF-8" />
<title>THE MENTOR — Comprehensive Classroom Exam (Units 1 & 2)</title>
<style>${COMMON_BW_CSS}</style>
</head>
<body>

<!-- PAGE 1: HEADER + INSTRUCTIONS + SECTION A (Q1–Q6) -->
<section class="a4-sheet" data-page="1">
  <header class="exam-header-box">
    <div class="header-top-row">
      <div class="brand-title">THE MENTOR</div>
      <div class="subject-meta">
        <div>Programming &amp; Artificial Intelligence</div>
        <div>Second Secondary (Languages) — First Term</div>
      </div>
    </div>
    <h1 class="exam-main-title">Comprehensive Classroom Exam — Units 1 &amp; 2</h1>
    <div class="student-fields-grid">
      <div class="field-line"><span>Student Name:</span><span class="blank-rule"></span></div>
      <div class="field-line"><span>Class:</span><span class="blank-rule"></span></div>
      <div class="field-line"><span>Date:</span><span class="blank-rule"></span></div>
    </div>
    <div class="student-meta-sub">
      <span>Duration: 45 Minutes</span>
      <span>Scope: Unit 1 (IT &amp; Society) &amp; Unit 2 (Cybersecurity)</span>
      <span>Total Marks: 30 Marks</span>
    </div>
  </header>

  <div class="instructions-strip">
    <strong>Exam Instructions:</strong> Answer all <strong>25 questions</strong> cleanly in blue or black pen. Circle the single best option (<strong>A</strong>, <strong>B</strong>, <strong>C</strong>, or <strong>D</strong>) in Section A, and write clear, concise English answers on the lines provided in Section B.
  </div>

  <div class="section-bar">
    <span class="section-bar-title">Section A — Multiple Choice Questions (20 Questions)</span>
    <span class="section-bar-marks">20 × 1 = 20 Marks</span>
  </div>

  <div>
    ${MCQS.slice(0, 6).map(renderMcqHtml).join('')}
  </div>

  <footer class="sheet-footer">
    <span>THE MENTOR • Programming &amp; AI • Grade 11 (Languages)</span>
    <span>Student Copy — Comprehensive Exam (Units 1 &amp; 2)</span>
    <span>Page 1 of 4</span>
  </footer>
</section>

<!-- PAGE 2: SECTION A CONTINUED (Q7–Q13) -->
<section class="a4-sheet" data-page="2">
  <div class="cont-label">
    <span>Section A — Multiple Choice Questions (Continued)</span>
    <span>Questions 7 – 13</span>
  </div>

  <div>
    ${MCQS.slice(6, 13).map(renderMcqHtml).join('')}
  </div>

  <footer class="sheet-footer">
    <span>THE MENTOR • Programming &amp; AI • Grade 11 (Languages)</span>
    <span>Student Copy — Comprehensive Exam (Units 1 &amp; 2)</span>
    <span>Page 2 of 4</span>
  </footer>
</section>

<!-- PAGE 3: SECTION A CONTINUED (Q14–Q20) -->
<section class="a4-sheet" data-page="3">
  <div class="cont-label">
    <span>Section A — Multiple Choice Questions (Continued)</span>
    <span>Questions 14 – 20</span>
  </div>

  <div>
    ${MCQS.slice(13, 20).map(renderMcqHtml).join('')}
  </div>

  <footer class="sheet-footer">
    <span>THE MENTOR • Programming &amp; AI • Grade 11 (Languages)</span>
    <span>Student Copy — Comprehensive Exam (Units 1 &amp; 2)</span>
    <span>Page 3 of 4</span>
  </footer>
</section>

<!-- PAGE 4: SECTION B — ESSAY QUESTIONS (Q21–Q25) -->
<section class="a4-sheet" data-page="4">
  <div class="section-bar">
    <span class="section-bar-title">Section B — Short Essay Questions (5 Questions)</span>
    <span class="section-bar-marks">5 × 2 = 10 Marks</span>
  </div>

  <div>
    ${ESSAYS.map((q) => renderEssayHtml(q, 5)).join('')}
  </div>

  <div class="end-box">
    <span>*** End of Questions — Best of Luck ***</span>
    <span>Score: &nbsp; Sec A: ____ / 20 &nbsp;|&nbsp; Sec B: ____ / 10 &nbsp;|&nbsp; Total: ____ / 30</span>
  </div>

  <footer class="sheet-footer">
    <span>THE MENTOR • Programming &amp; AI • Grade 11 (Languages)</span>
    <span>Student Copy — Comprehensive Exam (Units 1 &amp; 2)</span>
    <span>Page 4 of 4</span>
  </footer>
</section>

</body>
</html>`;

// ============================================================================
// TEACHER ANSWER KEY HTML (SEPARATE 3-PAGE A4 B&W DOCUMENT)
// ============================================================================
const TEACHER_CSS = `
  ${COMMON_BW_CSS}
  .ak-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 8.2pt;
    margin-bottom: 8px;
  }
  .ak-table th {
    background: #e5e7eb;
    color: #000000;
    border: 1px solid #000000;
    padding: 4px 5px;
    text-align: left;
    font-weight: 900;
  }
  .ak-table td {
    border: 1px solid #4b5563;
    padding: 3.5px 5px;
    vertical-align: top;
    line-height: 1.28;
  }
  .ak-table tr:nth-child(even) td {
    background: #f9fafb;
  }
  .ans-badge {
    display: inline-block;
    border: 1.5px solid #000000;
    padding: 0 5px;
    font-weight: 900;
    font-size: 8.4pt;
    background: #ffffff;
  }
  .essay-key-card {
    border: 1px solid #000000;
    padding: 7px 10px;
    margin-bottom: 9px;
  }
  .essay-key-meta {
    display: flex;
    justify-content: space-between;
    font-size: 8pt;
    font-weight: 800;
    background: #f3f4f6;
    border-bottom: 1px solid #9ca3af;
    padding: 3px 6px;
    margin: -7px -10px 6px -10px;
  }
  .essay-key-q {
    font-size: 9pt;
    font-weight: 800;
    margin-bottom: 4px;
  }
  .essay-key-model {
    font-size: 8.6pt;
    line-height: 1.34;
    margin-bottom: 4px;
  }
  .essay-key-rubric {
    font-size: 8.2pt;
    border-top: 1px dashed #6b7280;
    padding-top: 3px;
    line-height: 1.32;
  }
`;

const blueprintRows = [
  ['Lesson 1-1: IT Development & Social Transformation', 'Q1, Q4, Q13', 'Q22', '4 (5 Marks)', '2 Off + 2 New'],
  ['Lesson 1-2: How AI Works', 'Q2, Q8, Q15', 'Q21', '4 (5 Marks)', '2 Off + 2 New'],
  ['Lesson 1-3: AI in Daily Life and Industry', 'Q3, Q7, Q17', '—', '3 (3 Marks)', '2 Off + 1 New'],
  ['Lesson 1-4: Ethical Issues with AI', 'Q6, Q18', 'Q23', '3 (4 Marks)', '2 Off + 1 New'],
  ['Lesson 2-1: Cryptography & Authentication', 'Q5, Q10, Q14', 'Q24', '4 (5 Marks)', '3 Off + 1 New'],
  ['Lesson 2-2: Network Security Design', 'Q11, Q12, Q16', '—', '3 (3 Marks)', '2 Off + 1 New'],
  ['Lesson 2-3: Incident Response & Risk Management', 'Q9, Q19, Q20', 'Q25', '4 (5 Marks)', '2 Off + 2 New'],
];

const teacherHtml = `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="UTF-8" />
<title>THE MENTOR — Teacher Answer Key & Rubric (Units 1 & 2)</title>
<style>${TEACHER_CSS}</style>
</head>
<body>

<!-- PAGE 1: TEACHER HEADER + BLUEPRINT + MCQ KEY (Q1–Q10) -->
<section class="a4-sheet" data-page="1">
  <header class="exam-header-box" style="margin-bottom: 7px;">
    <div class="header-top-row" style="margin-bottom: 5px; padding-bottom: 4px;">
      <div class="brand-title">THE MENTOR — TEACHER ANSWER KEY</div>
      <div class="subject-meta">
        <div>Programming &amp; AI • Second Secondary (Languages)</div>
        <div>Duration: 45 Mins | Total: 30 Marks (20 MCQ + 5 Essay)</div>
      </div>
    </div>
    <h1 class="exam-main-title" style="margin-bottom: 2px; font-size: 11.5pt;">
      Answer Key, Marking Rubric, Blueprint &amp; Source Verification — Units 1 &amp; 2
    </h1>
  </header>

  <div class="section-bar" style="margin-bottom: 6px;">
    <span class="section-bar-title">1. Exam Blueprint &amp; Source Audit Summary</span>
    <span class="section-bar-marks">8 Easy • 12 Medium • 5 Hard | 15 Official • 10 New</span>
  </div>

  <table class="ak-table">
    <thead>
      <tr>
        <th style="width: 39%;">Lesson (Official Textbook Units 1 &amp; 2)</th>
        <th style="width: 19%;">MCQ (1 Mark ea.)</th>
        <th style="width: 11%;">Essay (2 ea.)</th>
        <th style="width: 15%;">Total Qs &amp; Marks</th>
        <th style="width: 16%;">Source Split</th>
      </tr>
    </thead>
    <tbody>
      ${blueprintRows
        .map(
          (r) =>
            `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td></tr>`
        )
        .join('')}
      <tr style="font-weight: 900; background: #e5e7eb;">
        <td>TOTALS (Units 1 &amp; 2 Verified)</td>
        <td>20 MCQs (A:5 B:5 C:5 D:5)</td>
        <td>5 Essays</td>
        <td>25 Qs / 30 Marks</td>
        <td>15 Off + 10 New</td>
      </tr>
    </tbody>
  </table>

  <div class="section-bar" style="margin-bottom: 6px;">
    <span class="section-bar-title">2. Section A — Multiple Choice Answer Key (Questions 1 – 10)</span>
    <span class="section-bar-marks">1 Mark Each</span>
  </div>

  <table class="ak-table">
    <thead>
      <tr>
        <th style="width: 5%;">Q#</th>
        <th style="width: 7%;">Ans</th>
        <th style="width: 8%;">Lesson</th>
        <th style="width: 10%;">Difficulty</th>
        <th style="width: 34%;">Source &amp; Printed Page Verification</th>
        <th style="width: 36%;">Key Concept &amp; Rationale</th>
      </tr>
    </thead>
    <tbody>
      ${MCQS.slice(0, 10)
        .map(
          (q) => `<tr>
            <td><strong>Q${q.num}</strong></td>
            <td style="text-align:center;"><span class="ans-badge">${q.correct}</span></td>
            <td>${q.lesson}</td>
            <td>${q.difficulty}</td>
            <td><strong>${q.sourceType}</strong><br/>${q.sourceRef.replace(/^Official Ministry Assessment \((.*)\)$/, '$1').replace(/^Author-Crafted — /, '')}</td>
            <td>${q.rationale}</td>
          </tr>`
        )
        .join('')}
    </tbody>
  </table>

  <footer class="sheet-footer">
    <span>THE MENTOR • Teacher Answer Key &amp; Verification Report</span>
    <span>DO NOT DISTRIBUTE TO STUDENTS</span>
    <span>Page 1 of 3</span>
  </footer>
</section>

<!-- PAGE 2: MCQ KEY (Q11–Q20) + START OF ESSAY KEY (Q21) -->
<section class="a4-sheet" data-page="2">
  <div class="section-bar" style="margin-bottom: 6px;">
    <span class="section-bar-title">2. Section A — Multiple Choice Answer Key (Questions 11 – 20)</span>
    <span class="section-bar-marks">1 Mark Each</span>
  </div>

  <table class="ak-table" style="margin-bottom: 12px;">
    <thead>
      <tr>
        <th style="width: 5%;">Q#</th>
        <th style="width: 7%;">Ans</th>
        <th style="width: 8%;">Lesson</th>
        <th style="width: 10%;">Difficulty</th>
        <th style="width: 34%;">Source &amp; Printed Page Verification</th>
        <th style="width: 36%;">Key Concept &amp; Rationale</th>
      </tr>
    </thead>
    <tbody>
      ${MCQS.slice(10, 20)
        .map(
          (q) => `<tr>
            <td><strong>Q${q.num}</strong></td>
            <td style="text-align:center;"><span class="ans-badge">${q.correct}</span></td>
            <td>${q.lesson}</td>
            <td>${q.difficulty}</td>
            <td><strong>${q.sourceType}</strong><br/>${q.sourceRef.replace(/^Official Ministry Assessment \((.*)\)$/, '$1').replace(/^Author-Crafted — /, '')}</td>
            <td>${q.rationale}</td>
          </tr>`
        )
        .join('')}
    </tbody>
  </table>

  <div class="section-bar" style="margin-bottom: 8px;">
    <span class="section-bar-title">3. Section B — Suggested Essay Model Answers &amp; Rubric (Q21)</span>
    <span class="section-bar-marks">2 Marks Each (Total 10)</span>
  </div>

  ${ESSAYS.slice(0, 1)
    .map(
      (q) => `<div class="essay-key-card">
        <div class="essay-key-meta">
          <span>Question ${q.num} (2 Marks) • Lesson ${q.lesson} • ${q.difficulty}</span>
          <span>${q.sourceType}: ${q.sourceRef.replace(/^Official Ministry Assessment \((.*)\)$/, '$1').replace(/^Author-Crafted — /, '')}</span>
        </div>
        <div class="essay-key-q">${q.question}</div>
        <div class="essay-key-model"><strong>Suggested Model Answer:</strong> ${q.modelAnswer}</div>
        <div class="essay-key-rubric">
          <strong>Marking Rubric (2 Marks):</strong><br/>
          • ${q.rubric[0]}<br/>
          • ${q.rubric[1]}
        </div>
      </div>`
    )
    .join('')}

  <footer class="sheet-footer">
    <span>THE MENTOR • Teacher Answer Key &amp; Verification Report</span>
    <span>DO NOT DISTRIBUTE TO STUDENTS</span>
    <span>Page 2 of 3</span>
  </footer>
</section>

<!-- PAGE 3: ESSAY MODEL ANSWERS & RUBRICS (Q22–Q25) -->
<section class="a4-sheet" data-page="3">
  <div class="section-bar" style="margin-bottom: 8px;">
    <span class="section-bar-title">3. Section B — Suggested Essay Model Answers &amp; Rubric (Q22 – Q25)</span>
    <span class="section-bar-marks">2 Marks Each</span>
  </div>

  ${ESSAYS.slice(1, 5)
    .map(
      (q) => `<div class="essay-key-card">
        <div class="essay-key-meta">
          <span>Question ${q.num} (2 Marks) • Lesson ${q.lesson} • ${q.difficulty}</span>
          <span>${q.sourceType}: ${q.sourceRef.replace(/^Official Ministry Assessment \((.*)\)$/, '$1').replace(/^Author-Crafted — /, '')}</span>
        </div>
        <div class="essay-key-q">${q.question}</div>
        <div class="essay-key-model"><strong>Suggested Model Answer:</strong> ${q.modelAnswer}</div>
        <div class="essay-key-rubric">
          <strong>Marking Rubric (2 Marks):</strong><br/>
          • ${q.rubric[0]}<br/>
          • ${q.rubric[1]}
        </div>
      </div>`
    )
    .join('')}

  <footer class="sheet-footer">
    <span>THE MENTOR • Teacher Answer Key &amp; Verification Report</span>
    <span>Note: Suggested essay answers are teacher guides, not official Ministry keys.</span>
    <span>Page 3 of 3</span>
  </footer>
</section>

</body>
</html>`;

const studentHtmlPath = 'f:/programming-ai/scratch/exam_student.html';
const teacherHtmlPath = 'f:/programming-ai/scratch/exam_teacher.html';
const studentPdfExport = path.join(EXPORT_DIR, 'Comprehensive_Exam_Units_1_2_Student.pdf');
const teacherPdfExport = path.join(EXPORT_DIR, 'Comprehensive_Exam_Units_1_2_Teacher_Answer_Key.pdf');
const studentPdfArtifact = path.join(ARTIFACT_DIR, 'Comprehensive_Exam_Units_1_2_Student.pdf');
const teacherPdfArtifact = path.join(ARTIFACT_DIR, 'Comprehensive_Exam_Units_1_2_Teacher_Answer_Key.pdf');

fs.writeFileSync(studentHtmlPath, studentPagesHtml, 'utf8');
fs.writeFileSync(teacherHtmlPath, teacherHtml, 'utf8');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });
  try {
    for (const cfg of [
      {
        name: 'Student Exam',
        url: 'file:///' + studentHtmlPath.replace(/\\/g, '/'),
        expectedPages: 4,
        outPaths: [studentPdfExport, studentPdfArtifact],
      },
      {
        name: 'Teacher Answer Key',
        url: 'file:///' + teacherHtmlPath.replace(/\\/g, '/'),
        expectedPages: 3,
        outPaths: [teacherPdfExport, teacherPdfArtifact],
      },
    ]) {
      const page = await browser.newPage();
      await page.goto(cfg.url, { waitUntil: 'networkidle0' });
      const metrics = await page.evaluate(() => {
        return Array.from(document.querySelectorAll('.a4-sheet')).map((s, idx) => ({
          page: idx + 1,
          clientHeight: s.clientHeight,
          scrollHeight: s.scrollHeight,
          overflowPx: s.scrollHeight - s.clientHeight,
        }));
      });
      console.log(cfg.name, 'Metrics:', JSON.stringify(metrics));
      for (const m of metrics) {
        if (m.overflowPx > 2) {
          throw new Error(`${cfg.name} Page ${m.page} overflowed by ${m.overflowPx}px!`);
        }
      }
      await page.pdf({
        path: cfg.outPaths[0],
        format: 'A4',
        printBackground: true,
        preferCSSPageSize: true,
      });
      fs.copyFileSync(cfg.outPaths[0], cfg.outPaths[1]);

      const pyRes = execSync(
        `python -c "import pypdf; r=pypdf.PdfReader(r'${cfg.outPaths[0]}'); print(len(r.pages), round(float(r.pages[0].mediabox.width),2), round(float(r.pages[0].mediabox.height),2))"`
      )
        .toString()
        .trim();
      console.log(cfg.name, 'PDF Check:', pyRes);
      const [count, w, h] = pyRes.split(' ').map(Number);
      if (count !== cfg.expectedPages || w > h) {
        throw new Error(`${cfg.name} unexpected page count (${count} vs ${cfg.expectedPages}) or orientation (${w}x${h})`);
      }
      await page.close();
    }
    console.log('BOTH EXAM PDFS GENERATED & VERIFIED CLEANLY!');
  } finally {
    await browser.close();
  }
})();
