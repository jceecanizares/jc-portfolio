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
