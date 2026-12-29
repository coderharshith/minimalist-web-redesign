// Content and store variants live together so all three views use the same prices.
export const products = [
  {
    id: 'cleanse',
    formula: 'clear',
    step: 'Cleanse',
    pack: 'cleanser',
    image: 'skin',
    name: 'Salicylic Acid + LHA 2%',
    type: 'Cleanser',
    size: '100 ml',
    price: 269,
    mrp: 299,
    color: '#e44960',
    url: 'salicylic-lha-2-cleanser?variant=44802351136929',
    alt: 'A cheek with a cluster of small blemishes',
    concern: ['Breakouts &', 'excess oil'],
    benefit: 'Salicylic acid and LHA help clear clogged pores and wash away excess oil.',
    use: 'Lather in wet hands, gently massage onto damp skin and rinse well.',
    keywords: 'pimple acne oily blackheads face wash salicylic',
  },
  {
    id: 'treat',
    formula: 'gold',
    step: 'Treat',
    pack: 'serum',
    image: 'apply-serum',
    name: 'Vitamin C 10%',
    type: 'Face Serum',
    size: '30 ml',
    price: 629,
    mrp: 699,
    color: '#e09919',
    url: 'vitamin-c-ethyl-ascorbic-acid-10-acetyl-glucosamine-1?variant=45154750070945',
    alt: 'A glass dropper applying golden serum to a cheek',
    concern: ['Dullness &', 'dark spots'],
    benefit: 'Vitamin C helps brighten dull skin and soften the appearance of dark spots.',
    use: 'After cleansing, gently tap two or three drops over your face. Let the serum absorb.',
    keywords: 'pigmentation uneven tone brightening',
  },
  {
    id: 'hydrate',
    formula: 'cream',
    step: 'Moisturize',
    pack: 'cream',
    image: 'apply-moisturizer',
    name: 'Vitamin B5 10%',
    type: 'Moisturizer',
    size: '50 g',
    price: 314,
    mrp: 349,
    color: '#3092ce',
    url: 'vitamin-b5-10-moisturizer?variant=44802346778785',
    alt: 'A thin swipe of gel moisturizer on the cheek',
    concern: ['Dryness &', 'tightness'],
    benefit:
      'A light, oil-free moisturizer with panthenol helps oily or combination skin hold on to moisture.',
    use: 'After serum, gently massage into your face and neck until absorbed.',
    keywords: 'hydration dry sensitive barrier panthenol',
  },
  {
    id: 'protect',
    formula: 'cream',
    step: 'Protect',
    pack: 'spf',
    image: 'apply-sunscreen',
    name: 'SPF 50 Sunscreen',
    type: 'Broad Spectrum PA++++',
    size: '50 g',
    price: 359,
    mrp: 399,
    color: '#ff6825',
    url: 'multi-vitamin-spf-50?variant=44802368405665',
    alt: 'Three small dabs of white sunscreen on the cheek',
    concern: ['Daily', 'UV exposure'],
    benefit:
      'Broad-spectrum SPF 50 helps shield skin from UVA and UVB rays with a lightweight finish.',
    use: 'Apply generously to face and neck 15 minutes before sun. Reapply regularly and after swimming or sweating.',
    keywords: 'sun protection sunscreen spf uv',
  },
]

export function matchesProduct(product, query) {
  const { name, type, step, size, concern, benefit, keywords } = product
  const content = [name, type, step, size, ...concern, benefit, keywords].join(' ').toLowerCase()
  const terms = content.split(/[^a-z0-9]+/)
  return query
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .every((word) => (word.length === 1 ? terms.includes(word) : content.includes(word)))
}
