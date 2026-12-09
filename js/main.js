/**
 * SEN DIAGNOSTICS - MULTI-PAGE 3D & CLINICAL ENGINE
 * Tailwind + Vanilla 3D integration
 * Functions:
 * - 3D Canvas Molecular Mesh (Home)
 * - 3D Flip-Flop Card Mechanics (Packages & Home)
 * - Real-Time Test Search & Category Filter (Tests & Home)
 * - Interactive Booking Engine & Direct WhatsApp Dispatch
 * - 2026 List of Holidays Modal
 * - Mobile Navigation Drawer
 * - Toast Feedback Alerts
 */

document.addEventListener('DOMContentLoaded', () => {
  init3DCanvas();
  init3DTilt();
  initFlipCards();
  initTestDirectory();
  initBookingSystem();
  initHolidayModal();
  initAccordion();
  initMobileNav();
  initTimelineTree();
  initHeroTypewriter();
  initHeroVideo();
  initSenAIDoctorBot();
});

/* ==========================================================================
   1. Interactive 3D Canvas Molecular Simulation (Home Page Hero)
   ========================================================================== */
function init3DCanvas() {
  const container = document.getElementById('canvas3d-container');
  if (!container) return;

  const canvas = document.createElement('canvas');
  canvas.id = 'hero-3d-canvas';
  container.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  let width, height;
  let particles = [];
  const particleCount = 45;
  const connectionDistance = 140;

  const mouse = {
    x: null,
    y: null,
    radius: 160
  };

  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  function resize() {
    width = canvas.width = container.clientWidth;
    height = canvas.height = container.clientHeight;
    createParticles();
  }

  class BioNode {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.z = Math.random() * 200 + 50;
      this.vx = (Math.random() - 0.5) * 0.7;
      this.vy = (Math.random() - 0.5) * 0.7;
      this.radius = (Math.random() * 3 + 2) * (this.z / 150);
      
      // Clinical palette: Medical Cyan, Charcoal Blue, Orange
      const colors = ['#0284C7', '#38BDF8', '#EA580C', '#10B981'];
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.baseAlpha = Math.random() * 0.5 + 0.3;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x -= (dx / dist) * force * 3;
          this.y -= (dy / dist) * force * 3;
        }
      }
    }

    draw() {
      const alpha = this.baseAlpha * (this.z / 200);
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = alpha;
      ctx.shadowBlur = 10;
      ctx.shadowColor = this.color;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    }
  }

  function createParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new BioNode());
    }
  }

  function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < connectionDistance) {
          const alpha = (1 - dist / connectionDistance) * 0.22;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = '#0284C7';
          ctx.globalAlpha = alpha;
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    connectParticles();
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resize);
  resize();
  animate();
}

/* ==========================================================================
   2. 3D Perspective Tilt on Mouse Movement
   ========================================================================== */
function init3DTilt() {
  if (window.matchMedia && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const tiltCards = document.querySelectorAll('[data-3d-tilt]');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
  });
}

/* ==========================================================================
   3. 3D Flip-Flop Card Mechanics & Advanced Gesture System (Click, Hover, Swipe)
   ========================================================================== */
function initFlipCards() {
  const flipCards = document.querySelectorAll('.flip-card-3d-wrap');
  if (!flipCards.length) return;

  flipCards.forEach(card => {
    const inner = card.querySelector('.flip-card-3d-inner');
    const frontFace = card.querySelector('.flip-card-3d-front');
    const backFace = card.querySelector('.flip-card-3d-back');
    if (!inner) return;

    // Remove any conflicting inline transform styles so CSS handles GPU flipping cleanly
    inner.style.transform = '';

    // 1. Inject Visual Gesture Corner Fold on Front Face
    if (frontFace && !frontFace.querySelector('.flip-corner-fold')) {
      const fold = document.createElement('div');
      fold.className = 'flip-corner-fold';
      fold.setAttribute('title', 'Click to flip');
      fold.innerHTML = '<i class="fas fa-sync-alt"></i>';
      frontFace.appendChild(fold);
    }

    // 2. ONE-TOUCH / ONE-CLICK FLIP-FLOP FOR LAPTOP, DESKTOP & MOBILE
    card.addEventListener('click', (e) => {
      // Don't flip when clicking booking button
      if (e.target.closest('button[onclick*="openBookingModal"], .btn-hospital-orange[onclick]')) {
        return;
      }
      // Don't flip when clicking links
      if (e.target.closest('a')) {
        return;
      }
      // Don't flip when scrolling inside the back-side checklist
      if (e.target.closest('.back-test-scroll-area')) {
        return;
      }

      // Flip card on click/tap!
      card.classList.toggle('flipped');
    });

    // 3. Explicit triggers for back button & chips
    const backTriggers = card.querySelectorAll('.btn-flip-back');
    backTriggers.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        e.preventDefault();
        card.classList.remove('flipped');
      });
    });

    const frontTriggers = card.querySelectorAll('.btn-trigger-flip, .flip-flop-indicator, .flip-corner-fold');
    frontTriggers.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        e.preventDefault();
        card.classList.toggle('flipped');
      });
    });

    // 4. Touch swipe gesture for mobile / touchscreen laptops
    let touchStartX = 0;
    let touchStartY = 0;
    card.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
    }, { passive: true });

    card.addEventListener('touchend', (e) => {
      if (e.target.closest('.back-test-scroll-area') || e.target.closest('button') || e.target.closest('a')) return;
      const diffX = e.changedTouches[0].clientX - touchStartX;
      const diffY = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY) * 1.4) {
        if (diffX < 0) {
          card.classList.add('flipped');
        } else {
          card.classList.remove('flipped');
        }
      }
    }, { passive: true });

    // 5. Keyboard Accessibility (Enter or Space key to flip)
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', 'Health package card. Click or press Enter to flip.');
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        if (e.target.closest('button') || e.target.closest('a')) return;
        e.preventDefault();
        card.classList.toggle('flipped');
      }
    });
  });

  // Package Category Tabs
  const tabBtns = document.querySelectorAll('.tab-filter-package');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => {
        b.classList.remove('bg-[#F37021]', 'bg-gray-900', 'text-white', 'border-[#F37021]', 'shadow-md');
        b.classList.add('bg-white', 'text-gray-700', 'border-gray-300');
      });
      btn.classList.add('bg-[#F37021]', 'text-white', 'border-[#F37021]', 'shadow-md');
      btn.classList.remove('bg-white', 'text-gray-700', 'border-gray-300');

      const filter = btn.getAttribute('data-filter');
      flipCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });
    });
  });
}

/* ==========================================================================
   4. Real-Time Diagnostic Test Search Engine
   ========================================================================== */
