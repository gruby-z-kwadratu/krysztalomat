import { sampleCatalog, photo, tolerance, drawSpectrum } from './probki.js';
import { language, t, applyInterfaceLanguage, chooseLanguage } from './jezyki.js';
import { openScene } from './sceny.js';
import { setBazaarCatalog, terms } from './bazar.js';

const byId = (id) => document.getElementById(id);
const frequency = byId('frequency');
const strip = byId('sample-strip');
const atlas = byId('atlas-grid');
const canvas = byId('spectrum');
let current = 0;
let samples = sampleCatalog(language);

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function buildCatalog() {
  setBazaarCatalog(samples);
  strip.replaceChildren();
  atlas.replaceChildren();
  samples.forEach((sample, index) => {
    const button = element('button', 'sample-btn');
    button.type = 'button';
    button.setAttribute('aria-label', t('chooseSample') + ' ' + sample.name);
    const thumbnail = element('img');
    thumbnail.src = photo(sample, 'indeks');
    thumbnail.alt = '';
    const label = element('span');
    label.append(element('small', '', sample.id), element('strong', '', sample.name));
    button.append(thumbnail, label);
    button.addEventListener('click', () => chooseSpecimen(index));
    strip.append(button);

    const card = element('button', 'atlas-card');
    card.type = 'button';
    card.setAttribute('aria-label', t('openSpecimen') + ' ' + sample.name);
    const frame = element('span', 'atlas-photo');
    const picture = element('img');
    picture.src = photo(sample, 'komora');
    picture.alt = sample.alt;
    frame.append(picture);
    const body = element('span', 'atlas-card-body');
    const link = element('span', 'atlas-link', t('openSpecimen'));
    const arrow = element('b', '', '↗');
    arrow.setAttribute('aria-hidden', 'true');
    link.append(arrow);
    body.append(
      element('span', 'atlas-id', sample.id),
      element('strong', '', sample.name),
      element('span', 'atlas-note', sample.note),
      link
    );
    card.append(frame, body);
    card.addEventListener('click', () => {
      selectSample(index);
      location.hash = 'pulpit';
    });
    atlas.append(card);
  });
}

function updateTuner() {
  const sample = samples[current];
  const value = Number(frequency.value);
  const delta = Math.abs(sample.target - value);
  const matched = delta <= tolerance;
  byId('target').textContent = sample.target;
  byId('score').textContent = Math.max(0, Math.round(100 * (1 - delta / 150)));
  byId('frequency-value').textContent = value + ' nm';
  frequency.setAttribute('aria-valuetext', value + ' ' + t('nanometres'));
  frequency.style.setProperty('--fill', (value - 400) / 3 + '%');
  // The range thumb travels within the track by half its diameter at either end.
  const proportion = (sample.target - 400) / 300;
  document.querySelector('.target-tick').style.left =
    'calc(' + 100 * proportion + '% + ' + (7.5 - 15 * proportion) + 'px)';
  byId('hint').textContent = t(matched ? 'matched' : 'alignHint');
  byId('align').disabled = delta === 0;
  byId('connect').disabled = !matched;
  document.querySelector('.tuner').classList.toggle('matched', matched);
  canvas.setAttribute(
    'aria-label',
    t('sampleSpectrum') + ' ' + value + ' nm, ' + t('refInText') + ' ' + sample.target + ' nm.'
  );
  drawSpectrum(canvas, sample, value);
}

function selectSample(index, tunedValue) {
  current = (index + samples.length) % samples.length;
  const sample = samples[current];
  byId('hero-id').textContent = sample.id;
  byId('hero-name').textContent = sample.name;
  byId('hero-profile').textContent = sample.profile;
  byId('hero-note').textContent = sample.note;
  byId('hero-image').src = photo(sample, 'komora');
  byId('hero-image').alt = sample.alt;
  document.querySelector('.viewer').dataset.sample = sample.slug;
  byId('position').textContent =
    String(current + 1).padStart(2, '0') + ' / ' + String(samples.length).padStart(2, '0');
  Array.from(strip.children).forEach((button, i) =>
    button.setAttribute('aria-pressed', String(current === i))
  );
  frequency.value = tunedValue ?? sample.start;
  updateTuner();
}

