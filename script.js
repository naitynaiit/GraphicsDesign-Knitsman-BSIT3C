// ================= HELPERS =================
function openModal(modal) {
  if (modal) modal.hidden = false;
}

function closeModal(modal) {
  if (modal) modal.hidden = true;
}

// ================= 1. CURRICULUM TAB FILTERING (HOMEPAGE) =================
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

// ================= 2. APPLY NOW MODAL (BOTH PAGES) =================
const applyModal = document.getElementById('applyModal');
const openApplyBtns = document.querySelectorAll('.open-apply-modal');
const closeApplyBtn = document.getElementById('closeApplyModal');
const applyForm = document.getElementById('applyForm');
const applySuccess = document.getElementById('applySuccess');
const resetApplyBtn = document.getElementById('resetApplyModal');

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

// ================= 3. CURRICULUM PILLAR DETAIL MODAL (HOMEPAGE) =================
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

// ================= 4. MEMBER LOGO & BIO MODAL (ABOUT PAGE) =================
const memberCards = Array.from(document.querySelectorAll('.member-card'));
const memberModal = document.getElementById('memberModal');
const closeMemberBtn = document.getElementById('closeMemberModal');
const prevMemberBtn = document.getElementById('prevMemberBtn');
const nextMemberBtn = document.getElementById('nextMemberBtn');

let currentMemberIdx = 0;

function showMemberModal(index) {
  if (!memberCards.length || !memberModal) return;
  currentMemberIdx = (index + memberCards.length) % memberCards.length;
  const card = memberCards[currentMemberIdx];

  const img = card.querySelector('img');
  const modalImg = document.getElementById('memberModalImg');
  modalImg.src = img ? img.getAttribute('src') : '';
  modalImg.alt = img ? img.getAttribute('alt') : '';

  document.getElementById('memberModalName').textContent = card.querySelector('h3').textContent;
  document.getElementById('memberModalRole').textContent = card.querySelector('.role-badge').textContent;
  document.getElementById('memberModalBio').textContent = card.querySelector('.member-bio').textContent;

  const contribEl = document.getElementById('memberModalContrib');
  contribEl.textContent = card.dataset.contrib || '';
  contribEl.style.display = card.dataset.contrib ? 'inline-block' : 'none';

  openModal(memberModal);
}

memberCards.forEach((card, idx) => {
  card.querySelectorAll('.open-member-modal').forEach((trigger) => {
    trigger.addEventListener('click', () => showMemberModal(idx));
  });
});

if (closeMemberBtn) {
  closeMemberBtn.addEventListener('click', () => closeModal(memberModal));
}

if (prevMemberBtn) {
  prevMemberBtn.addEventListener('click', () => showMemberModal(currentMemberIdx - 1));
}

if (nextMemberBtn) {
  nextMemberBtn.addEventListener('click', () => showMemberModal(currentMemberIdx + 1));
}

// ================= 5. GLOBAL MODAL CLOSE (BACKDROP & ESC) =================
document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal(backdrop);
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal(applyModal);
    closeModal(pillarModal);
    closeModal(memberModal);
  }
});