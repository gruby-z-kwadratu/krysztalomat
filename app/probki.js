const samples = [
  {
    slug: 'rc-01',
    id: 'RC-01',
    name: 'Rykoskok',
    offer: { type: 'swap', wants: 'rc-03', collector: 'Umbra 07', source: 'localNatural' },
    listingNote: 'Mam dwa okazy z tej samej serii. Ten ma sześciokątne krawędzie i miodowe prześwity. W gablocie zostało mi miejsce na coś w chłodniejszym odcieniu.',
    profile: 'Dopamina · podwójny pik',
    note: 'W zapisie widać dwa piki dopaminy. Pierwszy podrywa operatora z krzesła. Drugi podrywa krzesło, żeby za nim nadążyło.',
    alt: 'Stos płaskich, pomarańczowych kryształów o sześciokątnych krawędziach.',
    credit: 'Carlin J. Green / USGS',
    target: 625,
    start: 570,
    shoulders: [-59, 34]
  },
  {
    slug: 'rc-02',
    id: 'RC-02',
    name: 'Iskropląs',
    offer: { type: 'sale', price: 36, collector: 'Iris 12', source: 'foreignNatural' },
    listingNote: 'Przywieziony w małym pudełku po zapałkach. Zielona żyłka biegnie przez sam środek błękitnej ściany.',
    profile: 'Serotonina · puls rytmiczny',
    note: 'Serotonina pulsuje w równym rytmie. Najpierw nogą przytupuje operator. Po czterech taktach dołącza statyw.',
    alt: 'Granatowe ściany kryształów poprzecinane zielonymi smugami.',
    credit: 'Carlin J. Green / USGS',
    target: 476,
    start: 531,
    shoulders: [-31, 78]
  },
  {
    slug: 'rc-03',
    id: 'RC-03',
    name: 'Chichotrop',
    offer: { type: 'swap', wants: 'rc-01', collector: 'Lumen 04', source: 'localGrown' },
    listingNote: 'Pierwszy okaz z tej serii, który wyrósł pod kątem prostym. Chętnie zamienię go na ciepły kolor do dolnej szuflady.',
    profile: 'Serotonina · odwrócone echo',
    note: 'W tym modelu pik serotoniny wyprzedza bodziec. Operator parska śmiechem we wtorek. Dowcip dociera do niego w środę pocztą.',
    alt: 'Liliowoszara powierzchnia z jasnymi, prostokątnymi zarysami.',
    credit: 'Brooke Alexender / USGS BIML',
    target: 543,
    start: 603,
    shoulders: [-43, 62]
  },
  {
    slug: 'rc-04',
    id: 'RC-04',
    name: 'Kopniebowzięcie',
    offer: { type: 'sale', price: 58, collector: 'Halo 19', source: 'foreignGrown' },
    listingNote: 'Próbka z zagranicznej pracowni. W świetle dziennym grafitowa, pod lampą ma połysk starej srebrnej monety.',
    profile: 'Dopamina i serotonina · profil mieszany',
    note: 'Dopamina bierze rozbieg, serotonina przytrzymuje drzwi. Z siódmego nieba wraca tylko prośba o dosłanie lewego kapcia.',
    alt: 'Ciemna bryła o nierównych ścianach i metalicznych refleksach.',
    credit: 'USGS, Office of Communications',
    target: 588,
    start: 529,
    shoulders: [-76, 35]
  }
];

const englishDescriptions = {
  'rc-01': {
    name: 'Ricobounce',
    listingNote: 'I have a matching pair from the same series. This one has hexagonal edges and lets honey-coloured light through. There’s room for something cooler in my cabinet.',
    profile: 'Dopamine · double peak',
    note: 'Two dopamine peaks on the trace. The first gets the operator out of their chair. The second gets the chair up to follow.',
    alt: 'A stack of flat orange crystals with six-sided edges.'
  },
  'rc-02': {
    name: 'Ionskip',
    listingNote: 'It came home in a matchbox. A green vein runs right through the middle of the blue face.',
    profile: 'Serotonin · rhythmic pulse',
    note: 'Serotonin settles into a steady beat. First the operator starts tapping a foot. Four bars later the tripod joins in.',
    alt: 'Deep blue crystal faces streaked with green.'
  },
  'rc-03': {
    name: 'Chucklotrope',
    listingNote: 'The first one in this series that actually grew at a right angle. I’m looking for a warm colour for the bottom drawer.',
    profile: 'Serotonin · reverse echo',
    note: 'In this model the serotonin peak comes before the stimulus. The operator bursts out laughing on Tuesday. The joke arrives in Wednesday’s post.',
    alt: 'A grey-lilac surface with pale rectangular outlines.'
  },
  'rc-04': {
    name: 'Kickaloft',
    listingNote: 'From a studio abroad. Graphite in daylight, with the sheen of an old silver coin under a lamp.',
    profile: 'Dopamine and serotonin · mixed trace',
    note: 'Dopamine takes a run-up. Serotonin holds the door. A message comes down from seventh heaven asking for the left slipper.',
    alt: 'A dark, uneven specimen with metallic highlights.'
  }
};

export function sampleCatalog(language) {
  return language === 'en'
    ? samples.map((sample) => ({ ...sample, ...englishDescriptions[sample.slug] }))
    : samples;
}

export function photo(sample, size) {
  return './assets/atlas/' + sample.slug + '-' + size + '.webp';
}
export const tolerance = 2;

export function drawSpectrum(canvas, sample, frequency) {
  const box = canvas.getBoundingClientRect();
  if (!box.width || !box.height) return;
  const density = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(box.width * density);
  canvas.height = Math.round(box.height * density);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const { width, height } = box;
  ctx.scale(density, density);
  ctx.strokeStyle = '#303834';
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  for (let column = 0; column <= 12; column++) {
    const x = (width * column) / 12;
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
  }
  for (let row = 1; row <= 4; row++) {
    const y = ((height - 1) * row) / 4;
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
  }
  ctx.stroke();

  const bell = (offset, spread) => Math.exp(-0.5 * (offset / spread) ** 2);
  function trace(center) {
    ctx.beginPath();
    for (let pixel = 0; pixel <= Math.ceil(width); pixel++) {
      const offset = 400 + (pixel * 300) / width - center;
      const signal =
        0.81 * bell(offset, 10) +
        0.34 * bell(offset - sample.shoulders[0], 15) +
        0.47 * bell(offset - sample.shoulders[1], 12) +
        0.09 * bell(offset, 49);
      const y = height * (0.945 - signal * 0.91);
      if (pixel === 0) ctx.moveTo(pixel, y);
      else ctx.lineTo(pixel, y);
    }
  }
  trace(frequency);
  ctx.lineTo(width, height);
  ctx.lineTo(0, height);
  ctx.closePath();
  const fill = ctx.createLinearGradient(0, 0, 0, height);
  fill.addColorStop(0, '#ff784955');
  fill.addColorStop(1, '#ff784902');
  ctx.fillStyle = fill;
  ctx.fill();
  trace(frequency);
  ctx.strokeStyle = '#ff8559';
  ctx.lineWidth = 2;
  ctx.stroke();
  trace(sample.target);
  ctx.setLineDash([4, 3]);
  ctx.strokeStyle = '#a3d8d1';
  ctx.lineWidth = 1.6;
  ctx.stroke();
}
