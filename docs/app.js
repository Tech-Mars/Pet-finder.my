/* PetFinder.my - AI Fur Good | Accessible Branching Survey Engine
 * Strictly follows Modern Web Guidance:
 * - No inline event handlers (CSP-safe)
 * - :user-invalid + WeakMap fallback + synchronized aria-invalid + dynamic data-error -> aria-describedby
 * - Single centralized polite aria-live announcer
 * - Focus moved to new step heading on transition; hidden + inert on inactive steps
 * - Safe DOM construction (textContent) — zero unsanitized HTML injection
 * - FIT Framework (Brooks et al. 2026) telemetry + Van Westendorp monotonicity check
 */
(() => {
  'use strict';

  const DATA = window.PETFINDER_DATA;
  const CFG = window.PETFINDER_CONFIG || {};
  const DRAFT_KEY = 'pfm_survey_draft_v1';
  const QUEUE_KEY = 'pfm_survey_queue_v1';
  const GAS_OVERRIDE_KEY = 'pfm_gas_url_override';

  if (!DATA || !Array.isArray(DATA.questions)) {
    throw new Error('PETFINDER_DATA missing — run scripts/build_website_data.py');
  }

  const I18N = {
    en: {
      toggle: 'Bahasa Melayu',
      eyebrow: 'Kaggle $50,000 Research Hackathon · Primary Study',
      hero_title: 'Help Build Better Digital Fundraising for Rescued Animals',
      hero_lead: 'A plain “Donate Now” button rarely works. This 5–7 minute branching survey collects real insights from pet owners, animal lovers, shelters/rescuers, and sponsors so our open-source AI system raises steady, trustworthy funds for food, sterilization, and vet care.',
      stat_time: '20–24 tailored questions',
      stat_papers: 'Every question citation-backed',
      stat_anon: 'Withdrawal code provided',
      s0_title: 'Step 1: Consent & Your Role',
      s0_intro: 'Start by confirming anonymous research consent and picking the role that fits you best.',
      s1_title: 'Step 2: Location, Giving & Payment Profile',
      s1_intro: 'Helps us design local shelter matching (<25 km effect) and ultra-low-fee checkout options.',
      s4_title: 'Step 5: Quality Check & Open Ideas',
      s4_intro: 'Almost done! Share any ideas, skepticism, or optional prototype-testing interest.',
      done_title: 'Thank you for helping rescued animals!',
      done_code_label: 'Your private withdrawal code:',
      prev: 'Previous',
      next: 'Next step',
      submit: 'Submit anonymous answers',
      steps: ['1. Consent & Role', '2. Core Profile', '3. Role Deep Dive', '4. Pricing & Choices', '5. Quality & Feedback'],
    },
    bm: {
      toggle: 'English',
      eyebrow: 'Hackathon Penyelidikan Kaggle $50,000 · Kajian Utama',
      hero_title: 'Bantu Bina Sistem Kutipan Dana Digital untuk Haiwan Terbiar',
      hero_lead: 'Butang “Derma Sekarang” biasa jarang berkesan. Kaji selidik 5–7 minit ini mengumpul pandangan pemilik haiwan, pencinta haiwan, pusat perlindungan dan penaja bagi membina sistem AI sumber terbuka yang telus dan mampan.',
      stat_time: '20–24 soalan disesuaikan',
      stat_papers: 'Setiap soalan disokong kajian',
      stat_anon: 'Kod penarikan balik disediakan',
      s0_title: 'Langkah 1: Persetujuan & Peranan Anda',
      s0_intro: 'Mulakan dengan mengesahkan persetujuan penyelidikan tanpa nama dan pilih peranan anda.',
      s1_title: 'Langkah 2: Lokasi, Derma & Kaedah Pembayaran',
      s1_intro: 'Membantu kami mereka pemadanan pusat perlindungan tempatan (<25 km) dan bayaran caj rendah.',
      s4_title: 'Langkah 5: Semakan Kualiti & Cadangan',
      s4_intro: 'Hampir selesai! Kongsi idea, kebimbangan, atau minat menguji prototaip percuma.',
      done_title: 'Terima kasih kerana membantu haiwan terbiar!',
      done_code_label: 'Kod penarikan balik peribadi anda:',
      prev: 'Kembali',
      next: 'Langkah seterusnya',
      submit: 'Hantar jawapan tanpa nama',
      steps: ['1. Persetujuan & Peranan', '2. Profil Asas', '3. Soalan Khusus', '4. Harga & Pilihan', '5. Kualiti & Idea'],
    },
  };

  const TRACK_META = {
    PET_OWNER: {
      s2Title: 'Step 3: Your Pets & Pain Points (Pet Owner Track)',
      s2Intro: 'Tell us what stresses you most as a pet parent and which helpful digital tools matter.',
      s3Title: 'Step 4: Value, Pricing & Privacy (Van Westendorp)',
      s3Intro: 'Honest budget answers prevent unrealistic hype. Include your real monthly budget mindset!',
    },
    ANIMAL_LOVER: {
      s2Title: 'Step 3: Trust, Stories & Giving Friction (Donor Track)',
      s2Intro: 'Why do good people scroll past donation posts — and what builds genuine trust?',
      s3Title: 'Step 4: Real-World Choices & Daily Actions',
      s3Intro: 'Compare concrete RM 15–RM 20 giving scenarios and fun everyday sponsor-backed actions.',
    },
    RESCUER_SHELTER: {
      s2Title: 'Step 3: Shelter Reality & Time Constraints (Rescuer Track)',
      s2Intro: 'Help us understand your animal load, funding shortfall, and realistic weekly time budget.',
      s3Title: 'Step 4: Verification, AI Helpers & Fee Limits',
      s3Intro: 'Tell us what is truly feasible without adding burnout to your team.',
    },
    SPONSOR_PARTNER: {
      s2Title: 'Step 3: Sponsorship Model & Budget Fit (Partner Track)',
      s2Intro: 'Share which transparent sponsorship structures can actually win internal budget approval.',
      s3Title: 'Step 4: Anti-Fraud Proof, Brand Safety & Pilot Interest',
      s3Intro: 'Specify what metrics and bot protections you need before releasing sponsor funds.',
    },
  };

  // State
  let lang = 'en';
  let currentStep = 0;
  let startedAt = Date.now();
  let answers = loadDraft();
  let lastSubmission = null;
  let supportsUserInvalid = typeof CSS !== 'undefined' && CSS.supports && CSS.supports('selector(:user-invalid)');
  const dirtyState = new WeakMap();
  const flagged = new WeakSet();
  const announced = new WeakSet();

  // Single centralized polite live region (Modern Web Guidance)
  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.className = 'visually-hidden';
  document.body.append(announcer);
  let announceTimer = null;
  let announcedField = null;

  // Helpers
  const $ = (sel) => document.querySelector(sel);
  const el = (tag, props = {}, children = []) => {
    const node = document.createElement(tag);
    Object.entries(props).forEach(([k, v]) => {
      if (v === undefined || v === null || v === false) return;
      if (k === 'className') node.className = v;
      else if (k === 'textContent') node.textContent = v;
      else if (k === 'dataset') Object.entries(v).forEach(([dk, dv]) => { node.dataset[dk] = dv; });
      else if (k === 'checked' || k === 'required' || k === 'hidden' || k === 'disabled' || k === 'selected') node[k] = Boolean(v);
      else node.setAttribute(k, String(v));
    });
    for (const c of children) {
      if (c !== null && c !== undefined) node.append(typeof c === 'string' ? document.createTextNode(c) : c);
    }
    return node;
  };

  const getGasUrl = () => {
    const override = localStorage.getItem(GAS_OVERRIDE_KEY);
    if (override && override.trim()) return override.trim();
    return (CFG.GOOGLE_APPS_SCRIPT_URL || '').trim();
  };

  function loadDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return {};
  }

  function saveDraft() {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(answers));
    } catch (_) {}
  }

  function loadQueue() {
    try {
      const raw = localStorage.getItem(QUEUE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return [];
  }

  function saveQueue(arr) {
    try {
      localStorage.setItem(QUEUE_KEY, JSON.stringify(arr));
    } catch (_) {}
    updateQueueCount();
  }

  function updateQueueCount() {
    const node = $('#local-queue-count');
    if (node) node.textContent = String(loadQueue().length);
  }

  function updateStorageBanner() {
    const url = getGasUrl();
    const title = $('#storage-status-title');
    const txt = $('#storage-status-text');
    if (!title || !txt) return;
    if (url) {
      title.textContent = 'Live Google Sheet connected: ';
      txt.textContent = 'Responses stream directly to Survey_Responses (plus local backup).';
    } else {
      title.textContent = 'Backup-ready mode: ';
      txt.textContent = 'Apps Script URL not yet pasted — saves locally with CSV/JSON & GitHub Issue export. Click “Storage & Export” to connect live.';
    }
  }

  function linkError(input, shown) {
    const errorId = input.dataset.error;
    if (!errorId) return;
    const ids = (input.getAttribute('aria-describedby') || '').split(/\s+/).filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) input.setAttribute('aria-describedby', ids.join(' '));
    else input.removeAttribute('aria-describedby');
  }

  function announceError(message) {
    clearTimeout(announceTimer);
    announcer.textContent = '';
    announceTimer = setTimeout(() => { announcer.textContent = message; }, 350);
  }

  function syncFieldAria(input, announce = false) {
    if (!input || !input.matches?.('input, select, textarea')) return;
    if (input.type === 'radio' || input.type === 'checkbox') return;
    const isInvalid = supportsUserInvalid
      ? input.matches(':user-invalid')
      : input.classList.contains('user-invalid-fallback');
    if (isInvalid) {
      if (announce && !announced.has(input)) {
        const err = input.dataset.error ? document.getElementById(input.dataset.error) : null;
        if (err) {
          announcedField = input;
          announceError(err.textContent.trim());
        }
        announced.add(input);
      }
      input.setAttribute('aria-invalid', 'true');
      linkError(input, true);
      flagged.add(input);
    } else if (flagged.has(input) || input.getAttribute('aria-invalid') !== 'true') {
      input.setAttribute('aria-invalid', 'false');
      linkError(input, false);
      flagged.delete(input);
      announced.delete(input);
      if (announcedField === input) {
        clearTimeout(announceTimer);
        announcer.textContent = '';
      }
    }
  }

  function parseOption(raw) {
    const s = String(raw);
    const idx = s.indexOf('|');
    if (idx > 0 && /^[A-Z0-9_]+$/.test(s.slice(0, idx).trim())) {
      return { value: s.slice(0, idx).trim(), label: s.slice(idx + 1).trim() };
    }
    return { value: s, label: s };
  }

  function shouldShowQuestion(q) {
    if (!q.show_if) return true;
    return Object.entries(q.show_if).every(([col, allowed]) => {
      const val = answers[col];
      if (Array.isArray(val)) return val.some((x) => allowed.includes(x));
      return allowed.includes(val);
    });
  }

  function partitionQuestions() {
    const track = answers.audience_track || 'PET_OWNER';
    const core = DATA.questions.filter((q) => q.track === 'CORE');
    const closing = DATA.questions.filter((q) => q.track === 'CLOSING');
    const tq = DATA.questions.filter((q) => q.track === track);

    const s2 = [];
    const s3 = [];
    tq.forEach((q, idx) => {
      if (track === 'PET_OWNER') (q.order <= 9 ? s2 : s3).push(q);
      else if (track === 'ANIMAL_LOVER') (q.order <= 7 ? s2 : s3).push(q);
      else if (track === 'RESCUER_SHELTER') (q.order <= 9 ? s2 : s3).push(q);
      else (idx < 5 ? s2 : s3).push(q);
    });

    return [
      core.filter((q) => q.order <= 2),
      core.filter((q) => q.order > 2),
      s2,
      s3,
      closing,
    ];
  }

  function buildQuestionCard(q) {
    const visible = shouldShowQuestion(q);
    const wrap = el('div', {
      className: 'q-block',
      id: `qblock-${q.id}`,
      dataset: { qid: q.id, mlcol: q.ml_column },
      hidden: !visible,
    });
    if (!visible) wrap.setAttribute('inert', '');

    const meta = el('div', { className: 'q-meta' }, [
      el('span', { className: 'pill pill--accent', textContent: q.id }),
      q.rubric_alignment ? el('span', { className: 'pill', textContent: q.rubric_alignment }) : null,
      q.citations && q.citations.length
        ? el('span', { textContent: `Refs: ${q.citations.join(', ')}` })
        : null,
    ]);

    const errId = `err-${q.id}`;
    const hintId = `hint-${q.id}`;
    const bmId = `bm-${q.id}`;
    const descIds = [];
    if (q.question_bm_hint) descIds.push(bmId);
    if (q.helper_text) descIds.push(hintId);

    const titleText = lang === 'bm' && q.question_bm_hint ? q.question_bm_hint : q.question_en;
    const subText = lang === 'bm' ? q.question_en : (q.question_bm_hint || '');

    const makeTitleChildren = () => {
      const nodes = [document.createTextNode(titleText)];
      if (q.required) {
        nodes.push(el('span', { className: 'req-star', 'aria-hidden': 'true', textContent: ' *' }));
      }
      return nodes;
    };

    const isGroup = ['radio', 'checkbox', 'likert_5', 'choice_vignette'].includes(q.input_type);
    const errEl = el('div', { id: errId, className: 'error-msg' }, [
      el('span', { role: 'img', 'aria-label': 'Error', textContent: '⚠ ' }),
      document.createTextNode('Please complete this required question.'),
    ]);

    const saved = answers[q.ml_column];

    if (isGroup) {
      const fs = el('fieldset');
      fs.append(el('legend', { className: 'q-legend' }, makeTitleChildren()));
      if (subText) fs.append(el('span', { id: bmId, className: 'q-bm', textContent: subText }));
      if (q.helper_text) fs.append(el('span', { id: hintId, className: 'hint', textContent: q.helper_text }));

      const choices = el('div', { className: 'choices' });
      const isMulti = q.input_type === 'checkbox';
      const selectedArr = Array.isArray(saved) ? saved : (saved ? [saved] : []);

      q.options.forEach((rawOpt, i) => {
        const opt = parseOption(rawOpt);
        const id = `inp-${q.id}-${i}`;
        const input = el('input', {
          type: isMulti ? 'checkbox' : 'radio',
          id,
          name: q.ml_column,
          value: opt.value,
          checked: selectedArr.includes(opt.value),
          required: !isMulti && i === 0 && q.required && visible,
        });

        input.addEventListener('change', () => {
          wrap.classList.remove('has-group-error');
          if (isMulti) {
            const vals = Array.from(wrap.querySelectorAll(`input[name="${q.ml_column}"]:checked`)).map((n) => n.value);
            answers[q.ml_column] = vals;
          } else {
            answers[q.ml_column] = input.value;
          }
          saveDraft();
          if (q.ml_column === 'audience_track') {
            renderStep(2);
            renderStep(3);
            updateTrackHeadings();
          }
          if (q.ml_column === 'follow_up_interest') {
            renderStep(4);
          }
        });

        choices.append(el('label', { className: 'choice-item', for: id }, [
          input,
          el('span', { textContent: opt.label }),
        ]));
      });

      fs.append(choices);
      wrap.append(meta, fs, errEl);
    } else if (q.input_type === 'select') {
      const id = `inp-${q.id}`;
      const label = el('label', { className: 'q-label', for: id }, makeTitleChildren());
      const sel = el('select', {
        id,
        name: q.ml_column,
        required: q.required && visible,
        'aria-invalid': 'false',
        'aria-describedby': descIds.join(' ') || undefined,
        dataset: { error: errId },
      });
      sel.append(el('option', { value: '', textContent: lang === 'bm' ? '-- Sila pilih --' : '-- Please select --' }));
      q.options.forEach((rawOpt) => {
        const opt = parseOption(rawOpt);
        sel.append(el('option', { value: opt.value, textContent: opt.label, selected: saved === opt.value }));
      });
      sel.addEventListener('change', () => {
        answers[q.ml_column] = sel.value;
        saveDraft();
        syncFieldAria(sel, false);
      });
      wrap.append(meta, label);
      if (subText) wrap.append(el('span', { id: bmId, className: 'q-bm', textContent: subText }));
      if (q.helper_text) wrap.append(el('span', { id: hintId, className: 'hint', textContent: q.helper_text }));
      wrap.append(sel, errEl);
    } else if (q.input_type === 'slider_1_10') {
      const id = `inp-${q.id}`;
      const initVal = (saved !== undefined && saved !== '') ? Number(saved) : 5;
      answers[q.ml_column] = initVal;
      const readout = el('span', { className: 'range-value', textContent: `${initVal} / 10` });
      const label = el('label', { className: 'q-label', for: id }, makeTitleChildren());
      const range = el('input', {
        type: 'range',
        id,
        name: q.ml_column,
        min: 1,
        max: 10,
        step: 1,
        value: initVal,
        'aria-describedby': descIds.join(' ') || undefined,
      });
      range.addEventListener('input', () => {
        const v = Number(range.value);
        answers[q.ml_column] = v;
        readout.textContent = `${v} / 10`;
        saveDraft();
      });
      wrap.append(meta, label);
      if (subText) wrap.append(el('span', { id: bmId, className: 'q-bm', textContent: subText }));
      if (q.helper_text) wrap.append(el('span', { id: hintId, className: 'hint', textContent: q.helper_text }));
      wrap.append(
        el('div', { className: 'range-wrap' }, [
          range,
          el('div', { className: 'range-readout' }, [
            el('span', { textContent: '1 (Uncertain)' }),
            readout,
            el('span', { textContent: '10 (Certain)' }),
          ]),
        ]),
        errEl
      );
    } else if (q.input_type === 'number_rm') {
      const id = `inp-${q.id}`;
      const label = el('label', { className: 'q-label', for: id }, makeTitleChildren());
      errEl.lastChild.textContent = 'Enter a non-negative amount in RM (e.g., 0, 10, 25).';
      const inp = el('input', {
        type: 'number',
        id,
        name: q.ml_column,
        min: 0,
        max: 2000,
        step: '0.5',
        inputmode: 'decimal',
        required: q.required && visible,
        value: saved !== undefined ? String(saved) : '',
        placeholder: 'e.g., 15',
        'aria-invalid': 'false',
        'aria-describedby': descIds.join(' ') || undefined,
        dataset: { error: errId },
      });
      inp.addEventListener('input', () => {
        answers[q.ml_column] = inp.value;
        saveDraft();
        syncFieldAria(inp, false);
      });
      wrap.append(meta, label);
      if (subText) wrap.append(el('span', { id: bmId, className: 'q-bm', textContent: subText }));
      if (q.helper_text) wrap.append(el('span', { id: hintId, className: 'hint', textContent: q.helper_text }));
      wrap.append(inp, errEl);
    } else if (q.input_type === 'textarea') {
      const id = `inp-${q.id}`;
      const label = el('label', { className: 'q-label', for: id }, makeTitleChildren());
      const ta = el('textarea', {
        id,
        name: q.ml_column,
        maxlength: 800,
        required: q.required && visible,
        'aria-invalid': 'false',
        'aria-describedby': descIds.join(' ') || undefined,
        dataset: { error: errId },
      });
      ta.value = saved || '';
      ta.addEventListener('input', () => {
        answers[q.ml_column] = ta.value;
        saveDraft();
        syncFieldAria(ta, false);
      });
      wrap.append(meta, label);
      if (subText) wrap.append(el('span', { id: bmId, className: 'q-bm', textContent: subText }));
      if (q.helper_text) wrap.append(el('span', { id: hintId, className: 'hint', textContent: q.helper_text }));
      wrap.append(ta, errEl);
    } else if (q.input_type === 'email') {
      const id = `inp-${q.id}`;
      const label = el('label', { className: 'q-label', for: id }, makeTitleChildren());
      errEl.lastChild.textContent = 'Enter a valid email address like you@example.com (or leave blank).';
      const inp = el('input', {
        type: 'email',
        id,
        name: q.ml_column,
        autocomplete: 'email',
        autocorrect: 'off',
        autocapitalize: 'none',
        spellcheck: 'false',
        value: saved || '',
        'aria-invalid': 'false',
        'aria-describedby': descIds.join(' ') || undefined,
        dataset: { error: errId },
      });
      inp.addEventListener('input', () => {
        answers[q.ml_column] = inp.value;
        saveDraft();
        syncFieldAria(inp, false);
      });
      wrap.append(meta, label);
      if (subText) wrap.append(el('span', { id: bmId, className: 'q-bm', textContent: subText }));
      if (q.helper_text) wrap.append(el('span', { id: hintId, className: 'hint', textContent: q.helper_text }));
      wrap.append(inp, errEl);
    }

    return wrap;
  }

  function renderStep(stepIdx) {
    const groups = partitionQuestions();
    const mount = $(`#mount-step-${stepIdx}`);
    if (!mount) return;
    mount.textContent = '';
    groups[stepIdx].forEach((q) => mount.append(buildQuestionCard(q)));
  }

  function renderAllSteps() {
    updateTrackHeadings();
    for (let i = 0; i < 5; i++) renderStep(i);
  }

  function updateTrackHeadings() {
    const track = answers.audience_track || 'PET_OWNER';
    const meta = TRACK_META[track] || TRACK_META.PET_OWNER;
    const h2 = $('#step-2-heading');
    const p2 = $('#step-2-intro');
    const h3 = $('#step-3-heading');
    const p3 = $('#step-3-intro');
    if (h2) h2.textContent = meta.s2Title;
    if (p2) p2.textContent = meta.s2Intro;
    if (h3) h3.textContent = meta.s3Title;
    if (p3) p3.textContent = meta.s3Intro;
  }

  function showStep(idx, moveFocus = true) {
    currentStep = Math.max(0, Math.min(4, idx));
    document.querySelectorAll('.wizard-step').forEach((panel) => {
      const pIdx = Number(panel.dataset.stepPanel);
      if (pIdx === currentStep) {
        panel.hidden = false;
        panel.removeAttribute('inert');
      } else {
        panel.hidden = true;
        panel.setAttribute('inert', '');
      }
    });

    const pct = Math.round(((currentStep + 1) / 5) * 100);
    $('#progress-label').textContent = `${lang === 'bm' ? 'Langkah' : 'Step'} ${currentStep + 1} / 5`;
    $('#progress-pct').textContent = `${pct}%`;
    const prog = $('#survey-progress');
    prog.value = currentStep + 1;
    prog.textContent = `Step ${currentStep + 1} of 5`;

    document.querySelectorAll('#step-indicator li').forEach((li) => {
      const liStep = Number(li.dataset.step);
      li.classList.toggle('is-done', liStep < currentStep);
      if (liStep === currentStep) li.setAttribute('aria-current', 'step');
      else li.removeAttribute('aria-current');
    });

    $('#btn-prev').hidden = currentStep === 0;
    $('#btn-next').hidden = currentStep === 4;
    $('#btn-submit').hidden = currentStep !== 4;
    $('#error-summary').style.display = 'none';
    $('#error-summary').textContent = '';

    if (moveFocus) {
      const heading = $(`#step-${currentStep} .step-heading`);
      if (heading) {
        heading.focus({ preventScroll: false });
        heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  function checkVanWestendorp() {
    if (answers.audience_track !== 'PET_OWNER') return null;
    const keys = ['vw_too_cheap_rm', 'vw_bargain_rm', 'vw_expensive_rm', 'vw_too_expensive_rm'];
    const vals = keys.map((k) => parseFloat(answers[k]));
    if (vals.some((v) => Number.isNaN(v))) return false;
    return vals[0] >= 0 && vals[0] <= vals[1] && vals[1] <= vals[2] && vals[2] <= vals[3];
  }

  function validateStep(stepIdx) {
    const groups = partitionQuestions();
    const qs = groups[stepIdx];
    const errors = [];
    let firstFocus = null;

    qs.forEach((q) => {
      if (!shouldShowQuestion(q)) return;
      const block = $(`#qblock-${q.id}`);
      if (!block) return;
      block.classList.remove('has-group-error');
      const val = answers[q.ml_column];

      if (q.input_type === 'checkbox') {
        if (q.required && (!Array.isArray(val) || val.length === 0)) {
          block.classList.add('has-group-error');
          errors.push(`${q.id}: select at least one option`);
          if (!firstFocus) firstFocus = block.querySelector('input');
        }
      } else if (['radio', 'likert_5', 'choice_vignette'].includes(q.input_type)) {
        if (q.required && !val) {
          block.classList.add('has-group-error');
          errors.push(`${q.id}: choose one option`);
          if (!firstFocus) firstFocus = block.querySelector('input');
        }
      } else if (q.input_type === 'slider_1_10') {
        // Always valid 1-10
      } else {
        const input = block.querySelector('input, select, textarea');
        if (!input) return;
        if (!supportsUserInvalid) {
          dirtyState.set(input, { hasInteracted: true, hasBlurred: true });
          input.classList.toggle('user-invalid-fallback', !input.validity.valid);
          input.classList.toggle('user-valid-fallback', input.validity.valid);
        }
        if (!input.checkValidity()) {
          syncFieldAria(input, false);
          errors.push(`${q.id}: invalid or missing field`);
          if (!firstFocus) firstFocus = input;
        }
      }
    });

    // Enforce Van Westendorp monotonicity on Step 3 for PET_OWNER
    if (stepIdx === 3 && answers.audience_track === 'PET_OWNER' && errors.length === 0) {
      const vwOk = checkVanWestendorp();
      if (vwOk === false) {
        errors.push('Price order check: Too Cheap <= Great Bargain <= Getting Expensive <= Too Expensive.');
        firstFocus = $('#inp-A10');
      }
    }

    const summary = $('#error-summary');
    if (errors.length > 0) {
      summary.textContent = `⚠ Please check ${errors.length} item(s) before continuing: ${errors.join(' · ')}`;
      summary.style.display = 'block';
      announceError(summary.textContent);
      if (firstFocus) firstFocus.focus();
      else summary.focus();
      return false;
    }
    summary.style.display = 'none';
    summary.textContent = '';
    return true;
  }

  function computeFitScore(payload) {
    const hp = Boolean(payload._hp_website && String(payload._hp_website).trim().length > 0);
    const sec = Number(payload.completion_seconds || 0);
    const attnPass = String(payload.attention_check_response || '').startsWith('4 - Agree');
    const vwValid = checkVanWestendorp();

    let score = 100;
    if (hp) score = 0;
    else {
      if (!attnPass) score -= 45;
      if (sec > 0 && sec < 45) score -= 40;
      else if (sec > 0 && sec < 90) score -= 15;
      if (payload.audience_track === 'PET_OWNER' && vwValid === false) score -= 20;
      const gib = (s) => s && /(.)\1{5,}/.test(String(s));
      if (gib(payload.open_wishlist_feature) || gib(payload.open_dealbreaker)) score -= 15;
    }
    score = Math.max(0, Math.min(100, score));
    const status = hp || score < 40 ? 'REJECT_BOT' : (score >= 70 ? 'VALID' : 'REVIEW');
    return { hp, attnPass, vwValid, score, status };
  }

  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
    });
  }

  function csvEscape(v) {
    const s = Array.isArray(v) ? v.join(' | ') : (v === undefined || v === null ? '' : String(v));
    if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function rowsToCsv(rows) {
    const headers = DATA.response_headers;
    const lines = [headers.map(csvEscape).join(',')];
    rows.forEach((r) => lines.push(headers.map((h) => csvEscape(r[h])).join(',')));
    return lines.join('\r\n') + '\r\n';
  }

  function triggerDownload(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.append(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 100);
  }

  function buildGitHubIssueUrl(record) {
    const repo = CFG.GITHUB_REPO || 'Tech-Mars/Pet-finder.my';
    const anon = { ...record };
    delete anon.optional_contact_email;
    delete anon._hp_website;
    const compact = {};
    Object.entries(anon).forEach(([k, v]) => {
      if (v !== '' && v !== null && v !== undefined && !(Array.isArray(v) && v.length === 0)) compact[k] = v;
    });
    const title = `Survey Response: ${anon.audience_track || 'CORE'} (${anon.submission_id.slice(0, 8)})`;
    const body = `<!-- Anonymized backup submission — email stripped before opening -->\n\`\`\`json\n${JSON.stringify(compact, null, 2)}\n\`\`\`\n`;
    return `https://github.com/${repo}/issues/new?labels=survey-response&title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validateStep(4)) return;

    const btn = $('#btn-submit');
    btn.disabled = true;
    btn.textContent = lang === 'bm' ? 'Menghantar…' : 'Submitting…';

    const elapsedSec = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
    const subId = uuid();
    const wCode = 'PFM-' + subId.slice(0, 8).toUpperCase();
    const hpVal = ($('#_hp_website') && $('#_hp_website').value) || '';

    const payload = {
      ...answers,
      _hp_website: hpVal,
      submission_id: subId,
      submitted_at_utc: new Date().toISOString(),
      language: lang,
      completion_seconds: elapsedSec,
      withdrawal_code: wCode,
    };

    const fit = computeFitScore(payload);
    payload.honeypot_triggered = fit.hp ? 'TRUE' : 'FALSE';
    payload.attention_check_pass = fit.attnPass ? 'TRUE' : 'FALSE';
    payload.vw_monotonic_valid = fit.vwValid === null ? '' : (fit.vwValid ? 'TRUE' : 'FALSE');
    payload.fit_quality_score = fit.score;
    payload.fit_status = fit.status;

    // Serialize array answers cleanly for Sheet/CSV parity
    const record = {};
    DATA.response_headers.forEach((h) => {
      const v = payload[h];
      record[h] = Array.isArray(v) ? v.join(' | ') : (v === undefined || v === null ? '' : v);
    });

    // Save locally first so data is NEVER lost
    const queue = loadQueue();
    queue.push(record);
    saveQueue(queue);
    lastSubmission = record;

    // Attempt primary Google Apps Script webhook
    const gasUrl = getGasUrl();
    let deliveryNote = 'Saved safely in this browser’s local export queue (CSV/JSON ready for Google Sheets import). ';
    if (gasUrl) {
      try {
        const res = await fetch(gasUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          const json = await res.json().catch(() => ({ ok: true }));
          if (json && json.ok !== false) {
            deliveryNote = 'Delivered directly to the live Google Sheet (Survey_Responses tab) and backed up locally!';
          } else {
            deliveryNote = 'Webhook returned an error — your answer is safely queued locally for CSV/GitHub export.';
          }
        } else {
          deliveryNote = `Webhook responded HTTP ${res.status} — your answer is safely queued locally for CSV/GitHub export.`;
        }
      } catch (_) {
        deliveryNote = 'Could not reach webhook (offline or CORS) — your answer is safely queued locally for CSV/GitHub export.';
      }
    } else if (CFG.ENABLE_GITHUB_ISSUE_FALLBACK) {
      deliveryNote += 'You can also click below to submit an anonymized copy directly into the GitHub repo (emails automatically stripped).';
    }

    // Clear draft, show confirmation
    localStorage.removeItem(DRAFT_KEY);
    $('#survey-form').hidden = true;
    $('#survey-form').setAttribute('inert', '');
    $('#progress-wrap').hidden = true;
    const confirmBox = $('#confirmation-view');
    confirmBox.hidden = false;
    confirmBox.removeAttribute('inert');
    $('#confirm-delivery-note').textContent = deliveryNote;
    $('#confirm-code').textContent = wCode;
    $('#confirm-fit-meta').textContent = `Duration: ${elapsedSec}s · Track: ${record.audience_track || 'N/A'} · FIT Quality Score: ${fit.score}/100 (${fit.status}). Keep your withdrawal code private if you ever wish to delete your anonymous row.`;

    const ghBtn = $('#github-issue-btn');
    if (CFG.ENABLE_GITHUB_ISSUE_FALLBACK) {
      ghBtn.href = buildGitHubIssueUrl(record);
      ghBtn.hidden = false;
    }

    document.title = 'Submitted! | PetFinder.my AI Fur Good Survey';
    confirmBox.focus();
    announceError('Survey submitted. ' + deliveryNote);
  }

  function applyLanguage() {
    const dict = I18N[lang];
    document.documentElement.lang = lang === 'bm' ? 'ms' : 'en';
    $('#lang-toggle').textContent = dict.toggle;
    $('#lang-toggle').setAttribute('aria-pressed', String(lang === 'bm'));
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const k = node.dataset.i18n;
      if (dict[k]) node.textContent = dict[k];
    });
    document.querySelectorAll('#step-indicator li').forEach((li, i) => {
      li.textContent = dict.steps[i] || li.textContent;
    });
    $('#btn-prev').textContent = dict.prev;
    $('#btn-next').textContent = dict.next;
    $('#btn-submit').textContent = dict.submit;
    renderAllSteps();
    showStep(currentStep, false);
  }

  // Global validation event delegation (blur/input/invalid)
  document.addEventListener('blur', (e) => {
    const t = e.target;
    if (!supportsUserInvalid && t.matches?.('input, select, textarea') && t.type !== 'radio' && t.type !== 'checkbox') {
      const s = dirtyState.get(t) || { hasInteracted: false, hasBlurred: false };
      s.hasBlurred = true;
      dirtyState.set(t, s);
      if (s.hasInteracted) {
        t.classList.toggle('user-invalid-fallback', !t.validity.valid);
        t.classList.toggle('user-valid-fallback', t.validity.valid);
      }
    }
    syncFieldAria(t, true);
  }, true);

  document.addEventListener('input', (e) => {
    const t = e.target;
    if (!supportsUserInvalid && t.matches?.('input, select, textarea')) {
      const s = dirtyState.get(t) || { hasInteracted: false, hasBlurred: false };
      s.hasInteracted = true;
      dirtyState.set(t, s);
      if (s.hasBlurred) {
        t.classList.toggle('user-invalid-fallback', !t.validity.valid);
        t.classList.toggle('user-valid-fallback', t.validity.valid);
      }
    }
    if (t.hasAttribute?.('aria-invalid')) syncFieldAria(t, false);
  });

  // Wire controls (zero inline onclick)
  $('#btn-next').addEventListener('click', () => {
    if (validateStep(currentStep)) showStep(currentStep + 1, true);
  });
  $('#btn-prev').addEventListener('click', () => showStep(currentStep - 1, true));
  $('#survey-form').addEventListener('submit', handleSubmit);
  $('#lang-toggle').addEventListener('click', () => {
    lang = lang === 'en' ? 'bm' : 'en';
    applyLanguage();
  });

  $('#download-single-csv').addEventListener('click', () => {
    if (!lastSubmission) return;
    triggerDownload(`petfinder_response_${lastSubmission.submission_id.slice(0, 8)}.csv`, rowsToCsv([lastSubmission]), 'text/csv;charset=utf-8');
  });
  $('#download-single-json').addEventListener('click', () => {
    if (!lastSubmission) return;
    triggerDownload(`petfinder_response_${lastSubmission.submission_id.slice(0, 8)}.json`, JSON.stringify(lastSubmission, null, 2), 'application/json');
  });
  $('#start-over-btn').addEventListener('click', () => {
    answers = {};
    lastSubmission = null;
    startedAt = Date.now();
    $('#btn-submit').disabled = false;
    $('#btn-submit').textContent = I18N[lang].submit;
    $('#confirmation-view').hidden = true;
    $('#confirmation-view').setAttribute('inert', '');
    $('#progress-wrap').hidden = false;
    $('#survey-form').hidden = false;
    $('#survey-form').removeAttribute('inert');
    document.title = 'Audience Research Survey | PetFinder.my AI Fur Good';
    renderAllSteps();
    showStep(0, true);
  });

  // Researcher Settings Dialog (native <dialog>)
  const dlg = $('#settings-dialog');
  $('#open-settings-btn').addEventListener('click', () => {
    updateQueueCount();
    $('#gas-url-input').value = getGasUrl();
    $('#gas-save-status').textContent = '';
    dlg.showModal();
  });
  $('#close-settings-btn').addEventListener('click', () => dlg.close());
  $('#save-gas-url-btn').addEventListener('click', () => {
    const val = $('#gas-url-input').value.trim();
    if (val && !/^https:\/\/script\.google\.com\/macros\/s\/.+\/exec/.test(val)) {
      $('#gas-save-status').textContent = '⚠ Expected a URL like https://script.google.com/macros/s/.../exec';
      return;
    }
    localStorage.setItem(GAS_OVERRIDE_KEY, val);
    updateStorageBanner();
    $('#gas-save-status').textContent = val ? 'Saved! Submissions now post directly to Google Sheets.' : 'Cleared override.';
  });
  $('#clear-gas-url-btn').addEventListener('click', () => {
    localStorage.removeItem(GAS_OVERRIDE_KEY);
    $('#gas-url-input').value = getGasUrl();
    updateStorageBanner();
    $('#gas-save-status').textContent = 'Reverted to docs/config.js default.';
  });
  $('#export-queue-csv').addEventListener('click', () => {
    const q = loadQueue();
    if (!q.length) { $('#gas-save-status').textContent = 'No local responses queued yet.'; return; }
    triggerDownload('petfinder_queued_responses.csv', rowsToCsv(q), 'text/csv;charset=utf-8');
  });
  $('#export-queue-json').addEventListener('click', () => {
    const q = loadQueue();
    if (!q.length) { $('#gas-save-status').textContent = 'No local responses queued yet.'; return; }
    triggerDownload('petfinder_queued_responses.json', JSON.stringify(q, null, 2), 'application/json');
  });
  $('#clear-queue-btn').addEventListener('click', () => {
    saveQueue([]);
    $('#gas-save-status').textContent = 'Local queue cleared.';
  });

  // Init
  updateStorageBanner();
  updateQueueCount();
  applyLanguage();
})();