const testDatabase = [
  { name: 'Complete Blood Count (CBC) with Peripheral Smear', price: 350, sample: 'EDTA Whole Blood', time: 'Same Day', cat: 'hematology' },
  { name: 'Kidney Function Test (KFT / RFT - 7 Tests)', price: 900, sample: 'Serum (Fasting/Random)', time: 'Same Day', cat: 'biochemistry' },
  { name: 'Liver Function Test (LFT - 11 Tests)', price: 900, sample: 'Serum (Fasting)', time: 'Same Day', cat: 'biochemistry' },
  { name: 'LFT + KFT Combo Profile', price: 1530, sample: 'Serum', time: 'Same Day', cat: 'biochemistry' },
  { name: 'Lipid Profile (8 Essential Parameters)', price: 900, sample: 'Serum (10-12 hrs Fasting)', time: 'Same Day', cat: 'cardiac' },
  { name: 'HbA1c (Glycosylated Hemoglobin)', price: 500, sample: 'EDTA Blood (Random)', time: 'Same Day', cat: 'diabetes' },
  { name: 'Thyroid Profile Total (T3, T4, TSH)', price: 600, sample: 'Serum (Fasting)', time: 'Same Day', cat: 'biochemistry' },
  { name: 'Vitamin D (25-Hydroxy)', price: 1200, sample: 'Serum', time: 'Same Day', cat: 'biochemistry' },
  { name: 'Vitamin B12 (Cyanocobalamin)', price: 1000, sample: 'Serum', time: 'Same Day', cat: 'biochemistry' },
  { name: 'Serum Ferritin', price: 650, sample: 'Serum', time: 'Same Day', cat: 'hematology' },
  { name: 'HOMA-IR (Insulin Resistance Index)', price: 900, sample: 'Fasting Serum', time: 'Same Day', cat: 'diabetes' },
  { name: 'Blood Urea Nitrogen (BUN)', price: 150, sample: 'Serum', time: 'Same Day', cat: 'biochemistry' },
  { name: 'Serum Creatinine', price: 150, sample: 'Serum', time: 'Same Day', cat: 'biochemistry' },
  { name: 'Serum Uric Acid', price: 150, sample: 'Serum', time: 'Same Day', cat: 'biochemistry' },
  { name: 'Serum Electrolytes (Na+, K+, Cl-)', price: 450, sample: 'Serum', time: 'Same Day', cat: 'biochemistry' },
  { name: 'Beta Thalassemia HPLC (Hemoglobin Variant)', price: 1000, sample: 'EDTA Whole Blood', time: '48 Hours', cat: 'hematology' },
  { name: 'Cardiac High-Sensitivity CRP (hs-CRP)', price: 600, sample: 'Serum', time: 'Same Day', cat: 'cardiac' },
  { name: 'NT-proBNP (Heart Failure Marker)', price: 2500, sample: 'Serum/Plasma', time: 'Same Day', cat: 'cardiac' },
  { name: 'Troponin-I (High Sensitivity)', price: 1400, sample: 'Serum', time: 'Same Day', cat: 'cardiac' },
  { name: 'D-Dimer Quantitative Assay', price: 1200, sample: 'Citrate Plasma', time: 'Same Day', cat: 'hematology' },
  { name: 'Urine Albumin:Creatinine Ratio (ACR)', price: 550, sample: 'Spot Urine', time: 'Same Day', cat: 'routine' },
  { name: 'Urine Routine & Microscopic Examination', price: 150, sample: 'Clean Catch Urine', time: 'Same Day', cat: 'routine' },
  { name: 'Blood Glucose (Fasting or PP or Random)', price: 60, sample: 'Fluoride Plasma', time: 'Same Day', cat: 'diabetes' },
  { name: 'Total IgE (Allergy Screening Marker)', price: 800, sample: 'Serum', time: 'Same Day', cat: 'immunology' },
  { name: 'Rheumatoid Factor (RA Factor) Quantitative', price: 400, sample: 'Serum', time: 'Same Day', cat: 'immunology' },
  { name: 'Anti-Streptolysin O (ASO Titre)', price: 400, sample: 'Serum', time: 'Same Day', cat: 'immunology' },
  { name: 'Viral Markers Combo (HIV 1 & 2, HBsAg, HCV)', price: 1200, sample: 'Serum', time: 'Same Day', cat: 'immunology' },
  { name: 'Microbiological Automated Culture & Sensitivity', price: 800, sample: 'Urine/Pus/Sputum', time: '48-72 Hours', cat: 'routine' },
  { name: 'Serum Lipase / Amylase', price: 700, sample: 'Serum', time: 'Same Day', cat: 'biochemistry' },
  { name: 'Fluid Analysis (Pleural / Ascitic Fluid)', price: 750, sample: 'Aspirated Fluid', time: 'Same Day', cat: 'routine' }
];

function initTestDirectory() {
  const searchInput = document.getElementById('test-search-field');
  const resultsGrid = document.getElementById('tests-display-grid');
  const categoryPills = document.querySelectorAll('.category-pill-filter');
  const counterSpan = document.getElementById('test-count-indicator');

  if (!resultsGrid) return;

  let currentCategory = 'all';
  let query = '';

  function render() {
    const list = testDatabase.filter(item => {
      const matchCat = currentCategory === 'all' || item.cat === currentCategory;
      const matchQuery = item.name.toLowerCase().includes(query.toLowerCase()) ||
                         item.sample.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQuery;
    });

    if (counterSpan) {
      counterSpan.textContent = `${list.length} Diagnostic Tests Available`;
    }

    if (list.length === 0) {
      resultsGrid.innerHTML = `
        <div class="col-span-full text-center py-12 bg-white rounded-2xl border border-gray-200">
          <i class="fas fa-search text-4xl text-orange-500 mb-3"></i>
          <h4 class="text-xl font-bold text-gray-900 mb-1">No diagnostic test found for "${query}"</h4>
          <p class="text-gray-500 text-sm">Please call our Budh Marg central desk at <strong>+91 7481953528</strong> for assistance.</p>
        </div>
      `;
      return;
    }

    resultsGrid.innerHTML = list.map(t => `
      <div class="test-catalog-card">
        <div>
          <span class="text-xs font-bold text-sky-600 uppercase tracking-wider mb-1 block">${t.cat}</span>
          <h4 class="text-lg font-bold text-gray-900 mb-2">${highlight(t.name, query)}</h4>
          <div class="flex items-center gap-3 text-xs text-gray-500 mb-4">
            <span><i class="far fa-clock text-sky-600 mr-1"></i> ${t.time}</span>
            <span><i class="fas fa-vial text-orange-500 mr-1"></i> ${t.sample}</span>
          </div>
        </div>
        <div class="flex items-center justify-between pt-3 border-t border-dashed border-gray-200 mt-2">
          <span class="text-xl font-extrabold text-gray-900">₹${t.price.toLocaleString('en-IN')}</span>
          <button class="btn-hospital-outline text-xs px-3 py-1.5" onclick="openBookingModal('${t.name.replace(/'/g, "\\'")}', ${t.price})">
            <i class="fas fa-plus mr-1"></i> Book
          </button>
        </div>
      </div>
    `).join('');
  }

  function highlight(text, q) {
    if (!q) return text;
    const r = new RegExp(`(${q})`, 'gi');
    return text.replace(r, '<mark class="bg-orange-100 text-orange-700 px-1 rounded">$1</mark>');
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      query = e.target.value.trim();
      render();
    });
  }

  categoryPills.forEach(pill => {
    pill.addEventListener('click', () => {
      categoryPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentCategory = pill.getAttribute('data-cat');
      render();
    });
  });

  render();
}

/* ==========================================================================
   5. Interactive Booking System & WhatsApp Dispatch
   ========================================================================== */
