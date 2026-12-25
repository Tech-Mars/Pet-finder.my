/* PetFinder.my - AI Fur Good | Research Explorer & Unit Economics Simulator */
(() => {
  'use strict';

  const DATA = window.PETFINDER_DATA;
  const $ = (sel) => document.querySelector(sel);
  const el = (tag, props = {}, children = []) => {
    const n = document.createElement(tag);
    Object.entries(props).forEach(([k, v]) => {
      if (v === undefined || v === null || v === false) return;
      if (k === 'className') n.className = v;
      else if (k === 'textContent') n.textContent = v;
      else n.setAttribute(k, String(v));
    });
    for (const c of children) {
      if (c !== null && c !== undefined) n.append(typeof c === 'string' ? document.createTextNode(c) : c);
    }
    return n;
  };

  if (!DATA) return;

  $('#kpi-papers').textContent = String(DATA.papers.length);
  $('#kpi-questions').textContent = String(DATA.questions.length);
  $('#kpi-cols').textContent = String(DATA.response_headers.length);

  // Populate pillar filter
  const pillars = [...new Set(DATA.papers.map((p) => p.pillar))];
  const pillarSel = $('#pillar-filter');
  pillars.forEach((p) => pillarSel.append(el('option', { value: p, textContent: p })));

  function renderPapers() {
    const term = ($('#paper-search').value || '').trim().toLowerCase();
    const pil = pillarSel.value;
    const filtered = DATA.papers.filter((p) => {
      if (pil !== 'ALL' && p.pillar !== pil) return false;
      if (!term) return true;
      return `${p.id} ${p.title} ${p.authors} ${p.doi} ${p.key_findings} ${p.petfinder_design_implication}`
        .toLowerCase()
        .includes(term);
    });
    $('#papers-count').textContent = String(filtered.length);
    const grid = $('#papers-grid');
    grid.textContent = '';
    if (!filtered.length) {
      grid.append(el('p', { textContent: 'No papers match your filter.' }));
      return;
    }
    filtered.forEach((p) => {
      const link = p.url
        ? el('a', { href: p.url, target: '_blank', rel: 'noopener', textContent: p.doi ? `doi:${p.doi}` : 'Open source link' })
        : el('span', { textContent: 'No URL' });
      grid.append(el('article', { className: 'info-card' }, [
        el('div', { className: 'q-meta' }, [
          el('span', { className: 'pill pill--accent', textContent: p.id }),
          el('span', { className: 'pill', textContent: String(p.year) }),
          el('span', { textContent: p.venue }),
        ]),
        el('h3', { textContent: p.title }),
        el('p', { className: 'hint', textContent: `${p.authors} · ${p.sample_context}` }),
        el('p', { textContent: p.key_findings }),
        el('p', {}, [el('strong', { textContent: 'Effect: ' }), document.createTextNode(p.effect_size_metric)]),
        el('p', {}, [el('strong', { textContent: 'PetFinder.my hook: ' }), document.createTextNode(p.petfinder_design_implication)]),
        el('div', {}, [link]),
      ]));
    });
  }

  function renderQuestions() {
    const term = ($('#q-search').value || '').trim().toLowerCase();
    const trk = $('#track-filter').value;
    const filtered = DATA.questions.filter((q) => {
      if (trk !== 'ALL' && q.track !== trk) return false;
      if (!term) return true;
      return `${q.id} ${q.track} ${q.ml_column} ${q.question_en} ${q.question_bm_hint} ${q.bias_mitigation} ${q.citations.join(' ')}`
        .toLowerCase()
        .includes(term);
    });
    $('#qbank-count').textContent = String(filtered.length);
    const tbody = $('#qbank-tbody');
    tbody.textContent = '';
    filtered.forEach((q) => {
      tbody.append(el('tr', {}, [
        el('td', {}, [el('span', { className: 'pill pill--accent', textContent: q.id })]),
        el('td', { textContent: q.track }),
        el('td', {}, [
          el('strong', { textContent: q.question_en }),
          q.question_bm_hint ? el('div', { className: 'hint', textContent: q.question_bm_hint }) : null,
        ]),
        el('td', {}, [
          el('div', { textContent: q.input_type }),
          el('code', { textContent: q.ml_column }),
        ]),
        el('td', { textContent: q.citations.join(', ') }),
        el('td', {}, [
          el('div', { textContent: q.bias_mitigation }),
          el('div', { className: 'hint', textContent: q.analysis_purpose }),
        ]),
      ]));
    });
  }

  function renderCalc() {
    const mau = Math.max(0, Number($('#calc-mau').value) || 0);
    const paidConv = Math.max(0, Number($('#calc-paid-conv').value) || 0) / 100;
    const paidArpu = Math.max(0, Number($('#calc-paid-arpu').value) || 0);
    const donorConv = Math.max(0, Number($('#calc-donor-conv').value) || 0) / 100;
    const donorAvg = Math.max(0, Number($('#calc-donor-avg').value) || 0);
    const cpa = Math.max(0, Number($('#calc-cpa').value) || 0);
    const actionsPerUser = 4;
    const gwFeeRate = 0.015;

    const scale = mau / 1000;
    const paidRev = mau * paidConv * paidArpu;
    const donorRev = mau * donorConv * donorAvg;
    const sponsorRev = mau * actionsPerUser * cpa;
    const gross = paidRev + donorRev + sponsorRev;
    const fees = (paidRev + donorRev) * gwFeeRate;

    const tiers = [
      { name: 'Tier 1: Budget Static + Classical / Browser ONNX', cost: 15 * scale },
      { name: 'Tier 2: Hybrid Cached Server ML (LightGBM)', cost: 120 * scale },
      { name: 'Tier 3: Naive Per-Click Cloud LLM + Vision API', cost: 2200 * scale },
    ];

    const tbody = $('#calc-tbody');
    tbody.textContent = '';
    tiers.forEach((t) => {
      const net = gross - fees - t.cost;
      const margin = gross > 0 ? ((net / gross) * 100).toFixed(1) + '%' : '0.0%';
      tbody.append(el('tr', {}, [
        el('th', { scope: 'row', textContent: t.name }),
        el('td', { textContent: `RM ${t.cost.toFixed(0)}` }),
        el('td', { textContent: `RM ${gross.toFixed(2)}` }),
        el('td', { textContent: `RM ${fees.toFixed(2)}` }),
        el('td', {}, [el('strong', { textContent: `RM ${net.toFixed(2)}` })]),
        el('td', { textContent: margin }),
      ]));
    });
  }

  $('#paper-search').addEventListener('input', renderPapers);
  pillarSel.addEventListener('change', renderPapers);
  $('#q-search').addEventListener('input', renderQuestions);
  $('#track-filter').addEventListener('change', renderQuestions);
  ['calc-mau', 'calc-paid-conv', 'calc-paid-arpu', 'calc-donor-conv', 'calc-donor-avg', 'calc-cpa']
    .forEach((id) => $(`#${id}`).addEventListener('input', renderCalc));

  renderPapers();
  renderQuestions();
  renderCalc();
})();