function chooseSpecimen(index) {
  const next = (index + samples.length) % samples.length;
  if (location.hash.startsWith('#oferta/')) location.hash = 'oferta/' + samples[next].slug;
  else selectSample(next);
}

function showView() {
  const route = location.hash.slice(1);
  const index = samples.findIndex((sample) => route === 'oferta/' + sample.slug);
  const offer = samples[index];
  let view = 'bazar';
  if (offer || route === 'pulpit') view = 'pulpit';
  else if (route === 'atlas') view = 'atlas';
  byId('workbench').hidden = view !== 'pulpit';
  byId('atlas-view').hidden = view !== 'atlas';
  byId('market-view').hidden = view !== 'bazar';
  byId('offer-terms').hidden = !offer;
  byId('emergency').hidden = view === 'bazar';
  const title = offer ? offer.name : t({ bazar: 'marketTitle', pulpit: 'chamber', atlas: 'atlas' }[view]);
  byId('view-intro').textContent = offer ? offer.listingNote : t(view === 'bazar' ? 'marketIntro' : 'simulation');
  if (offer) {
    if (current !== index) selectSample(index);
    byId('offer-by').textContent = t('curator') + ' · ' + offer.offer.collector + '  /  ' + t(offer.offer.source);
    byId('offer-price').textContent = t(offer.offer.type) + ' · ' + terms(offer);
  }
  byId('page-title').textContent = title;
  document.title = 'Kryształomat · ' + title;
  for (const link of document.querySelectorAll('[data-view]')) {
    if (link.dataset.view === (offer ? 'bazar' : view))
      link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  if (view === 'pulpit')
    requestAnimationFrame(() => drawSpectrum(canvas, samples[current], Number(frequency.value)));
}

applyInterfaceLanguage();
buildCatalog();
selectSample(0);
showView();
for (const button of document.querySelectorAll('[data-language]')) {
  button.addEventListener('click', () => {
    const tunedValue = frequency.value;
    chooseLanguage(button.dataset.language);
    samples = sampleCatalog(language);
    buildCatalog();
    selectSample(current, tunedValue);
    showView();
  });
}
window.addEventListener('hashchange', () => {
  if (location.hash === '#tresc') return;
  showView();
  byId('page-title').focus({ preventScroll: true });
  window.scrollTo(0, 0);
});
new ResizeObserver(() => drawSpectrum(canvas, samples[current], Number(frequency.value))).observe(
  canvas
);
byId('prev').addEventListener('click', () => chooseSpecimen(current - 1));
byId('next').addEventListener('click', () => chooseSpecimen(current + 1));
frequency.addEventListener('input', updateTuner);
byId('align').addEventListener('click', () => {
  frequency.value = samples[current].target;
  updateTuner();
  byId('connect').focus();
});
byId('connect').addEventListener('click', () => openScene('kanal'));
byId('chat').addEventListener('click', () => openScene('czat'));
byId('emergency').addEventListener('click', () => openScene('kgp'));
byId('guide-open').addEventListener('click', () => byId('guide').showModal());
byId('zoom').addEventListener('click', () => {
  const sample = samples[current];
  byId('detail-label').textContent = sample.id + ' / ' + sample.name;
  byId('detail-image').src = photo(sample, 'detal');
  byId('detail-image').alt = sample.alt;
  byId('detail-credit').textContent =
    sample.note + ' ' + t('photoCredit') + ' ' + sample.credit + '.';
  byId('detail').showModal();
});
for (const button of document.querySelectorAll('[data-close]')) {
  button.addEventListener('click', () => button.closest('dialog').close());
}
for (const dialog of document.querySelectorAll('dialog')) {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}