function initBookingSystem() {
  const modal = document.getElementById('booking-modal');
  const closeBtn = document.getElementById('close-booking-modal');
  const form = document.getElementById('booking-form');

  if (!modal) return;

  window.openBookingModal = function(itemName = 'Sen 360 Health Profile (with Urine)', price = 4800) {
    const itemInput = document.getElementById('book-test-name');
    const priceDisplay = document.getElementById('book-price-display');

    if (itemInput) itemInput.value = itemName;
    if (priceDisplay) priceDisplay.textContent = `₹${price.toLocaleString('en-IN')}`;

    const dateInput = document.getElementById('book-date');
    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.min = today;
      dateInput.value = today;
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  window.closeBookingModal = function() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (closeBtn) closeBtn.addEventListener('click', window.closeBookingModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) window.closeBookingModal();
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('book-patient-name').value.trim();
      const phone = document.getElementById('book-patient-phone').value.trim();
      const testName = document.getElementById('book-test-name').value.trim();
      const date = document.getElementById('book-date').value;
      const slot = document.getElementById('book-slot').value;
      const type = document.querySelector('input[name="collection-type"]:checked').value;
      const address = document.getElementById('book-address').value.trim();

      if (!name || !phone) {
        showToast('Please enter patient name and contact number.', 'error');
        return;
      }

      const text = `*New Diagnostic Booking Request - Sen Diagnostics*\n` +
                   `----------------------------------------\n` +
                   `• *Patient Name:* ${name}\n` +
                   `• *Phone:* ${phone}\n` +
                   `• *Investigation / Package:* ${testName}\n` +
                   `• *Date & Slot:* ${date} (${slot})\n` +
                   `• *Type:* ${type === 'home' ? 'Home Sample Collection' : 'Lab Visit (Budh Marg, Patna)'}\n` +
                   (address ? `• *Address:* ${address}\n` : '') +
                   `----------------------------------------\n` +
                   `Please confirm this booking and send pre-test preparation instructions.`;

      const whatsappUrl = `https://wa.me/917481955502?text=${encodeURIComponent(text)}`;

      window.closeBookingModal();
      showToast('Redirecting to Sen Diagnostics WhatsApp Booking Desk...', 'success');

      setTimeout(() => {
        window.open(whatsappUrl, '_blank');
      }, 700);
    });
  }
}

/* ==========================================================================
   6. 2026 List of Holidays Modal
   ========================================================================== */
function initHolidayModal() {
  const modal = document.getElementById('holiday-modal');
  const openBtns = document.querySelectorAll('.open-holiday-modal');
  const closeBtn = document.getElementById('close-holiday-modal');

  if (!modal) return;

  openBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function close() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (closeBtn) closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
}

/* ==========================================================================
   7. Accordion Controller
   ========================================================================== */
function initAccordion() {
  const headers = document.querySelectorAll('.accordion-header-toggle');
  headers.forEach(h => {
    h.addEventListener('click', () => {
      const parent = h.closest('.accordion-item-wrap');
      const body = parent.querySelector('.accordion-body-content');
      const icon = h.querySelector('.accordion-icon');

      const isHidden = body.classList.contains('hidden');
      document.querySelectorAll('.accordion-body-content').forEach(b => b.classList.add('hidden'));
      document.querySelectorAll('.accordion-icon').forEach(i => i.style.transform = 'rotate(0deg)');

      if (isHidden) {
        body.classList.remove('hidden');
        if (icon) icon.style.transform = 'rotate(180deg)';
      }
    });
  });
}

/* ==========================================================================
   8. Mobile Navigation Drawer
   ========================================================================== */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobile-nav-toggle') || document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu-drawer') || document.getElementById('mobile-menu');

  if (!toggleBtn || !mobileMenu) return;

  function toggleMenu(e) {
    if (e) e.stopPropagation();
    mobileMenu.classList.toggle('hidden');
  }

  toggleBtn.addEventListener('click', toggleMenu);

  // Close drawer when clicking any link inside
  mobileMenu.querySelectorAll('a, button').forEach(item => {
    item.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });

  // Close drawer when clicking outside
  document.addEventListener('click', (e) => {
    if (!mobileMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
      mobileMenu.classList.add('hidden');
    }
  });
}

/* Toast Message Utility */
function showToast(message, type = 'success') {
  let toast = document.getElementById('hospital-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'hospital-toast';
    toast.className = 'hospital-toast-box';
    document.body.appendChild(toast);
  }

  const icon = type === 'success' ? 'fa-check-circle' : 'fa-info-circle';
  const color = type === 'success' ? '#10B981' : '#EA580C';

  toast.innerHTML = `
    <i class="fas ${icon}" style="color: ${color}; font-size: 1.25rem;"></i>
    <span>${message}</span>
  `;

  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}

window.showToast = showToast;

/* ==========================================================================
   9. Interactive 3D Timeline Tree Engine ("tree ko acha se kro edit niche aaye tho next option dikhe or uspr click kre tho float ho")
   ========================================================================== */
function initTimelineTree() {
  const treeContainer = document.querySelector('.timeline-tree-container');
  if (!treeContainer) return;

  const branchItems = treeContainer.querySelectorAll('.tree-branch-item');
  const yearPills = document.querySelectorAll('.tree-year-pill');
  const nextBtn = document.getElementById('tree-next-milestone-btn');
  let currentActiveIndex = -1;

  // 1. Scroll-triggered progressive reveal ("niche aaye tho next option dikhe")
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('tree-node-visible');
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    branchItems.forEach(item => observer.observe(item));
  } else {
    branchItems.forEach(item => item.classList.add('tree-node-visible'));
  }

  // 2. Click to Float effect ("uspr click kre tho float ho")
  branchItems.forEach((item, index) => {
    const card = item.querySelector('.tree-milestone-card');
    const marker = item.querySelector('.tree-node-marker');

    function toggleFloat(e) {
      if (e.target.closest('a') && !e.target.closest('.btn-trigger-tree-float')) return;
      e.stopPropagation();

      const isFloating = card.classList.contains('tree-card-floating');

      // Reset all floating cards first
      branchItems.forEach(b => {
        const c = b.querySelector('.tree-milestone-card');
        if (c) c.classList.remove('tree-card-floating');
        b.classList.remove('tree-active');
      });

      // Toggle current
      if (!isFloating) {
        card.classList.add('tree-card-floating');
        item.classList.add('tree-active');
        item.classList.add('tree-node-visible');
        currentActiveIndex = index;

        // Update corresponding year pill
        const year = item.getAttribute('data-year');
        if (year) {
          yearPills.forEach(p => {
            if (p.getAttribute('data-year') === year) {
              yearPills.forEach(yp => yp.classList.remove('active'));
              p.classList.add('active');
            }
          });
        }
      } else {
        currentActiveIndex = -1;
      }
    }

    if (card) {
      card.addEventListener('click', toggleFloat);
    }
    if (marker) {
      marker.addEventListener('click', toggleFloat);
    }
  });

  // 3. Year Pills Navigation ("Jump to Year & Float")
  yearPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const targetYear = pill.getAttribute('data-year');
      yearPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const targetItem = treeContainer.querySelector(`.tree-branch-item[data-year="${targetYear}"]`);
      if (targetItem) {
        // Reset others
        branchItems.forEach(b => {
          const c = b.querySelector('.tree-milestone-card');
          if (c) c.classList.remove('tree-card-floating');
          b.classList.remove('tree-active');
        });

        // Make visible and float
        targetItem.classList.add('tree-node-visible');
        targetItem.classList.add('tree-active');
        const c = targetItem.querySelector('.tree-milestone-card');
        if (c) c.classList.add('tree-card-floating');

        targetItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });

  // 4. "Next Milestone" Controller Button
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentActiveIndex = (currentActiveIndex + 1) % branchItems.length;
      const targetItem = branchItems[currentActiveIndex];
      if (targetItem) {
        branchItems.forEach(b => {
          const c = b.querySelector('.tree-milestone-card');
          if (c) c.classList.remove('tree-card-floating');
          b.classList.remove('tree-active');
        });

        targetItem.classList.add('tree-node-visible');
        targetItem.classList.add('tree-active');
        const c = targetItem.querySelector('.tree-milestone-card');
        if (c) c.classList.add('tree-card-floating');

        const year = targetItem.getAttribute('data-year');
        if (year) {
          yearPills.forEach(p => {
            if (p.getAttribute('data-year') === year) {
              yearPills.forEach(yp => yp.classList.remove('active'));
              p.classList.add('active');
            }
          });
        }

        targetItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }
}

/* ==========================================================================
   Hero Dynamic Typewriter Effect (Specialties & Heritage Showcase)
   ========================================================================== */
