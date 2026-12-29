export const submenus = {
  bodycare: {
    name: 'Skin & Body Care',
    all: 'skin-body-1',
    groups: {
      'By concern': {
        Acne: 'acne-control',
        Pigmentation: 'anti-pigmentation',
        Dryness: 'face-dryness',
        'UV damage': 'uv-filters',
        'Underarm darkness': 'body-underarm-darkness',
        Oiliness: 'face-oiliness',
        Dullness: 'skin-brightening',
        Aging: 'anti-aging',
      },
      'By ingredient': {
        'Vitamin C': 'vitamin-c',
        'Salicylic acid': 'bha-salicylic-acid',
        Retinol: 'retinol',
        Niacinamide: 'niacinamide',
        'UV filters': 'uv-filters',
        Ceramide: 'ceramide',
      },
      'Skin care': {
        Cleansers: 'cleanser',
        Toners: 'face-toner',
        Serums: 'face-serum',
        Moisturizers: 'face-moisturizer',
        SPF: 'uv-filters',
        'Eye care': 'eye-treatment',
      },
      'Body & lip care': {
        'Body wash': 'body-wash',
        'Roll-ons': 'body-underarm-darkness',
        'Body lotion': 'body-lotion',
        'Lip treatment': 'lip-pigmentation',
        'Lip protection': 'protect-lip',
      },
    },
  },
  haircare: {
    name: 'Hair Care',
    all: 'hair',
    groups: {
      'By concern': {
        'Hair fall': 'hair-fall',
        'Damaged hair': 'damaged-hair',
        Dandruff: 'anti-dandruff',
        'Scalp irritation': 'scalp-irritation',
        'Frizzy hair': 'frizzy-hair',
        'Dull hair': 'dull-hair',
        'Oily scalp': 'oily-scalp',
        'Thinning hair': 'hair-thinning',
      },
      'By ingredient': {
        Capixyl: '/products/hair-growth-actives-18',
        'Maleic acid': 'damage-repair-range',
        Peptide: 'hair-peptide',
        Carnitine: '/products/vitamin-b6-carnitine-03-scalp-serum',
      },
      'Hair care': { Serums: 'hair-serum', Shampoo: 'hair-shampoo', Masks: 'hair-mask' },
    },
  },
  assistants: {
    name: 'AI Assistants',
    groups: {
      'Minimalist tools': {
        'Skin Insights · Image Analyzer': '/pages/skin-insights',
        'Clare · AI Assistant': '/pages/minimalist-ai-assistant',
      },
    },
  },
}
