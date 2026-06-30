const billingToggle = document.getElementById('billingToggle');
const labelMonthly = document.getElementById('labelMonthly');
const labelAnnual = document.getElementById('labelAnnual');

let isAnnual = false;

billingToggle?.addEventListener('click', () => {
  isAnnual = !isAnnual;
  billingToggle.classList.toggle('is-annual', isAnnual);
  labelMonthly.classList.toggle('active', !isAnnual);
  labelAnnual.classList.toggle('active', isAnnual);
});

// Set default active state
labelMonthly?.classList.add('active');