function initHeroTypewriter() {
  const el = document.getElementById('hero-typewriter');
  if (!el) return;

  const phrases = [
    'Medicine in Bihar',
    'Clinical Pathology',
    'Diagnostic Accuracy',
    'Healthcare Since 1965',
    'Automated Blood Testing',
    'EQAP Quality Standards'
  ];

  let phraseIndex = 0;
  let charIndex = phrases[0].length;
  let isDeleting = false;

  // Let initial text remain visible for 2.5 seconds
  setTimeout(tick, 2500);

  function tick() {
    const current = phrases[phraseIndex];

    if (isDeleting) {
      charIndex--;
      el.textContent = current.substring(0, charIndex);

      if (charIndex <= 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(tick, 450); // Pause before starting next phrase
        return;
      }
      setTimeout(tick, 40); // Fast, snappy backspacing
    } else {
      charIndex++;
      el.textContent = current.substring(0, charIndex);

      if (charIndex >= current.length) {
        isDeleting = true;
        setTimeout(tick, 2200); // Read time before deleting
        return;
      }
      setTimeout(tick, 85); // Natural typing speed
    }
  }
}

/* ==========================================================================
   10. Dr. Sen AI Diagnostic Assistant Bot (Doctor Avatar + Full Knowledge Base)
   ========================================================================== */
const packageDatabase = [
  {
    name: 'Sen 360 Health Profile (with Urine)',
    price: 4800,
    category: 'Wellness',
    params: '80+ Parameters',
    diet: '10-12h Fasting',
    time: 'Same Day',
    keywords: ['sen 360', '360', 'full body', 'complete body', 'poora body', 'whole body', 'executive', 'master'],
    summary: 'Complete Hemogram (CBC 25 params + Peripheral Smear), Diabetes (FBG, HbA1c, eAG), LFT (11 tests), KFT (7 tests + Electrolytes), Lipid Profile (8 tests), TSH 3rd Gen, 25-OH Vitamin D, Vitamin B12, hs-CRP, and Comprehensive Urine Analysis + ACR (20+ tests).'
  },
  {
    name: 'Complete Health Checkup',
    price: 4500,
    category: 'Wellness',
    params: '55+ Parameters',
    diet: '10-12h Fasting',
    time: 'Same Day',
    keywords: ['complete health', 'health checkup', 'full checkup', 'preventive'],
    summary: 'CBC (25 params + Smear), Glycemic Health (FBS, HbA1c, eAG), Liver Function (11 tests), Kidney Function (7 tests), Lipid Profile (8 tests), CRP Quantitative, TSH 3rd Gen, Vitamin D Total, and Vitamin B12.'
  },
  {
    name: 'Advanced Cardiac Panel',
    price: 5500,
    category: 'Cardiac Health',
    params: 'NT-proBNP + Plaque Markers',
    diet: '12h Fasting',
    time: 'Same Day',
    keywords: ['advanced cardiac', 'cardiac', 'heart', 'dil', 'nt-probnp', 'homocysteine', 'heart failure', 'chest'],
    summary: 'NT-proBNP Quantitative, Apolipoprotein A1, Apolipoprotein B, Apo B/A1 Ratio, Lipoprotein (a), Cardiac hs-CRP, Serum Homocysteine, and Comprehensive Lipid Panel (8 tests).'
  },
  {
    name: 'Basic Cardiac Screen',
    price: 2500,
    category: 'Cardiac Health',
    params: 'Apo + hs-CRP + Lipid',
    diet: '12h Fasting',
    time: 'Same Day',
    keywords: ['basic cardiac', 'heart check', 'cardiac screen'],
    summary: 'Apolipoprotein A1, Apolipoprotein B, Apo B/A1 Ratio, Lipoprotein (a), High-Sensitivity hs-CRP, and Standard Lipid Profile (8 tests).'
  },
  {
    name: 'Extended Lipid Profile',
    price: 2000,
    category: 'Cardiac Health',
    params: 'Lipid Subfractions',
    diet: '12h Fasting',
    time: 'Same Day',
    keywords: ['extended lipid', 'cholesterol', 'triglyceride', 'apo', 'lpa'],
    summary: 'Complete Lipid Fractions (Total Cholesterol, Triglycerides, Direct HDL, Direct LDL, VLDL, Non-HDL, Ratios) plus Lipoprotein (a), Apo A1, Apo B, and Apo B:A1 Ratio.'
  },
  {
    name: 'Pre Anesthetic Check Up (PAC)',
    price: 4200,
    category: 'Pre-Surgical',
    params: '11 Key Panels',
    diet: 'Fasting/Random',
    time: 'Same Day',
    keywords: ['pac', 'pre anesthetic', 'surgery', 'operation', 'pre-op', 'anesthesia'],
    summary: 'HIV 1 & 2 (4th Gen), HBsAg, Anti-HCV, PT & INR, Bleeding/Clotting Time, ABO & Rh Blood Grouping, LFT & KFT (18 tests), CBC (25 params), Blood Glucose & HbA1c, TSH, and Urine Routine.'
  },
  {
    name: 'Annual Diabetes Check',
    price: 2500,
    category: 'Diabetes Care',
    params: '50+ Parameters',
    diet: '10-12h Fasting',
    time: 'Same Day',
    keywords: ['annual diabetes', 'diabetes package', 'sugar package', 'diabetic'],
    summary: 'FBG, HbA1c (HPLC), eAG, Diabetic Nephropathy Screen (Urine Microalbumin, Spot Creatinine, Urine ACR), KFT + Liver Enzymes (14 tests), Lipid Profile (8 tests), and CBC (25 params).'
  },
  {
    name: 'Quarterly Diabetes Check',
    price: 1200,
    category: 'Diabetes Care',
    params: 'Every 3 Months',
    diet: 'Random',
    time: 'Same Day',
    keywords: ['quarterly diabetes', '3 month diabetes', 'sugar checkup'],
    summary: 'Hemoglobin (Hb), Random Blood Sugar, HbA1c, eAG, Serum Creatinine, Urine Microalbumin Quantitative, and Urine ACR.'
  },
  {
    name: 'PCOD / PCOS Panel',
    price: 3500,
    category: "Women's Health",
    params: '8 Key Hormones',
    diet: 'Fasting',
    time: 'Same Day',
    keywords: ['pcod', 'pcos', 'hormone', 'women', 'period', 'ovarian', 'female', 'fsh', 'lh', 'prolactin', 'testosterone', 'dhea'],
    summary: 'FSH, LH, LH:FSH Ratio, Serum Prolactin, Total Testosterone, DHEA-S, Fasting Blood Glucose, Fasting Serum Insulin (HOMA-IR), and TSH 3rd Gen Ultrasensitive.'
  },
  {
    name: 'Complete Anemia Profile',
    price: 3200,
    category: 'Hematology',
    params: 'HPLC + Microscopy',
    diet: 'Random',
    time: 'Same Day / 48h',
    keywords: ['anemia', 'kamzori', 'iron', 'tibc', 'ferritin', 'folate', 'hb low', 'khoon ki kami'],
    summary: 'CBC (25 params), Peripheral Blood Smear, Reticulocyte Count & RPI, Automated ESR, Complete Iron Kinetics (Total Iron, UIBC, TIBC, Transferrin Saturation %, Ferritin), Vitamin B12, Serum Folate, and Beta Thalassemia HPLC.'
  },
  {
    name: 'Comprehensive Nutrition Profile',
    price: 3200,
    category: 'Wellness',
    params: 'Vitamins & Minerals',
    diet: 'Random',
    time: 'Same Day',
    keywords: ['nutrition', 'vitamin', 'calcium', 'zinc', 'deficiency', 'weakness', 'hair fall', 'thakan', 'fatigue'],
    summary: '25-OH Vitamin D Total, Vitamin B12, Serum Folate, Serum Calcium, Serum Zinc, Iron Kinetics (Iron, TIBC, Ferritin, Transferrin Saturation %), Total Protein/Albumin/Globulin/A:G Ratio, and CBC (25 params).'
  },
  {
    name: 'Thalassemia Profile',
    price: 1500,
    category: 'Hematology',
    params: 'Bio-Rad D-10 HPLC',
    diet: 'Random',
    time: '48 Hours',
    keywords: ['thalassemia', 'hba2', 'hbf', 'sickle', 'hplc'],
    summary: 'Beta Thalassemia HPLC Analysis (HbA2, HbF, HbA0, HbS/HbD/HbE variants), CBC with Mentzer Index & RDW, Peripheral Blood Smear, Serum Total Iron, TIBC & Transferrin Saturation %.'
  }
];

