import { oferta } from './oferta.js';

function httpsUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

const contact = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(oferta.email) ? `mailto:${oferta.email}` : null;
const links = [
  ['contact', 'Kontakt', contact],
  ['terms', 'Regulamin sklepu', httpsUrl(oferta.regulamin)],
  ['privacy', 'Polityka prywatności', httpsUrl(oferta.prywatnosc)],
  ['rights', 'Prawa konsumenta', httpsUrl(oferta.prawaKonsumenta)],
];

for (const [field, label, href] of links) {
  if (!href) continue;
  const link = document.createElement('a');
  link.href = href;
  link.textContent = label;
  const info = document.querySelector(`[data-info="${field}"]`);
  info.replaceChildren(link);
  info.hidden = false;
}

if (oferta.sprzedawca.trim()) {
  const seller = document.querySelector('[data-info="seller"]');
  seller.textContent = oferta.sprzedawca;
  seller.hidden = false;
}

const preview = document.querySelector('#podglad-dialog');
const previewImage = preview.querySelector('img');
for (const sample of document.querySelectorAll('[data-preview]')) {
  sample.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !preview.showModal) return;
    event.preventDefault();
    previewImage.src = sample.href;
    previewImage.alt = sample.innerText.replace(/\s+/g, ' ').trim();
    preview.showModal();
    preview.scrollTop = 0;
  });
}

if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((section) => observer.observe(section));
}
