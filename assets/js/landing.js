// Navbar solid background on scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// Mobile nav toggle (basic show/hide, extend as needed)
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.navbar-links');
const navActions = document.querySelector('.navbar-actions');
navToggle?.addEventListener('click', () => {
  navLinks.classList.toggle('mobile-open');
  navActions.classList.toggle('mobile-open');
});

// Scroll-triggered fade-up animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// Animated number counters
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 60));
    const interval = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(interval);
      }
      el.textContent = current + suffix;
    }, 25);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(el => counterObserver.observe(el));

// Contact form (front-end only)
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();

  const formData = new FormData(contactForm);
  const nama = (formData.get('nama') || '').toString().trim();
  const peran = (formData.get('peran') || '').toString().trim();
  const email = (formData.get('email') || '').toString().trim();
  const whatsapp = (formData.get('whatsapp') || '').toString().trim();

  if (!nama || !peran || !email || !whatsapp) {
    if (formStatus) formStatus.textContent = 'Mohon lengkapi semua kolom wajib.';
    return;
  }

  // Basic email sanity check
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    if (formStatus) formStatus.textContent = 'Format email belum valid.';
    return;
  }

  if (formStatus) {
    formStatus.textContent = 'Terkirim! Tim kami akan menghubungi Anda (demo 15 menit).';
  }

  // Optional: disable submit button temporarily
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Mengirim...';
  }

  // No backend: keep UI responsive, reset after short delay
  setTimeout(() => {
    contactForm.reset();
    if (formStatus) formStatus.textContent = 'Terima kasih! Permintaan demo Anda sudah kami terima.';
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Kirim Permintaan Demo';
    }
  }, 1200);
});