const senLabKnowledge = {
  phone: '+91 74819 53528',
  landline: '0612 222 5152 / 6868',
  whatsapp: '+91 74819 55502',
  email: 'ask@senlabs.in',
  address: 'Budh Marg, Patna, Bihar – 800 001 (Opposite ISKCON Temple / Ashok Cinema)',
  timings: 'Mon–Sat: 7:00 AM – 9:00 PM (last sample 8:00 PM) | Sunday: 7:00 AM – 6:00 PM (last sample 5:00 PM)',
  homePhlebotomy: 'Daily 7:00 AM – 3:00 PM across Patna (BD Vacutainer closed system, bedside barcoding, 2°C–8°C cold chain)',
  accreditations: 'NABL Accredited (MC-6584, ISO 15189), ISO 9001:2015 Certified, ISHTM-AIIMS EQAP Registered (New Delhi), ICMR Approved Molecular Lab, MCA CIN: U00092BR1990PTC004168',
  disciplines: [
    '01. Biochemistry (Auto-analyzers, LFT/KFT, ISE electrolytes — Same Day)',
    '02. Hematology (5-part differential, Peripheral Smear, HPLC, PT/INR — AIIMS EQAP — Same Day)',
    '03. Immunology & Serology (CLIA & ELISA: Thyroid, Vit D3/B12, Fertility, Troponin, HIV/HBV/HCV — Same Day)',
    '04. Microbiology (Automated blood culture, MIC antibiotic sensitivity, Fungal, AFB TB — 48-72 Hours)',
    '05. Clinical Pathology (Urine sediment, ACR, WHO Semen analysis, Stool, Body fluids — Same Day)',
    '06. Histopathology (Biopsy grossing, vacuum processor, H&E, Oncopathology — 3-5 Days)',
    '07. Cytopathology (FNAC, Liquid-based Pap smear, Fluid cytology — 24-48 Hours)',
    '08. Molecular Diagnostics (ICMR Certified RT-PCR clean rooms, DNA/RNA extraction, Viral load — Same Day / 24h)'
  ],
  holidays2026: [
    '1 Jan 2026 (Thu) — New Year',
    '23 Jan 2026 (Fri) — Basant Panchami',
    '26 Jan 2026 (Mon) — Republic Day',
    '3–5 Mar 2026 (Tue–Thu) — Holi & Analyzer Maintenance',
    '21 Mar 2026 (Sat) — Eid-ul-Fitr',
    '27 Mar 2026 (Fri) — Ram Navami',
    '15 Aug 2026 (Sat) — Independence Day',
    '2 Oct 2026 (Fri) — Gandhi Jayanti',
    '17–21 Oct 2026 (Sat–Wed) — Durga Puja / Dussehra',
    '8 Nov 2026 (Sun) — Diwali',
    '15–16 Nov 2026 (Sun–Mon) — Chhath Puja Mahaparv'
  ]
};

