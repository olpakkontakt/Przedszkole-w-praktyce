import { oferta } from './oferta.js';

function httpsUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

const price = document.querySelector('#price');
const buy = document.querySelector('#buy');
const checkout = httpsUrl(oferta.koszyk);
const hasPrice = Number.isFinite(oferta.cenaPLN) && oferta.cenaPLN > 0;
const contact = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(oferta.email) ? `mailto:${oferta.email}` : null;
const links = [
  ['contact', 'Kontakt', contact],
  ['terms', 'Regulamin sklepu', httpsUrl(oferta.regulamin)],
  ['privacy', 'Polityka prywatności', httpsUrl(oferta.prywatnosc)],
  ['rights', 'Prawa konsumenta', httpsUrl(oferta.prawaKonsumenta)],
];

if (hasPrice) {
  price.textContent = new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN' }).format(oferta.cenaPLN);
}

for (const [field, label, href] of links) {
  if (!href) continue;
  const link = document.createElement('a');
  link.href = href;
  link.textContent = label;
  document.querySelector(`[data-info="${field}"]`).replaceChildren(link);
}

if (oferta.sprzedawca.trim()) {
  document.querySelector('[data-info="seller"]').textContent = oferta.sprzedawca;
}

if (checkout && hasPrice && oferta.dostawa.trim() && oferta.sprzedawca.trim() && links.every(([, , href]) => href)) {
  const link = document.createElement('a');
  link.className = buy.className;
  link.href = checkout;
  link.append(...buy.childNodes);
  buy.replaceWith(link);
  for (const note of document.querySelectorAll('[data-delivery]')) {
    note.textContent = oferta.dostawa;
  }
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
