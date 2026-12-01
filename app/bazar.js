import { t } from './jezyki.js';
import { photo } from './probki.js';

const lotGrid = document.getElementById('market-lots');
const template = document.getElementById('lot-template');
const filters = document.getElementById('market-filters');
let filter = 'all';
let catalog = [];

export function terms(sample) {
  const { price, wants } = sample.offer;
  if (!wants) return price + ' ' + t('tokens');
  return t('oneForOne') + ' · ' + catalog.find((item) => item.slug === wants).name;
}

function render() {
  const lots = catalog.filter((sample) => filter === 'all' || sample.offer.type === filter);
  const cards = lots.map((sample) => {
    const card = template.content.firstElementChild.cloneNode(true);
    card.href = '#oferta/' + sample.slug;
    card.dataset.type = sample.offer.type;
    card.setAttribute('aria-label', t('viewOffer') + ' · ' + sample.name + ' · ' + terms(sample));
    const picture = card.querySelector('img');
    picture.src = photo(sample, 'komora');
    picture.alt = sample.alt;
    card.querySelector('.lot-type').textContent = t(sample.offer.type);
    card.querySelector('.lot-id').textContent = sample.id;
    card.querySelector('h3').textContent = sample.name;
    card.querySelector('.lot-source').textContent = t(sample.offer.source);
    card.querySelector('.lot-note').textContent = sample.listingNote;
    card.querySelector('.lot-by').textContent = t('curator') + ' · ' + sample.offer.collector;
    card.querySelector('.lot-terms').textContent = terms(sample);
    card.querySelector('.lot-cta').textContent = t('viewOffer') + ' →';
    return card;
  });
  lotGrid.classList.toggle('filtered', filter !== 'all');
  lotGrid.replaceChildren(...cards);
  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.kind === filter));
    const count = catalog.filter((s) => button.dataset.kind === 'all' || s.offer.type === button.dataset.kind).length;
    button.querySelector('small').textContent = count;
  }
}

filters.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  filter = button.dataset.kind;
  render();
});

export function setBazaarCatalog(samples) {
  catalog = samples;
  render();
}