function initSenAIDoctorBot() {
  if (document.getElementById('sen-ai-launcher')) return;

  const botAvatar = 'images/doc-bot.jpg';
  const fallbackAvatar = 'images/dr-dilip-sen.jpg';

  const launcher = document.createElement('div');
  launcher.id = 'sen-ai-launcher';
  launcher.className = 'sen-ai-launcher';
  launcher.innerHTML = `
    <div class="sen-ai-tooltip" id="sen-ai-tooltip">
      <i class="fas fa-stethoscope ai-sparkle"></i>
      <span>Ask Dr. Sen AI (Tests &amp; Packages)</span>
    </div>
    <button type="button" class="sen-ai-avatar-btn" id="sen-ai-toggle-btn" aria-label="Open Dr. Sen AI Diagnostic Assistant" title="Dr. Sen AI Assistant">
      <img src="${botAvatar}" alt="Dr. Sen AI Assistant" onerror="this.onerror=null;this.src='${fallbackAvatar}';">
      <span class="sen-ai-online-dot"></span>
    </button>
  `;

  const chatWin = document.createElement('section');
  chatWin.id = 'sen-ai-window';
  chatWin.className = 'sen-ai-window';
  chatWin.setAttribute('aria-label', 'Dr. Sen AI Diagnostic Assistant');
  chatWin.innerHTML = `
    <div class="sen-ai-header">
      <div class="sen-ai-header-left">
        <img src="${botAvatar}" alt="Dr. Sen AI" class="sen-ai-header-avatar" onerror="this.onerror=null;this.src='${fallbackAvatar}';">
        <div class="min-w-0">
          <div class="sen-ai-header-title">
            <span>Dr. Sen AI</span>
            <span class="sen-ai-badge">24x7 Lab Guide</span>
          </div>
          <div class="sen-ai-header-sub">Tests, Packages, Timings, Prep &amp; Booking</div>
        </div>
      </div>
      <div class="sen-ai-header-actions">
        <button type="button" class="sen-ai-icon-btn" id="sen-ai-reset-btn" title="New Chat"><i class="fas fa-rotate-right"></i></button>
        <button type="button" class="sen-ai-icon-btn" id="sen-ai-close-btn" title="Close Chat"><i class="fas fa-times"></i></button>
      </div>
    </div>
    <div class="sen-ai-messages" id="sen-ai-messages"></div>
    <div class="sen-ai-chips-bar" id="sen-ai-chips-bar">
      <button type="button" class="sen-ai-quick-chip" data-q="All Tests &amp; Prices">🧪 30+ Tests &amp; Rates</button>
      <button type="button" class="sen-ai-quick-chip" data-q="All Health Packages">📦 12 Health Packages</button>
      <button type="button" class="sen-ai-quick-chip" data-q="Home Collection">🏠 Home Collection</button>
      <button type="button" class="sen-ai-quick-chip" data-q="Timings &amp; Address">📍 Timings &amp; Address</button>
      <button type="button" class="sen-ai-quick-chip" data-q="Contact Numbers">📞 Contact Numbers</button>
      <button type="button" class="sen-ai-quick-chip" data-q="Fasting &amp; Preparation">🍽️ Fasting Guide</button>
      <button type="button" class="sen-ai-quick-chip" data-q="2026 Holidays">📅 2026 Holidays</button>
      <button type="button" class="sen-ai-quick-chip" data-q="Lab Facilities &amp; Departments">🔬 8 Lab Departments</button>
      <button type="button" class="sen-ai-quick-chip" data-q="Legacy &amp; Dr. Dilip Sen">🏛️ Legacy (1965)</button>
    </div>
    <form class="sen-ai-input-form" id="sen-ai-form">
      <input type="text" id="sen-ai-input" class="sen-ai-input" placeholder="Ask about CBC, Sen 360, price, fasting, timings..." autocomplete="off">
      <button type="submit" class="sen-ai-send-btn" aria-label="Send message"><i class="fas fa-paper-plane"></i></button>
    </form>
  `;

  document.body.appendChild(launcher);
  document.body.appendChild(chatWin);

  const toggleBtn = document.getElementById('sen-ai-toggle-btn');
  const tooltip = document.getElementById('sen-ai-tooltip');
  const closeBtn = document.getElementById('sen-ai-close-btn');
  const resetBtn = document.getElementById('sen-ai-reset-btn');
  const messagesBox = document.getElementById('sen-ai-messages');
  const form = document.getElementById('sen-ai-form');
  const input = document.getElementById('sen-ai-input');
  const chipsBar = document.getElementById('sen-ai-chips-bar');

  function escHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function appendBotMessage(htmlContent) {
    const row = document.createElement('div');
    row.className = 'sen-ai-msg-row bot';
    row.innerHTML = `
      <img src="${botAvatar}" alt="Dr. Sen AI" class="sen-ai-msg-mini-avatar" onerror="this.onerror=null;this.src='${fallbackAvatar}';">
      <div class="sen-ai-bubble">${htmlContent}</div>
    `;
    messagesBox.appendChild(row);
    messagesBox.scrollTop = messagesBox.scrollHeight;
  }

  function appendUserMessage(text) {
    const row = document.createElement('div');
    row.className = 'sen-ai-msg-row user';
    row.innerHTML = `<div class="sen-ai-bubble">${escHtml(text)}</div>`;
    messagesBox.appendChild(row);
    messagesBox.scrollTop = messagesBox.scrollHeight;
  }

  function showWelcome() {
    messagesBox.innerHTML = '';
    appendBotMessage(`
      <div><strong>Namaste! Main Dr. Sen AI hoon</strong> 🩺<br>
      Sen Diagnostics (NABL Accredited MC-6584, Patna • Since 1965) ka smart assistant.</div>
      <div style="margin-top:6px;">Aap mujhse kisi bhi <strong>Blood/Urine Test ka rate</strong>, <strong>12 Health Packages</strong>, <strong>Fasting rules</strong>, <strong>Home Collection</strong>, <strong>Lab Timings</strong>, ya <strong>2026 Holidays</strong> ke baare me pooch sakte hain — aur yahin se directly book bhi kar sakte hain!</div>
      <div class="sen-ai-item-actions" style="margin-top:8px;">
        <button type="button" class="sen-ai-action-chip primary" onclick="openBookingModal('Sen 360 Health Profile (with Urine)', 4800)"><i class="fas fa-calendar-check"></i> Book Sen 360 (₹4,800)</button>
        <a href="tel:+917481953528" class="sen-ai-action-chip"><i class="fas fa-phone-alt"></i> Call Lab</a>
      </div>
    `);
  }

  function buildTestCards(tests, limit = 8) {
    const shown = tests.slice(0, limit);
    let html = '<div class="sen-ai-card-list">';
    shown.forEach(t => {
      const safeName = t.name.replace(/'/g, "\\'");
      html += `
        <div class="sen-ai-item-card">
          <div class="sen-ai-item-top">
            <span>${escHtml(t.name)}</span>
            <span class="sen-ai-item-price">₹${t.price.toLocaleString('en-IN')}</span>
          </div>
          <div class="sen-ai-item-meta">
            <i class="fas fa-vial"></i> ${escHtml(t.sample)} &bull; <i class="far fa-clock"></i> ${escHtml(t.time)}
          </div>
          <div class="sen-ai-item-actions">
            <button type="button" class="sen-ai-action-chip primary" onclick="openBookingModal('${safeName}', ${t.price})"><i class="fas fa-calendar-plus"></i> Book ₹${t.price.toLocaleString('en-IN')}</button>
          </div>
        </div>
      `;
    });
    html += '</div>';
    if (tests.length > limit) {
      html += `<div style="margin-top:6px;font-size:0.72rem;color:#475569;">Aur ${tests.length - limit} tests bhi hain — <a href="test-list.html" style="color:#0284C7;font-weight:700;text-decoration:underline;">Full Test Directory kholen</a>.</div>`;
    }
    return html;
  }

  function buildPackageCards(pkgs) {
    let html = '<div class="sen-ai-card-list">';
    pkgs.forEach(p => {
      const safeName = p.name.replace(/'/g, "\\'");
      html += `
        <div class="sen-ai-item-card">
          <div class="sen-ai-item-top">
            <span>${escHtml(p.name)}</span>
            <span class="sen-ai-item-price">₹${p.price.toLocaleString('en-IN')}</span>
          </div>
          <div class="sen-ai-item-meta">
            <strong>${escHtml(p.params)}</strong> &bull; ${escHtml(p.diet)} &bull; ${escHtml(p.time)}<br>
            ${escHtml(p.summary)}
          </div>
          <div class="sen-ai-item-actions">
            <button type="button" class="sen-ai-action-chip primary" onclick="openBookingModal('${safeName}', ${p.price})"><i class="fas fa-calendar-check"></i> Book Package</button>
          </div>
        </div>
      `;
    });
    html += '</div>';
    return html;
  }

  function getBotReply(rawQuery) {
    const q = rawQuery.toLowerCase().trim();

    // 1. Greetings
    if (/^(hi|hello|hey|namaste|hlo|hlw|good morning|good evening|good afternoon)\b/.test(q) && q.split(/\s+/).length <= 3) {
      return `<strong>Namaste!</strong> Main Dr. Sen AI hoon.<br>Bataiye aaj main aapki kya madad karun? Aap test ka naam (jaise <em>CBC, LFT, KFT, Thyroid, Vitamin D, HbA1c, Sen 360</em>), rate, home collection, ya lab timing pooch sakte hain.`;
    }

    // 2. All Tests Request
    if (/(all test|sabhi test|test list|test directory|tests & rates|30\+ test|rate list|price list|tariff)/.test(q)) {
      return `<strong>Sen Diagnostics — 30+ Individual Tests (${testDatabase.length} Catalog Tests):</strong>` +
        buildTestCards(testDatabase, 12) +
        `<div class="sen-ai-item-actions" style="margin-top:6px;"><a href="test-list.html" class="sen-ai-action-chip"><i class="fas fa-search"></i> View &amp; Search All 30 Tests</a></div>`;
    }

    // 3. All Packages Request
    if (/(all package|all health package|sabhi package|12 package|12 health|packages list)/.test(q)) {
      return `<strong>Sen Diagnostics — All 12 Health Packages:</strong>` +
        buildPackageCards(packageDatabase) +
        `<div class="sen-ai-item-actions" style="margin-top:6px;"><a href="packages.html" class="sen-ai-action-chip"><i class="fas fa-sync-alt"></i> Open 3D Flip Packages</a></div>`;
    }

    // 4. Contact Numbers
    if (/(contact|phone|number|call|whatsapp|email|helpline|landline|mobile)/.test(q)) {
      return `
        <strong>📞 Sen Diagnostics Official Contact Numbers:</strong>
        <div class="sen-ai-card-list">
          <div class="sen-ai-item-card">
            <div class="sen-ai-item-meta" style="color:#0F172A;">
              <strong>Direct Mobile Desk:</strong> <a href="tel:+917481953528" style="color:#0284C7;font-weight:700;">${senLabKnowledge.phone}</a><br>
              <strong>Landline:</strong> <a href="tel:06122225152" style="color:#EA580C;font-weight:700;">0612 222 5152</a> / <a href="tel:06122226868" style="color:#EA580C;font-weight:700;">6868</a><br>
              <strong>WhatsApp Support:</strong> <a href="https://wa.me/917481955502" target="_blank" style="color:#059669;font-weight:700;">${senLabKnowledge.whatsapp}</a><br>
              <strong>Email:</strong> ${senLabKnowledge.email}
            </div>
            <div class="sen-ai-item-actions">
              <a href="tel:+917481953528" class="sen-ai-action-chip primary"><i class="fas fa-phone-alt"></i> Call Mobile</a>
              <a href="https://wa.me/917481955502" target="_blank" class="sen-ai-action-chip whatsapp"><i class="fab fa-whatsapp"></i> WhatsApp</a>
              <a href="contact-us.html" class="sen-ai-action-chip"><i class="fas fa-map-marker-alt"></i> Contact Page</a>
            </div>
          </div>
        </div>
      `;
    }

    // 5. Timings & Address / Location
    if (/(timing|time|open|close|kab khul|address|location|kaha|kahan|budh marg|patna|map)/.test(q)) {
      return `
        <strong>📍 Address &amp; Operating Hours:</strong>
        <div class="sen-ai-card-list">
          <div class="sen-ai-item-card">
            <div class="sen-ai-item-meta" style="color:#0F172A;">
              <strong>Central Lab:</strong> ${senLabKnowledge.address}<br>
              <strong>Lab Timings:</strong> ${senLabKnowledge.timings}<br>
              <strong>Home Collection:</strong> ${senLabKnowledge.homePhlebotomy}
            </div>
            <div class="sen-ai-item-actions">
              <a href="https://maps.google.com/?q=Sen+Diagnostics+Budh+Marg+Patna" target="_blank" class="sen-ai-action-chip primary"><i class="fas fa-map-marked-alt"></i> Google Maps</a>
              <button type="button" class="sen-ai-action-chip" onclick="openBookingModal('Budh Marg Lab Visit', 0)"><i class="fas fa-calendar-check"></i> Book Lab Visit</button>
            </div>
          </div>
        </div>
      `;
    }

    // 6. Home Collection / Booking
    if (/(home collection|ghar|doorstep|phlebotomy|book|appointment|slot)/.test(q) && !/(sen 360|cbc|kft|lft|lipid|hba1c|thyroid|vitamin|pcod|anemia|thalassemia)/.test(q)) {
      return `
        <strong>🏠 Patna Home Sample Collection Service:</strong><br>
        ${senLabKnowledge.homePhlebotomy}.<br>
        <div style="margin-top:4px;font-size:0.75rem;color:#475569;">Available Slots: 07:00–09:00 AM (Fasting), 09:00–11:30 AM, 12:00–03:00 PM, 04:00–07:00 PM.</div>
        <div class="sen-ai-item-actions" style="margin-top:6px;">
          <button type="button" class="sen-ai-action-chip primary" onclick="openBookingModal('Home Sample Collection', 0)"><i class="fas fa-home"></i> Book Home Visit Now</button>
          <a href="https://wa.me/917481955502?text=Hello%20Sen%20Diagnostics%2C%20I%20want%20to%20book%20home%20sample%20collection." target="_blank" class="sen-ai-action-chip whatsapp"><i class="fab fa-whatsapp"></i> Send Prescription</a>
        </div>
      `;
    }

    // 7. Fasting, Preparation & Reports
    if (/(fasting|khali pet|prep|preparation|report|pdf|kaise milega|medicine|tablet|urine sample)/.test(q)) {
      return `
        <strong>🍽️ Pre-Test Preparation &amp; Digital Reports:</strong>
        <ul style="margin:6px 0 0 14px;padding:0;font-size:0.75rem;line-height:1.45;">
          <li><strong>Fasting Tests (FBS, Lipid, HOMA-IR, Sen 360):</strong> 10–12 ghante ka overnight fast rakhein (sirf saaf paani pi sakte hain; tea/coffee/milk avoid karein; max 14 hrs).</li>
          <li><strong>Medication Timing:</strong> Thyroid ki goli subah blood sample dene ke <em>baad</em> lein.</li>
          <li><strong>Urine/Culture:</strong> Subah ka pehla midstream urine sterile container me (antibiotics shuru karne se pehle).</li>
          <li><strong>Reports:</strong> QR-coded digitally verified PDF directly <strong>WhatsApp</strong> &amp; SMS par milti hai (Same Day for most tests).</li>
        </ul>
      `;
    }

    // 8. 2026 Holidays
    if (/(holiday|chutti|calendar|2026|band)/.test(q)) {
      return `<strong>📅 Official 2026 Holiday Schedule (Budh Marg Central Lab):</strong><br><div style="margin-top:5px;font-size:0.74rem;line-height:1.45;">${senLabKnowledge.holidays2026.map(h => '&bull; ' + escHtml(h)).join('<br>')}</div>`;
    }

    // 9. Lab Facilities & 8 Clinical Disciplines
    if (/(facility|facilities|department|discipline|machine|analyzer|nabl|eqap|aiims|barcoding|cold chain|biochemistry|hematology|microbiology|histopathology|cytopathology|molecular|rt-pcr|rtpcr)/.test(q)) {
      return `
        <strong>🔬 Central Facility (10,000+ sq ft) &amp; 8 Clinical Disciplines:</strong>
        <div style="margin-top:5px;font-size:0.73rem;line-height:1.45;">${senLabKnowledge.disciplines.map(d => escHtml(d)).join('<br>')}</div>
        <div style="margin-top:6px;font-size:0.72rem;color:#0C2340;"><strong>Safety &amp; Quality:</strong> 100% Bedside Barcoding (2001), 2°C–8°C Cold Chain, Westgard QC + AIIMS New Delhi &amp; CMC Vellore EQAP, ${senLabKnowledge.accreditations}.</div>
        <div class="sen-ai-item-actions" style="margin-top:6px;"><a href="center-facility.html" class="sen-ai-action-chip"><i class="fas fa-hospital"></i> Explore Center Facility</a></div>
      `;
    }

    // 10. Legacy, Founder, Team, History
    if (/(legacy|history|founder|dilip|sandeep|team|1965|1969|blood bank|about|journey)/.test(q)) {
      return `
        <strong>🏛️ 60+ Years Legacy (Since 1965):</strong><br>
        <div style="font-size:0.75rem;margin-top:4px;line-height:1.45;">
          &bull; <strong>1965:</strong> Dr. Dilip Sen (MBBS 1952, Prince of Wales Medical College) ne Patna me 8x8 room se <em>Senslab</em> shuru kiya.<br>
          &bull; <strong>1969:</strong> Bihar ka pehla privately licensed Blood Bank.<br>
          &bull; <strong>1974 / 1980 / 1984:</strong> Eastern India ka pehla Coulter Counter, BARC Radioisotope Lab, aur Dr. Sandeep Sen ka IBM PC LIMS.<br>
          &bull; <strong>1994 / 2001 / 2020:</strong> Eastern India ki pehli non-govt PCR lab, India me pehli tube barcoding, aur Bihar ki pehli private ICMR COVID-19 RT-PCR lab.<br>
          &bull; <strong>Today:</strong> 3 generations, 15+ Patna centers, NABL MC-6584 &amp; AIIMS EQAP certified.
        </div>
        <div class="sen-ai-item-actions" style="margin-top:6px;">
          <a href="our-team.html" class="sen-ai-action-chip"><i class="fas fa-users"></i> Our Team &amp; Journey</a>
          <a href="about.html" class="sen-ai-action-chip"><i class="fas fa-book-open"></i> 60-Year Timeline</a>
        </div>
      `;
    }

    // 11. Smart Keyword & Fuzzy Search across Packages + Tests + Symptom Mapping
    const synonyms = {
      sugar: ['glucose', 'hba1c', 'diabetes', 'homa'],
      diabetes: ['hba1c', 'glucose', 'diabetes', 'homa'],
      madhumeh: ['hba1c', 'glucose', 'diabetes'],
      heart: ['cardiac', 'lipid', 'troponin', 'nt-probnp', 'hs-crp', 'homocysteine'],
      dil: ['cardiac', 'lipid', 'troponin', 'nt-probnp'],
      cholesterol: ['lipid', 'cholesterol'],
      liver: ['lft', 'liver', 'bilirubin', 'sgpt', 'sgot'],
      jaundice: ['lft', 'liver'],
      piliya: ['lft', 'liver'],
      kidney: ['kft', 'creatinine', 'bun', 'uric', 'electrolytes', 'acr', 'urine'],
      gurda: ['kft', 'creatinine', 'urine'],
      blood: ['cbc', 'hemoglobin', 'anemia', 'thalassemia', 'd-dimer', 'ferritin'],
      khoon: ['cbc', 'anemia', 'ferritin', 'thalassemia'],
      fever: ['cbc', 'culture', 'crp', 'urine'],
      bukhar: ['cbc', 'culture', 'crp', 'urine'],
      joint: ['uric', 'rheumatoid', 'aso', 'vitamin d'],
      ghutna: ['uric', 'rheumatoid', 'vitamin d'],
      allergy: ['ige', 'cbc'],
      infection: ['cbc', 'culture', 'viral', 'urine', 'crp'],
      fatigue: ['cbc', 'thyroid', 'vitamin d', 'vitamin b12', 'ferritin', 'nutrition', 'anemia'],
      weakness: ['cbc', 'thyroid', 'vitamin d', 'vitamin b12', 'ferritin', 'nutrition', 'anemia'],
      kamzori: ['cbc', 'thyroid', 'vitamin d', 'vitamin b12', 'ferritin', 'nutrition', 'anemia'],
      'hair fall': ['thyroid', 'vitamin d', 'vitamin b12', 'ferritin', 'nutrition', 'pcod'],
      thyroid: ['thyroid', 'tsh'],
      women: ['pcod', 'pcos', 'anemia', 'thyroid'],
      period: ['pcod', 'pcos', 'thyroid'],
      hiv: ['viral', 'pac'],
      hepatitis: ['viral', 'lft', 'pac'],
      hcv: ['viral', 'pac'],
      hbsag: ['viral', 'pac'],
      urine: ['urine', 'acr', 'culture'],
      peshab: ['urine', 'acr', 'culture'],
      pancreas: ['lipase', 'amylase'],
      pet: ['lft', 'lipase', 'amylase', 'urine']
    };

    const stopWords = new Set(['ka', 'ki', 'ke', 'kya', 'hai', 'hain', 'ho', 'me', 'mein', 'se', 'ko', 'price', 'rate', 'cost', 'kitna', 'kitne', 'batao', 'bataiye', 'test', 'tests', 'check', 'checkup', 'package', 'chahiye', 'karna', 'karwana', 'krwana', 'about', 'for', 'the', 'is', 'in', 'of', 'and', 'please', 'pls', 'give', 'show']);
    const tokens = q.replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/).filter(w => w.length >= 2 && !stopWords.has(w));
    const expanded = new Set(tokens);
    tokens.forEach(tok => {
      if (synonyms[tok]) synonyms[tok].forEach(s => expanded.add(s));
    });
    Object.keys(synonyms).forEach(k => {
      if (q.includes(k)) synonyms[k].forEach(s => expanded.add(s));
    });

    const searchTerms = Array.from(expanded);

    const matchedPackages = packageDatabase.filter(p => {
      const hay = `${p.name} ${p.category} ${p.summary} ${p.keywords.join(' ')}`.toLowerCase();
      return searchTerms.some(term => hay.includes(term));
    });

    const matchedTests = testDatabase.filter(t => {
      const hay = `${t.name} ${t.cat} ${t.sample}`.toLowerCase();
      return searchTerms.some(term => hay.includes(term));
    });

    if (matchedPackages.length > 0 || matchedTests.length > 0) {
      let reply = '';
      if (matchedPackages.length > 0) {
        reply += `<strong>📦 Matching Health Packages (${matchedPackages.length}):</strong>` + buildPackageCards(matchedPackages.slice(0, 4));
      }
      if (matchedTests.length > 0) {
        reply += `<div style="margin-top:${matchedPackages.length ? '8px' : '0'};"><strong>🧪 Matching Individual Tests (${matchedTests.length}):</strong></div>` + buildTestCards(matchedTests, 6);
      }
      reply += `<div style="margin-top:6px;font-size:0.68rem;color:#64748B;">*Note: Clinical guidance ke liye apne physician se zaroor consult karein.</div>`;
      return reply;
    }

    // Fallback reply
    return `
      Mujhe "${escHtml(rawQuery)}" ke liye exact match nahi mila, par main aapki in cheezon me madad kar sakta hoon:<br>
      <div style="margin-top:5px;font-size:0.75rem;">
        &bull; Kisi bhi test ka naam likhein (jaise <em>CBC, KFT, LFT, Lipid, HbA1c, Thyroid, Vitamin D, Ferritin, Urine</em>)<br>
        &bull; Packages poochein (<em>Sen 360, Cardiac, Diabetes, PCOD, Anemia, PAC, Thalassemia</em>)<br>
        &bull; Ya hamare Budh Marg desk par call/WhatsApp karein: <strong>${senLabKnowledge.phone}</strong> / <strong>${senLabKnowledge.whatsapp}</strong>.
      </div>
      <div class="sen-ai-item-actions" style="margin-top:7px;">
        <button type="button" class="sen-ai-action-chip primary" onclick="openBookingModal('Custom Diagnostic Inquiry', 0)"><i class="fas fa-calendar-check"></i> Request Custom Quote</button>
        <a href="https://wa.me/917481955502" target="_blank" class="sen-ai-action-chip whatsapp"><i class="fab fa-whatsapp"></i> Ask on WhatsApp</a>
      </div>
    `;
  }

  function handleQuery(text) {
    const clean = text.trim();
    if (!clean) return;
    appendUserMessage(clean);
    setTimeout(() => {
      appendBotMessage(getBotReply(clean));
    }, 220);
  }

  function toggleChat(forceState) {
    const shouldOpen = typeof forceState === 'boolean' ? forceState : !chatWin.classList.contains('open');
    chatWin.classList.toggle('open', shouldOpen);
    launcher.classList.toggle('is-hidden', shouldOpen);
    if (tooltip) tooltip.style.display = shouldOpen ? 'none' : '';
    if (shouldOpen) {
      setTimeout(() => {
        messagesBox.scrollTop = messagesBox.scrollHeight;
        if (window.innerWidth >= 1024) input.focus();
      }, 180);
    }
  }

  input.addEventListener('focus', () => {
    setTimeout(() => {
      messagesBox.scrollTop = messagesBox.scrollHeight;
    }, 280);
  });

  // Resize chat cleanly above iPhone / Android virtual keyboard using visualViewport
  if (window.visualViewport) {
    const syncViewportHeight = () => {
      if (window.innerWidth >= 1024 || !chatWin.classList.contains('open')) return;
      const vh = window.visualViewport.height;
      chatWin.style.maxHeight = `${Math.max(260, vh - 24)}px`;
      messagesBox.scrollTop = messagesBox.scrollHeight;
    };
    window.visualViewport.addEventListener('resize', syncViewportHeight);
  }

  toggleBtn.addEventListener('click', () => toggleChat());
  if (tooltip) tooltip.addEventListener('click', () => toggleChat(true));
  closeBtn.addEventListener('click', () => toggleChat(false));
  resetBtn.addEventListener('click', showWelcome);

  chipsBar.querySelectorAll('.sen-ai-quick-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      handleQuery(chip.getAttribute('data-q') || chip.textContent);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = input.value;
    input.value = '';
    handleQuery(val);
  });

  showWelcome();
}

/* ==========================================================================
   11. iOS Safari & Android Hero Video Autoplay Helper
   ========================================================================== */
function initHeroVideo() {
  const video = document.getElementById('hero-doctor-video');
  if (!video) return;

  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.setAttribute('playsinline', '');
  video.setAttribute('webkit-playsinline', '');

  const tryPlay = () => {
    const p = video.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {});
    }
  };

  tryPlay();
  video.addEventListener('loadedmetadata', tryPlay, { once: true });
  document.addEventListener('touchstart', () => {
    if (video.paused) tryPlay();
  }, { once: true, passive: true });
}
