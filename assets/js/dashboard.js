// Scroll-spy: highlight sticky tab + sidebar link sesuai section yang aktif
const sections = document.querySelectorAll('.dash-section');
const tabLinks = document.querySelectorAll('.tab-link');
const sidebarLinks = document.querySelectorAll('.sidebar-nav .sidebar-link');

function setActive(id) {
  tabLinks.forEach(t => t.classList.toggle('active', t.getAttribute('href') === `#${id}`));
  sidebarLinks.forEach(s => s.classList.toggle('active', s.getAttribute('href') === `#${id}`));
}

const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) setActive(entry.target.id);
  });
}, { rootMargin: '-30% 0px -60% 0px' });

sections.forEach(sec => spyObserver.observe(sec));

// Smooth scroll for tab/sidebar anchor links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Shared Chart.js default styling
function dashboardChartOptions() {
  return {
    responsive: true,
    plugins: {
      legend: { labels: { color: '#a0aec0', font: { family: 'Inter' } } }
    },
    scales: {
      x: { ticks: { color: '#a0aec0' }, grid: { color: 'rgba(255,255,255,0.05)' } },
      y: { ticks: { color: '#a0aec0' }, grid: { color: 'rgba(255,255,255,0.05)' } }
    }
  };
}

function dashboardRadarOptions() {
  return {
    responsive: true,
    plugins: { legend: { labels: { color: '#a0aec0' } } },
    scales: {
      r: {
        angleLines: { color: 'rgba(255,255,255,0.08)' },
        grid: { color: 'rgba(255,255,255,0.08)' },
        pointLabels: { color: '#a0aec0', font: { size: 11 } },
        ticks: { display: false, backdropColor: 'transparent' }
      }
    }
  };
}

// Visual-only PDF download button (no real backend)
document.getElementById('downloadPdfBtn')?.addEventListener('click', () => {
  alert('Fitur unduh PDF ini visual-only untuk keperluan prototype/demo.');
});