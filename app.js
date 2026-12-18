const INTRO_PITCH = `Hi, I'm John Edcee Canizares (JC) — an AI Workflow Automation & Operations Specialist. I build 24/7 n8n and Google Apps Script pipelines, manage CRM & executive reporting systems, and run multi-platform social media & short-form video operations. Available immediately for remote USD roles.`;

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2200);
}

document.getElementById('btnCopyPitch')?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(INTRO_PITCH);
    showToast('Intro pitch copied to clipboard!');
  } catch {
    showToast('Copy failed — please select manually.');
  }
});

document.getElementById('btnPrint')?.addEventListener('click', () => window.print());

const tabBtns = document.querySelectorAll('.tab-btn');
const sections = document.querySelectorAll('[data-section]');

tabBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    tabBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const target = btn.dataset.tab;
    sections.forEach((sec) => {
      if (target === 'all' || sec.dataset.section === target) {
        sec.classList.remove('hidden');
      } else {
        sec.classList.add('hidden');
      }
    });
  });
});

// Interactive Detail Modal for clicking any card, KPI, or skill row
const modal = document.getElementById('detailModal');
const mTag = document.getElementById('modalTag');
const mTitle = document.getElementById('modalTitle');
const mDesc = document.getElementById('modalDesc');
const mPoints = document.getElementById('modalPoints');

function openDetail(tag, title, desc, pointsStr) {
  if (!modal) return;
  mTag.textContent = tag || 'Details';
  mTitle.textContent = title || '';
  mDesc.textContent = desc || '';
  const pts = (pointsStr || '').split('|').map((s) => s.trim()).filter(Boolean);
  mPoints.innerHTML = pts.map((p) => `<li>${p}</li>`).join('');
  modal.classList.remove('hidden');
}

document.querySelectorAll('[data-detail-title]').forEach((el) => {
  el.addEventListener('click', () => {
    openDetail(
      el.dataset.detailTag,
      el.dataset.detailTitle,
      el.dataset.detailDesc,
      el.dataset.detailPoints
    );
  });
});

document.getElementById('modalClose')?.addEventListener('click', () => modal.classList.add('hidden'));
modal?.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.add('hidden');
});

// Lightbox for portraits
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
document.querySelectorAll('.photo-card img, .portrait-wrap img, .jui-shot img').forEach((img) => {
  img.addEventListener('click', () => {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = img.src;
    lightbox.classList.remove('hidden');
  });
});
lightbox?.addEventListener('click', () => lightbox.classList.add('hidden'));

// Interactive ROI Calculator
const roiHours = document.getElementById('roiHours');
const roiRate = document.getElementById('roiRate');
function updateRoi() {
  if (!roiHours || !roiRate) return;
  const hrs = Number(roiHours.value);
  const rate = Number(roiRate.value);
  const reclaimedMonthly = Math.round(hrs * 4.33 * 0.8);
  const annualUsd = Math.round(reclaimedMonthly * 12 * rate);
  document.getElementById('roiHoursVal').textContent = `${hrs} hrs/wk`;
  document.getElementById('roiRateVal').textContent = `$${rate}/hr`;
  document.getElementById('roiMonthlyHrs').textContent = `${reclaimedMonthly} hrs`;
  document.getElementById('roiAnnualUsd').textContent = `$${annualUsd.toLocaleString()}`;
}
roiHours?.addEventListener('input', updateRoi);
roiRate?.addEventListener('input', updateRoi);
updateRoi();

// Interactive Production Pipeline Explorer
const PIPELINES = {
  intake: [
    { step: '01 / Capture', val: 'Mobile HTML Portal -> doPost Webhook' },
    { step: '02 / Sync', val: '3-Way Dedup: SQLite + Sheets + Drive' },
    { step: '03 / Pre-Check', val: 'Local Tesseract OCR + Rule Gate' },
    { step: '04 / Digest', val: '9 AM & 6 PM Auto EOD Telegram Alerts' },
  ],
  video: [
    { step: '01 / Edit DNA', val: 'FFmpeg Scene Cuts -> edit-dna.json ($0)' },
    { step: '02 / Studio VO', val: 'Kokoro-82M Neural + edge-tts Taglish' },
    { step: '03 / Captions', val: 'faster-whisper Word-Synced Timestamps' },
    { step: '04 / Render', val: 'Remotion Multi-Cam + Cinzel Bold + SFX' },
  ],
  poster: [
    { step: '01 / Base Scene', val: 'Anchored Architecture / Editorial Photo' },
    { step: '02 / Cutout', val: 'Local rembg Subject Alpha Isolation' },
    { step: '03 / Composite', val: 'Headline Tucked Behind Shoulders in CSS' },
    { step: '04 / Output', val: '2x DPI PNG (2160x2700) in 0.2s (0 Typos)' },
  ],
  n8n: [
    { step: '01 / Trigger', val: 'REST Webhook / Form / Inbox Event' },
    { step: '02 / Intelligence', val: 'Structured JSON Classifier & Router' },
    { step: '03 / Actions', val: 'Sheets CRM + Gmail Follow-Up + Calendar' },
    { step: '04 / Verification', val: 'Live HTTP 200 OK + Retry Safe Alerts' },
  ],
};
const pipeFlow = document.getElementById('pipeFlow');
const pipeTabs = document.querySelectorAll('#pipeTabs .pipe-tab');
function renderPipeline(key) {
  if (!pipeFlow || !PIPELINES[key]) return;
  pipeFlow.innerHTML = PIPELINES[key]
    .map((s) => `<div class="pipe-step"><span>${s.step}</span><strong>${s.val}</strong></div>`)
    .join('');
}
pipeTabs.forEach((btn) => {
  btn.addEventListener('click', () => {
    pipeTabs.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderPipeline(btn.dataset.pipe);
  });
});
renderPipeline('intake');
