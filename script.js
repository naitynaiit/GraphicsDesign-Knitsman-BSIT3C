// ================= 1. CURRICULUM TAB FILTERING =================
const tabButtons = document.querySelectorAll('.tab-btn');
const studioCards = document.querySelectorAll('.studio-card');

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    tabButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    studioCards.forEach((card) => {
      card.classList.remove('dimmed', 'highlighted');
      if (filter !== 'all') {
        if (card.dataset.category === filter) {
          card.classList.add('highlighted');
        } else {
          card.classList.add('dimmed');
        }
      }
    });
  });
});

// ================= 2. APPLY NOW MODAL =================
const applyModal = document.getElementById('applyModal');
const openApplyBtns = document.querySelectorAll('.open-apply-modal');
const closeApplyBtn = document.getElementById('closeApplyModal');
const applyForm = document.getElementById('applyForm');
const applySuccess = document.getElementById('applySuccess');
const resetApplyBtn = document.getElementById('resetApplyModal');

function openModal(modal) {
  if (modal) modal.hidden = false;
}

function closeModal(modal) {
  if (modal) modal.hidden = true;
}

openApplyBtns.forEach((btn) => {
  btn.addEventListener('click', () => openModal(applyModal));
});

if (closeApplyBtn) {
  closeApplyBtn.addEventListener('click', () => closeModal(applyModal));
}

if (applyForm) {
  applyForm.addEventListener('submit', (e) => {
    e.preventDefault();
    applyForm.hidden = true;
    applySuccess.hidden = false;
  });
}

if (resetApplyBtn) {
  resetApplyBtn.addEventListener('click', () => {
    applyForm.reset();
    applyForm.hidden = false;
    applySuccess.hidden = true;
    closeModal(applyModal);
  });
}

// ================= 3. CURRICULUM PILLAR DETAIL MODAL =================
const pillarData = {
  pattern: {
    kicker: 'PILLAR 01 • PATTERN ENGINEERING',
    title: 'Pattern Engineering & 3D Draping',
    desc: 'Build a mathematical and spatial foundation for fitting diverse human silhouettes.',
    courses: [
      'TAIL 101 — Anthropometrics & Flat Pattern Drafting',
      'TAIL 202 — 3D Dress Form Draping & Moulage',
      'TAIL 301 — Size Grading & Fit Diagnostics'
    ]
  },
  couture: {
    kicker: 'PILLAR 02 • COUTURE CRAFT',
    title: 'Couture & Bespoke Construction',
    desc: 'Master classic hand-tailoring, structural interlinings, and Filipino heritage formalwear.',
    courses: [
      'TAIL 104 — Hand-Stitching & Seam Architecture',
      'TAIL 205 — Full-Canvas Suiting & Outerwear',
      'TAIL 306 — Heritage Barong & Formalwear Tailoring'
    ]
  },
  textile: {
    kicker: 'PILLAR 03 • TEXTILES & SUSTAINABILITY',
    title: 'Textile Science & Sustainability',
    desc: 'Explore fiber behavior, local Southern Leyte weaves, natural dyes, and zero-waste cutting.',
    courses: [
      'TEXT 102 — Fiber Science & Fabric Mechanics',
      'TEXT 204 — Indigenous Weaves & Natural Dyeing',
      'TEXT 308 — Zero-Waste & Circular Garment Design'
    ]
  },
  business: {
    kicker: 'PILLAR 04 • DIGITAL ATELIER',
    title: 'Atelier Business & Apparel CAD',
    desc: 'Bridge craftsmanship with 3D virtual simulation, digital markers, and brand entrepreneurship.',
    courses: [
      'ATEL 201 — Digital Pattern CAD & 3D Virtual Fitting',
      'ATEL 304 — Bespoke Pricing & Studio Operations',
      'ATEL 401 — Capstone Runway Collection & OJT'
    ]
  }
};

const pillarModal = document.getElementById('pillarModal');
const closePillarBtn = document.getElementById('closePillarModal');
const pillarBtns = document.querySelectorAll('.open-pillar-modal');
const applyFromPillarBtn = document.querySelector('.open-apply-from-pillar');

pillarBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const info = pillarData[btn.dataset.pillar];
    if (!info) return;
    document.getElementById('pillarModalKicker').textContent = info.kicker;
    document.getElementById('pillarModalTitle').textContent = info.title;
    document.getElementById('pillarModalDesc').textContent = info.desc;

    const listEl = document.getElementById('pillarModalCourses');
    listEl.innerHTML = info.courses.map((c) => `<li>${c}</li>`).join('');
    openModal(pillarModal);
  });
});

if (closePillarBtn) {
  closePillarBtn.addEventListener('click', () => closeModal(pillarModal));
}

if (applyFromPillarBtn) {
  applyFromPillarBtn.addEventListener('click', () => {
    closeModal(pillarModal);
    openModal(applyModal);
  });
}

// Close modals on backdrop click or Escape key
document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal(backdrop);
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal(applyModal);
    closeModal(pillarModal);
  }
});