// ══════════════════════════════════════════════════
//  CURSOR
// ══════════════════════════════════════════════════
const cur = document.getElementById('cur'), curR = document.getElementById('curR');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cur.style.left = mx + 'px'; cur.style.top = my + 'px'; });
(function ring() { rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18; curR.style.left = rx + 'px'; curR.style.top = ry + 'px'; requestAnimationFrame(ring); })();

// ══════════════════════════════════════════════════
//  CANVAS PARTICLES
// ══════════════════════════════════════════════════
const canvas = document.getElementById('bgc'); const ctx = canvas.getContext('2d');
let W = 0, H = 0;
function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
resize(); window.addEventListener('resize', resize);
class P {
  constructor() { this.r(); }
  r() { this.x = Math.random() * W; this.y = Math.random() * H; this.s = Math.random() * 1.5 + 0.3; this.vx = (Math.random() - 0.5) * 0.3; this.vy = -Math.random() * 0.4 - 0.1; this.a = Math.random() * 0.4 + 0.1; this.h = Math.random() > 0.5 ? 180 : 160; }
  u() { this.x += this.vx; this.y += this.vy; if (this.y < -10 || this.x < -10 || this.x > W + 10) this.r(); }
  d() { ctx.save(); ctx.globalAlpha = this.a; ctx.fillStyle = `hsl(${this.h},100%,70%)`; ctx.shadowBlur = 6; ctx.shadowColor = `hsl(${this.h},100%,70%)`; ctx.beginPath(); ctx.arc(this.x, this.y, this.s, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
}
const pts = Array.from({ length: 80 }, () => new P());
function anim() {
  ctx.clearRect(0, 0, W, H); pts.forEach((p, i) => {
    p.u(); p.d(); pts.slice(i + 1).forEach(b => {
      const d = Math.hypot(p.x - b.x, p.y - b.y); if (d < 90) {
        ctx.save(); ctx.globalAlpha = (1 - d / 90) * 0.04; ctx.strokeStyle = '#00d4ff'; ctx.lineWidth = 0.5; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(b.x, b.y); ctx.stroke(); ctx.restore();
      }
    });
  }); requestAnimationFrame(anim);
}
anim();

// ══════════════════════════════════════════════════
//  NAV & SCROLL
// ══════════════════════════════════════════════════
window.addEventListener('scroll', () => document.getElementById('main-nav').classList.toggle('sc', window.scrollY > 50));
function goto(id) { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); }

// ══════════════════════════════════════════════════
//  REVEAL ON SCROLL
// ══════════════════════════════════════════════════
const ro = new IntersectionObserver(e => e.forEach(x => { if (x.isIntersecting) x.target.classList.add('visible'); }), { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => ro.observe(el));

// ══════════════════════════════════════════════════
//  COUNTERS
// ══════════════════════════════════════════════════
const co = new IntersectionObserver(e => e.forEach(x => {
  if (!x.isIntersecting) return;
  const el = x.target, t = parseFloat(el.dataset.count), hasPct = el.textContent.includes('%');
  let v = 0; const dur = 1800, s = 16, inc = t / (dur / s);
  const ti = setInterval(() => { v = Math.min(v + inc, t); el.textContent = t >= 1000 ? Math.round(v).toLocaleString('en-IN') + (el.dataset.count === '8186' ? '+' : '') : Math.round(v) + (hasPct ? '%' : ''); if (v >= t) clearInterval(ti); }, s);
  co.unobserve(el);
}), { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach(el => co.observe(el));

// ══════════════════════════════════════════════════
//  LIVE WASTE COUNTER
// ══════════════════════════════════════════════════
let wasteStart = Date.now();
const wastePerSec = 291762;
function updateWaste() {
  const elapsed = (Date.now() - wasteStart) / 1000;
  document.getElementById('waste-val').textContent = '₹' + Math.round(elapsed * wastePerSec).toLocaleString('en-IN');
  requestAnimationFrame(updateWaste);
}
updateWaste();

// ══════════════════════════════════════════════════
//  QUIZ
// ══════════════════════════════════════════════════
const questions = [
  { q: "What percentage of India's fruits and vegetables are lost due to cold chain gaps?", opts: ["10–15%", "25–30%", "35–40%", "50–60%"], ans: 2, exp: "India loses approximately 35–40% of its fruits and vegetables — one of the highest food loss rates in the world. This represents millions of tonnes every year." },
  { q: "What does COP stand for in refrigeration engineering?", opts: ["Cold Operating Pressure", "Coefficient of Performance", "Compressor Output Power", "Cooling Optimization Protocol"], ans: 1, exp: "COP (Coefficient of Performance) measures refrigeration efficiency — how much cooling output you get per unit of electrical input. Higher COP = better efficiency." },
  { q: "What temperature must a standard chilled food storage room maintain?", opts: ["0 to +4°C", "−5 to −10°C", "−18°C", "+10 to +15°C"], ans: 0, exp: "Chilled food storage is maintained between 0°C and +4°C. This slows bacterial growth significantly without freezing the product." },
  { q: "What is the approximate annual food loss due to cold chain failures in India?", opts: ["₹10,000 crore", "₹50,000 crore", "₹92,000 crore", "₹2,00,000 crore"], ans: 2, exp: "India loses approximately ₹92,000 crore — nearly $11 billion — worth of food every year. This is equivalent to feeding 190 million people for an entire year." },
  { q: "Which refrigerant is being phased out in India under the Montreal Protocol?", opts: ["R-290 (Propane)", "R-744 (CO₂)", "R-22 (HCFC)", "R-134a"], ans: 2, exp: "R-22 (HCFC) damages the ozone layer. India committed to phasing it out under the Montreal Protocol. Eco-friendly replacements include R-290 and R-32." },
  { q: "What is typically the single biggest energy loss in a poorly maintained cold storage?", opts: ["Lighting systems", "Door seals and insulation gaps", "Security systems", "Administrative computers"], ans: 1, exp: "Damaged door seals and insulation gaps are the #1 energy loss point. Cold air escaping forces compressors to run continuously — increasing electricity bills by 30–40%." },
  { q: "What does a professional energy audit recommendation always include?", opts: ["Only a list of problems", "Problems, cost estimates, savings, and payback period", "A government compliance certificate", "Only electricity bill analysis"], ans: 1, exp: "Every professional audit recommendation includes: the identified problem, cost to fix it, projected annual savings in ₹ and kWh, and the simple payback period." },
  { q: "How much of India's cold storage electricity is estimated to be wasted?", opts: ["About 5%", "About 15%", "About 35%", "About 70%"], ans: 2, exp: "Approximately 35% of electricity used in Indian cold storages is wasted due to aging equipment, poor maintenance, and outdated technology — a massive opportunity for savings." },
];
let qIdx = 0, qScore = 0, qAnswered = false;
function startQuiz() { qIdx = 0; qScore = 0; qAnswered = false; document.getElementById('quiz-result').classList.remove('show'); document.getElementById('quiz-q-area').style.display = 'block'; showQuestion(); }
function showQuestion() {
  qAnswered = false;
  const q = questions[qIdx];
  document.getElementById('q-num').textContent = `QUESTION ${qIdx + 1} OF ${questions.length}`;
  document.getElementById('q-text').textContent = q.q;
  document.getElementById('qprog').style.width = ((qIdx / questions.length) * 100) + '%';
  document.getElementById('qscore-disp').textContent = qScore + '/' + qIdx;
  const letters = ['A', 'B', 'C', 'D'];
  document.getElementById('q-opts').innerHTML = q.opts.map((o, i) => `<button class="qopt" onclick="answerQ(${i})"><span class="q-letter">${letters[i]}</span>${o}</button>`).join('');
  document.getElementById('q-feedback').classList.remove('show', 'ok', 'fail');
  document.getElementById('qnext-btn').classList.remove('show');
}
function answerQ(i) {
  if (qAnswered) return; qAnswered = true;
  const q = questions[qIdx];
  const opts = document.querySelectorAll('.qopt');
  opts.forEach(o => o.disabled = true);
  opts[q.ans].classList.add('correct');
  const fb = document.getElementById('q-feedback');
  if (i === q.ans) { qScore++; opts[i].classList.add('correct'); fb.textContent = '✓ Correct! ' + q.exp; fb.className = 'q-feedback ok show'; }
  else { opts[i].classList.add('wrong'); fb.textContent = '✗ Not quite. ' + q.exp; fb.className = 'q-feedback fail show'; }
  document.getElementById('qscore-disp').textContent = qScore + '/' + (qIdx + 1);
  document.getElementById('qnext-btn').classList.add('show');
}
function nextQuestion() {
  qIdx++;
  if (qIdx >= questions.length) {
    document.getElementById('quiz-q-area').style.display = 'none';
    const res = document.getElementById('quiz-result'); res.classList.add('show');
    document.getElementById('qr-score').textContent = qScore + '/' + questions.length;
    document.getElementById('qprog').style.width = '100%';
    const pct = qScore / questions.length;
    document.getElementById('qr-msg').textContent = pct >= 0.875 ? '🏆 EXPERT! You really know your cold chains!' : pct >= 0.625 ? '🎯 Great job! Solid cold chain knowledge.' : pct >= 0.375 ? '📚 Good start! Keep learning about cold chain efficiency.' : '❄️ Keep exploring — cold chains are fascinating once you dig deeper.';
  } else showQuestion();
}
startQuiz();

// ══════════════════════════════════════════════════
//  FACILITY AUDIT CALCULATOR
// ══════════════════════════════════════════════════
function calculateAudit() {
  const type = document.getElementById('facilityType').value;
  const area = parseFloat(document.getElementById('area').value) || 200;
  const temp = parseFloat(document.getElementById('temperature').value);
  const age = document.getElementById('equipAge').value;
  const ins = document.getElementById('insulation').value;
  const hours = parseFloat(document.getElementById('hours').value) || 24;
  const rate = parseFloat(document.getElementById('rate').value) || 8;
  const door = document.getElementById('doorFreq').value;
  const base = { coldroom: 0.45, warehouse: 0.35, truck: 1.2, retail: 0.65, freezer: 0.9 };
  const af = { new: 1, mid: 1.18, old: 1.38 }, inf = { good: 1, fair: 1.15, poor: 1.35 }, df = { low: 1, medium: 1.1, high: 1.25 };
  let ei = base[type] * (temp >= 0 ? 1 : 1 + Math.abs(temp) * 0.04) * (hours / 24) * af[age] * inf[ins] * df[door];
  const daily = ei * area, monthly = daily * 30 * rate;
  const sp = (af[age] - 1) * 0.5 + (inf[ins] - 1) * 0.6 + (df[door] - 1) * 0.4;
  const yearly = sp * daily * 365 * rate, co2 = daily * 30 * 0.82;
  const eff = Math.max(10, Math.round(100 - ((af[age] - 1) + (inf[ins] - 1) + (df[door] - 1)) * 100));
  const recs = [];
  if (age === 'old') recs.push('Upgrade to inverter-based compressors — old units consume up to 40% more energy and are more prone to failure.');
  if (age === 'mid') recs.push('Clean condenser coils and service refrigerant levels — fouled coils reduce COP by 10–15%.');
  if (ins === 'poor') recs.push('URGENT: Repair insulation panels and door seals immediately — this is your largest single point of energy loss.');
  if (ins === 'fair') recs.push('Re-seal door gaskets and scan with thermal camera to find hidden cold air leaks.');
  if (door === 'high') recs.push('Install PVC strip curtains or automatic air curtains — frequent door opening is a major and very fixable cold loss source.');
  if (door === 'medium') recs.push('Train staff on door discipline — zero cost and saves approximately 10% of energy.');
  if (temp <= -18) recs.push('Optimize defrost cycle timing — excess frost buildup severely reduces heat exchange efficiency.');
  recs.push('Install IoT temperature and energy sensors — real-time monitoring catches faults before they become costly.');
  if (hours < 24) recs.push('Program night setback mode — slightly raising temperature during off-hours reduces compressor runtime significantly.');
  recs.push('Consider solar panels to offset high electricity consumption — typical payback 4–6 years in India.');
  document.getElementById('r-consumption').textContent = daily.toFixed(1);
  document.getElementById('r-monthly').textContent = '₹' + Math.round(monthly).toLocaleString('en-IN');
  document.getElementById('r-savings').textContent = '₹' + Math.round(yearly).toLocaleString('en-IN');
  document.getElementById('r-co2').textContent = Math.round(co2);
  setTimeout(() => { document.getElementById('eff-bar').style.width = eff + '%'; }, 200);
  document.getElementById('eff-lbl').textContent = eff + ' / 100';
  document.getElementById('rec-list').innerHTML = recs.map(r => `<div class="reci"><span class="recarr">▶</span><span>${r}</span></div>`).join('');
  const el = document.getElementById('results'); el.classList.add('visible'); el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ══════════════════════════════════════════════════
//  ASSET AUDITOR — DATA LAYER
// ══════════════════════════════════════════════════
const DB = {
  getAssets() { try { return JSON.parse(localStorage.getItem('cv_assets') || '[]'); } catch { return []; } },
  save(assets) { localStorage.setItem('cv_assets', JSON.stringify(assets)); }
};

function calcAsset(raw) {
  const heatLoad = raw.mass * raw.cp * raw.dt;
  const qColdKW = heatLoad / 3600;
  const wInput = qColdKW / raw.cop;
  const energyDay = wInput * raw.hours;
  const costDay = energyDay * raw.rate;
  const costMonth = costDay * 30;
  const effRatio = raw.pvalue > 0 ? energyDay / raw.pvalue : 0;
  const cop = raw.cop;
  let rating, ratingClass;
  if (cop >= 3 && effRatio < 0.01) { rating = 'A+'; ratingClass = 'badge-good'; }
  else if (cop >= 2.5 && effRatio < 0.03) { rating = 'A'; ratingClass = 'badge-good'; }
  else if (cop >= 2 && effRatio < 0.05) { rating = 'B'; ratingClass = 'badge-warn'; }
  else if (cop >= 1.5) { rating = 'C'; ratingClass = 'badge-warn'; }
  else { rating = 'D'; ratingClass = 'badge-bad'; }
  return { ...raw, heatLoad, qColdKW, wInput, energyDay, costDay, costMonth, effRatio, rating, ratingClass };
}

function addAsset() {
  const name = document.getElementById('a-name').value.trim();
  const category = document.getElementById('a-category').value;
  const mass = parseFloat(document.getElementById('a-mass').value);
  const cp = parseFloat(document.getElementById('a-cp').value);
  const dt = parseFloat(document.getElementById('a-dt').value);
  const cop = parseFloat(document.getElementById('a-cop').value);
  const hours = parseFloat(document.getElementById('a-hours').value);
  const rate = parseFloat(document.getElementById('a-rate').value);
  const pvalue = parseFloat(document.getElementById('a-pvalue').value) || 1;
  if (!name || isNaN(mass) || isNaN(cp) || isNaN(dt) || isNaN(cop) || isNaN(hours) || isNaN(rate)) {
    const msg = document.getElementById('asset-msg'); msg.style.color = 'var(--danger)'; msg.textContent = 'Please fill all fields correctly.'; msg.style.display = 'block'; setTimeout(() => msg.style.display = 'none', 3000); return;
  }
  const raw = { id: Date.now(), name, category, mass, cp, dt, cop, hours, rate, pvalue, createdAt: new Date().toLocaleDateString('en-IN') };
  const asset = calcAsset(raw);
  const assets = DB.getAssets(); assets.push(asset); DB.save(assets);
  const msg = document.getElementById('asset-msg'); msg.style.color = 'var(--good)'; msg.textContent = '✓ Asset "' + name + '" added!'; msg.style.display = 'block';
  setTimeout(() => msg.style.display = 'none', 3000);
  ['a-name', 'a-mass', 'a-cp', 'a-dt', 'a-cop', 'a-hours', 'a-rate', 'a-pvalue'].forEach(id => document.getElementById(id).value = '');
  renderOverview(); renderTable(); renderAnalytics();
}

function deleteAsset(id) {
  let assets = DB.getAssets();
  assets = assets.filter(a => a.id !== id);
  DB.save(assets); renderOverview(); renderTable(); renderAnalytics();
}

// ══════════════════════════════════════════════════
//  ASSET AUDITOR — OVERVIEW
// ══════════════════════════════════════════════════
function renderOverview() {
  const assets = DB.getAssets();
  const el = document.getElementById('overview-stats');
  if (!assets.length) {
    el.innerHTML = '<div class="empty"><div class="empty-icon">📊</div>No assets yet. Add one in the Add Asset tab.</div>';
    document.getElementById('category-chart').innerHTML = '<div class="empty">No data</div>';
    document.getElementById('tips-container').innerHTML = '<div class="empty"><div class="empty-icon">💡</div>Add assets to generate tips</div>';
    document.getElementById('accum-totals').innerHTML = ''; return;
  }
  const totalEnergy = assets.reduce((s, a) => s + a.energyDay, 0);
  const totalCostDay = assets.reduce((s, a) => s + a.costDay, 0);
  const totalMonthCost = assets.reduce((s, a) => s + a.costMonth, 0);
  const avgCOP = assets.reduce((s, a) => s + a.cop, 0) / assets.length;
  el.innerHTML = `
    <div class="stat-card"><div class="stat-label">Total Assets</div><div class="stat-value">${assets.length}</div></div>
    <div class="stat-card"><div class="stat-label">Total Energy / Day</div><div class="stat-value">${totalEnergy.toFixed(1)}<span class="stat-unit">kWh</span></div></div>
    <div class="stat-card"><div class="stat-label">Daily Cost</div><div class="stat-value">₹${totalCostDay.toFixed(0)}</div><div class="stat-delta ${avgCOP >= 2.5 ? 'good' : 'warn'}">Avg COP: ${avgCOP.toFixed(2)}</div></div>
    <div class="stat-card"><div class="stat-label">Monthly Cost</div><div class="stat-value">₹${(totalMonthCost / 1000).toFixed(1)}<span class="stat-unit">k</span></div></div>`;
  const cats = {};
  assets.forEach(a => { cats[a.category] = (cats[a.category] || 0) + a.energyDay; });
  const maxCat = Math.max(...Object.values(cats));
  document.getElementById('category-chart').innerHTML = Object.entries(cats).map(([cat, e]) => `
    <div class="bar-row">
      <div class="bar-label">${cat}</div>
      <div class="bar-track"><div class="bar-fill" style="width:${(e / maxCat * 100).toFixed(1)}%"></div></div>
      <div class="bar-val">${e.toFixed(1)} kWh</div>
    </div>`).join('');
  renderTips(assets);
  document.getElementById('accum-totals').innerHTML = `
    <div class="stat-card"><div class="stat-label">Total Heat Load</div><div class="stat-value">${(assets.reduce((s, a) => s + a.heatLoad, 0) / 1000).toFixed(1)}<span class="stat-unit">MJ</span></div></div>
    <div class="stat-card"><div class="stat-label">Monthly Energy</div><div class="stat-value">${(totalEnergy * 30 / 1000).toFixed(1)}<span class="stat-unit">MWh</span></div></div>
    <div class="stat-card"><div class="stat-label">Monthly Energy Bill</div><div class="stat-value">₹${(totalMonthCost / 1000).toFixed(1)}<span class="stat-unit">k</span></div></div>
    <div class="stat-card"><div class="stat-label">Annual Energy Bill</div><div class="stat-value">₹${(totalMonthCost * 12 / 100000).toFixed(2)}<span class="stat-unit">L</span></div><div class="stat-delta bad">Total annual cost</div></div>`;
}

function renderTips(assets) {
  const el = document.getElementById('tips-container');
  if (!assets.length) { el.innerHTML = '<div class="empty"><div class="empty-icon">💡</div>Add assets to generate tips</div>'; return; }
  const tips = [];
  const avgCOP = assets.reduce((s, a) => s + a.cop, 0) / assets.length;
  const poorAssets = assets.filter(a => a.cop < 1.5);
  const highHeat = assets.filter(a => a.heatLoad > 5000);
  if (avgCOP < 2) tips.push({ text: `Average COP is ${avgCOP.toFixed(2)} — below industry benchmark of 2.5. Consider upgrading to inverter-driven compressors to improve COP by 20–35%.`, cls: 'danger' });
  if (poorAssets.length) tips.push({ text: `${poorAssets.length} asset(s) with COP < 1.5 detected: ${poorAssets.map(a => a.name).join(', ')}. Inspect refrigerant charge, condenser coils, and door seals.`, cls: 'warn' });
  if (highHeat.length) tips.push({ text: `High heat loads in: ${highHeat.map(a => a.name).join(', ')}. Install pre-cooling tunnels and improve insulation to reduce ΔT.`, cls: 'warn' });
  const inefficient = assets.slice().sort((a, b) => b.effRatio - a.effRatio);
  if (inefficient[0] && inefficient[0].effRatio > 0.1) tips.push({ text: `"${inefficient[0].name}" has the worst efficiency ratio (${inefficient[0].effRatio.toFixed(3)}). Consider load consolidation or off-peak scheduling.`, cls: '' });
  assets.forEach(a => { if (a.hours >= 22) tips.push({ text: `"${a.name}" runs ${a.hours}h/day. Shift 20% of operation to off-peak hours (11pm–6am) to cut cost by ₹${(a.costDay * 0.2 * 0.3).toFixed(0)}/day.`, cls: '' }); });
  if (tips.length === 0) tips.push({ text: 'All assets within acceptable efficiency ranges. Keep monitoring COP and heat loads monthly.', cls: '' });
  el.innerHTML = tips.slice(0, 5).map(t => `<div class="tip-box ${t.cls}">💡 ${t.text}</div>`).join('');
}

// ══════════════════════════════════════════════════
//  ASSET AUDITOR — TABLE
// ══════════════════════════════════════════════════
let sortKey = 'effRatio', sortDir = 1;
function sortTable(key) { if (sortKey === key) sortDir *=-1; else { sortKey = key; sortDir = 1; } renderTable(); }
function renderTable() {
  let assets = DB.getAssets();
  const filterCat = document.getElementById('filter-cat')?.value || '';
  if (filterCat) assets = assets.filter(a => a.category === filterCat);
  assets.sort((a, b) => { const av = a[sortKey] ?? ''; const bv = b[sortKey] ?? ''; if (typeof av === 'number') return sortDir * (av - bv); return sortDir * String(av).localeCompare(String(bv)); });
  const body = document.getElementById('table-body');
  if (!assets.length) { body.innerHTML = '<tr><td colspan="9"><div class="empty"><div class="empty-icon">📋</div>No assets found</div></td></tr>'; return; }
  body.innerHTML = assets.map(a => `
    <tr>
      <td><strong>${a.name}</strong><br><small style="color:var(--dim)">${a.createdAt}</small></td>
      <td><span class="badge badge-warn">${a.category}</span></td>
      <td class="energy-col">${a.heatLoad.toFixed(0)}</td>
      <td class="cop-col">${a.cop.toFixed(2)}</td>
      <td class="energy-col">${a.energyDay.toFixed(1)}</td>
      <td class="cost-col">₹${a.costDay.toFixed(0)}</td>
      <td class="eff-col">${a.effRatio.toFixed(4)}</td>
      <td><span class="badge ${a.ratingClass}">${a.rating}</span></td>
      <td><button class="abtn abtn-danger" onclick="deleteAsset(${a.id})">✕</button></td>
    </tr>`).join('');
}

// ══════════════════════════════════════════════════
//  ASSET AUDITOR — ANALYTICS
// ══════════════════════════════════════════════════
function renderAnalytics() {
  const assets = DB.getAssets();
  if (!assets.length) {
    document.getElementById('monthly-chart').innerHTML = '<div class="empty">No data</div>';
    document.getElementById('cop-chart').innerHTML = '<div class="empty">No data</div>';
    runSim(); return;
  }
  const months = ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'];
  const baseMonthly = assets.reduce((s, a) => s + a.costMonth, 0);
  const monthlyData = months.map(m => ({ month: m, cost: baseMonthly * (0.85 + Math.random() * 0.3) }));
  const maxM = Math.max(...monthlyData.map(d => d.cost));
  document.getElementById('monthly-chart').innerHTML = monthlyData.map(d => `
    <div class="bar-row">
      <div class="bar-label">${d.month}</div>
      <div class="bar-track"><div class="bar-fill" style="width:${(d.cost / maxM * 100).toFixed(1)}%;background:var(--warn)"></div></div>
      <div class="bar-val">₹${(d.cost / 1000).toFixed(1)}k</div>
    </div>`).join('');
  const maxCOP = Math.max(...assets.map(a => a.cop), 4);
  document.getElementById('cop-chart').innerHTML = assets.map(a => `
    <div class="bar-row">
      <div class="bar-label">${a.name.slice(0, 18)}</div>
      <div class="bar-track"><div class="bar-fill" style="width:${(a.cop / maxCOP * 100).toFixed(1)}%;background:${a.cop >= 2.5 ? 'var(--good)' : a.cop >= 1.5 ? 'var(--warn)' : 'var(--danger)'}"></div></div>
      <div class="bar-val">${a.cop.toFixed(2)}</div>
    </div>`).join('');
  runSim();
}

function runSim() {
  const assets = DB.getAssets();
  const priceAdj = parseFloat(document.getElementById('sim-price')?.value || 0);
  const hoursRed = parseFloat(document.getElementById('sim-hours')?.value || 0);
  document.getElementById('sim-price-val').textContent = (priceAdj >= 0 ? '+' : '') + priceAdj + '%';
  document.getElementById('sim-hours-val').textContent = hoursRed + '%';
  const baseDaily = assets.reduce((s, a) => s + a.costDay, 0);
  const newDaily = baseDaily * (1 + priceAdj / 100) * (1 - hoursRed / 100);
  const saving = baseDaily - newDaily;
  document.getElementById('sim-result').innerHTML = assets.length ? `
    <div>Current daily cost: <span style="color:var(--warn)">₹${baseDaily.toFixed(0)}</span> &nbsp;→&nbsp; Projected: <span style="color:var(--nc)">₹${newDaily.toFixed(0)}</span></div>
    <div>Daily saving / extra cost: <span style="color:${saving >= 0 ? 'var(--good)' : 'var(--danger)'}">₹${Math.abs(saving).toFixed(0)} ${saving >= 0 ? 'saved' : 'extra'}/day</span></div>
    <div>Annual impact: <span style="color:${saving >= 0 ? 'var(--good)' : 'var(--danger)'}">₹${(Math.abs(saving) * 365 / 1000).toFixed(1)}k ${saving >= 0 ? 'saved' : 'extra'}/year</span></div>`
    : '<div style="color:var(--dim);font-size:.82rem;">Add assets and adjust sliders to see projected cost changes</div>';
}

// ══════════════════════════════════════════════════
//  ASSET AUDITOR — TAB SWITCH
// ══════════════════════════════════════════════════
function switchATab(tab) {
  document.querySelectorAll('.atab').forEach((t, i) => {
    const tabs = ['overview', 'add-asset', 'audit-table', 'analytics'];
    t.classList.toggle('active', tabs[i] === tab);
  });
  document.querySelectorAll('.atab-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('atab-' + tab).classList.add('active');
  if (tab === 'overview') renderOverview();
  if (tab === 'audit-table') renderTable();
  if (tab === 'analytics') renderAnalytics();
}

// ══════════════════════════════════════════════════
//  EXPORT CSV
// ══════════════════════════════════════════════════
function exportCSV() {
  const assets = DB.getAssets();
  if (!assets.length) return alert('No assets to export.');
  const headers = ['Name', 'Category', 'Mass(kg)', 'Cp', 'DeltaT', 'HeatLoad(kJ)', 'COP', 'Energy/Day(kWh)', 'Cost/Day(INR)', 'EffRatio', 'Rating'];
  const rows = assets.map(a => [a.name, a.category, a.mass, a.cp, a.dt, a.heatLoad.toFixed(1), a.cop.toFixed(2), a.energyDay.toFixed(1), a.costDay.toFixed(0), a.effRatio.toFixed(4), a.rating]);
  const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'cold-vault-audit.csv'; a.click();
}

// ══════════════════════════════════════════════════
//  INIT
// ══════════════════════════════════════════════════
renderOverview();
renderTable();