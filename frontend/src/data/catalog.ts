import {
  BowStyleId,
  CatalogItem,
  DecorationsState,
  MoodId,
  RibbonColor,
  WrappingStyle,
} from '../types/bouquet';

export const CATALOG: CatalogItem[] = [
  {
    id: 'garden_rose',
    name: 'Garden Rose',
    category: 'Flowers',
    description: 'Layered heirloom petals with a curled spiral heart',
    role: 'focal',
    defaultScale: 1.15,
    variants: [
      { name: 'Dusty Rose', color: '#B9435E', spritePath: '/sprites/garden_rose_0.png' },
      { name: 'Peach Coral', color: '#CC674A', spritePath: '/sprites/garden_rose_1.png' },
      { name: 'Lilac Mist', color: '#9B6FB4', spritePath: '/sprites/garden_rose_2.png' },
      { name: 'Blush Pink', color: '#CE7784', spritePath: '/sprites/garden_rose_3.png' },
    ],
  },
  {
    id: 'spring_tulip',
    name: 'Spring Tulip',
    category: 'Flowers',
    description: 'Three-lobed spring cup with sunlit folds',
    role: 'secondary',
    defaultScale: 1.08,
    variants: [
      { name: 'Warm Apricot', color: '#DC8D39', spritePath: '/sprites/spring_tulip_0.png' },
      { name: 'Berry Rose', color: '#D36C91', spritePath: '/sprites/spring_tulip_1.png' },
      { name: 'Soft Violet', color: '#A985C4', spritePath: '/sprites/spring_tulip_2.png' },
    ],
  },
  {
    id: 'meadow_daisy',
    name: 'Meadow Daisy',
    category: 'Flowers',
    description: 'Cheerful twelve-petal bloom with golden centre',
    role: 'secondary',
    defaultScale: 1.0,
    variants: [
      { name: 'Buttercream', color: '#F5D891', spritePath: '/sprites/meadow_daisy_0.png' },
      { name: 'Petal Pink', color: '#F4B8C6', spritePath: '/sprites/meadow_daisy_1.png' },
    ],
  },
  {
    id: 'lavender_sprig',
    name: 'Lavender Sprig',
    category: 'Flowers',
    description: 'Fragrant clustered florets on a slender stem',
    role: 'tall',
    defaultScale: 1.12,
    variants: [
      { name: 'French Lavender', color: '#9F7CBE', spritePath: '/sprites/lavender_sprig_0.png' },
      { name: 'Periwinkle', color: '#9EB4CA', spritePath: '/sprites/lavender_sprig_1.png' },
    ],
  },
  {
    id: 'sunbeam',
    name: 'Sunbeam',
    category: 'Flowers',
    description: 'Radiant golden sunflower with textured seeds',
    role: 'focal',
    defaultScale: 1.18,
    variants: [
      { name: 'Golden Amber', color: '#DB8F2D', spritePath: '/sprites/sunbeam_0.png' },
    ],
  },
  {
    id: 'cherry_blossom',
    name: 'Cherry Blossom',
    category: 'Flowers',
    description: 'Delicate five-petal sakura bloom',
    role: 'secondary',
    defaultScale: 1.0,
    variants: [
      { name: 'Sakura Pink', color: '#DE8AA4', spritePath: '/sprites/cherry_blossom_0.png' },
    ],
  },
  {
    id: 'star_lily',
    name: 'Star Lily',
    category: 'Flowers',
    description: 'Six-pointed botanical star with warm stamens',
    role: 'focal',
    defaultScale: 1.12,
    variants: [
      { name: 'Ivory Pearl', color: '#EDE2D4', spritePath: '/sprites/star_lily_0.png' },
      { name: 'Blush Pink', color: '#EBA8B8', spritePath: '/sprites/star_lily_1.png' },
      { name: 'Golden Cream', color: '#F4CC7C', spritePath: '/sprites/star_lily_2.png' },
    ],
  },
  {
    id: 'babys_breath',
    name: "Baby's Breath",
    category: 'Flowers',
    description: 'Airy cloud of tiny branching florets',
    role: 'secondary',
    defaultScale: 1.02,
    variants: [
      { name: 'Cloud White', color: '#EAE5DA', spritePath: '/sprites/babys_breath_0.png' },
      { name: 'Soft Blush', color: '#F2D6DD', spritePath: '/sprites/babys_breath_1.png' },
    ],
  },
  {
    id: 'silver_eucalyptus',
    name: 'Silver Eucalyptus',
    category: 'Foliage',
    description: 'Soft rounded sage-silver foliage stem',
    role: 'foliage',
    defaultScale: 1.18,
    variants: [
      { name: 'Sage Silver', color: '#76988A', spritePath: '/sprites/silver_eucalyptus_0.png' },
      { name: 'Dusty Mint', color: '#76A89C', spritePath: '/sprites/silver_eucalyptus_1.png' },
    ],
  },
  {
    id: 'woodland_fern',
    name: 'Woodland Fern',
    category: 'Foliage',
    description: 'Arching feathered frond for natural framing',
    role: 'foliage',
    defaultScale: 1.2,
    variants: [
      { name: 'Forest Sage', color: '#518952', spritePath: '/sprites/woodland_fern_0.png' },
    ],
  },
  {
    id: 'pixie_sparkles',
    name: 'Pixie Sparkles',
    category: 'Extras',
    description: 'Tiny starlight glints to accent your bouquet',
    role: 'extra',
    defaultScale: 0.72,
    variants: [
      { name: 'Warm Gold', color: '#F4D070', spritePath: '/sprites/pixie_sparkles_0.png' },
      { name: 'Pastel Rose', color: '#F2B0C4', spritePath: '/sprites/pixie_sparkles_1.png' },
      { name: 'Lavender Mist', color: '#C2B0EA', spritePath: '/sprites/pixie_sparkles_2.png' },
    ],
  },
  {
    id: 'pastel_butterfly',
    name: 'Pastel Butterfly',
    category: 'Extras',
    description: 'Gentle pixel butterfly perched among blooms',
    role: 'extra',
    defaultScale: 0.76,
    variants: [
      { name: 'Lavender Wing', color: '#A88ED0', spritePath: '/sprites/pastel_butterfly_0.png' },
      { name: 'Rose Wing', color: '#DA8AA4', spritePath: '/sprites/pastel_butterfly_1.png' },
      { name: 'Mint Sky', color: '#8AC2C0', spritePath: '/sprites/pastel_butterfly_2.png' },
    ],
  },
];

export const CATALOG_BY_ID: Record<string, CatalogItem> = Object.fromEntries(
  CATALOG.map((item) => [item.id, item])
);

export const WRAPPING_STYLES: WrappingStyle[] = [
  {
    id: 'blush',
    label: 'Blush',
    swatch: '#F3CFD8',
    paperMain: '#F1C6D1',
    paperInner: '#FAE6EB',
    paperFold: '#E4AEB9',
    paperShadow: '#D296A4',
    stroke: '#A46978',
  },
  {
    id: 'kraft',
    label: 'Kraft',
    swatch: '#D8BC98',
    paperMain: '#D5B58E',
    paperInner: '#EAD6BA',
    paperFold: '#C29D72',
    paperShadow: '#AB855A',
    stroke: '#7D5F3F',
  },
  {
    id: 'lavender',
    label: 'Lavender',
    swatch: '#D9CEE8',
    paperMain: '#D1C4E3',
    paperInner: '#ECE4F5',
    paperFold: '#B9A7D1',
    paperShadow: '#9F8BB9',
    stroke: '#725E8C',
  },
  {
    id: 'cream',
    label: 'Cream',
    swatch: '#F6EFE2',
    paperMain: '#F3E9D8',
    paperInner: '#FCF9F2',
    paperFold: '#E3D4BC',
    paperShadow: '#CEBDA0',
    stroke: '#9B876D',
  },
  {
    id: 'vintage',
    label: 'Vintage',
    swatch: '#EAE0CC',
    paperMain: '#E4D6BE',
    paperInner: '#F4EDE0',
    paperFold: '#CFBE9F',
    paperShadow: '#B8A482',
    stroke: '#806D53',
  },
  {
    id: 'mint',
    label: 'Mint',
    swatch: '#CFE3D4',
    paperMain: '#C6DEC9',
    paperInner: '#E5F2E7',
    paperFold: '#ACC8B1',
    paperShadow: '#90B096',
    stroke: '#5E7F65',
  },
];

export const WRAPPING_BY_ID: Record<string, WrappingStyle> = Object.fromEntries(
  WRAPPING_STYLES.map((w) => [w.id, w])
);

export const RIBBON_COLORS: RibbonColor[] = [
  { id: 'rose', label: 'Dusty Rose', main: '#C56B7E', dark: '#9B4A5B', light: '#DF92A3' },
  { id: 'cream', label: 'Ivory Cream', main: '#EAE0CE', dark: '#C6B69C', light: '#FAF4EA' },
  { id: 'sage', label: 'Sage Green', main: '#7FA081', dark: '#5C7D5E', light: '#A4C0A5' },
  { id: 'lavender', label: 'Soft Lavender', main: '#9D89BD', dark: '#776298', light: '#BEB0D8' },
  { id: 'honey', label: 'Honey Gold', main: '#DFB864', dark: '#B88F3E', light: '#F0D490' },
  { id: 'espresso', label: 'Warm Espresso', main: '#6E564B', dark: '#4B3931', light: '#8F7569' },
];

export const RIBBON_BY_ID: Record<string, RibbonColor> = Object.fromEntries(
  RIBBON_COLORS.map((r) => [r.id, r])
);

export const BOW_STYLES: { id: BowStyleId; label: string }[] = [
  { id: 'satin', label: 'Satin' },
  { id: 'gingham', label: 'Gingham' },
  { id: 'striped', label: 'Striped' },
  { id: 'simple', label: 'Simple' },
];

export const DECORATION_OPTIONS: { key: keyof DecorationsState; label: string }[] = [
  { key: 'sparkles', label: 'Tiny sparkles' },
  { key: 'butterflies', label: 'Butterflies' },
  { key: 'hearts', label: 'Hearts' },
  { key: 'extraFoliage', label: 'Extra foliage' },
  { key: 'babysBreath', label: "Baby's breath" },
  { key: 'stars', label: 'Decorative stars' },
];

export interface MoodDefinition {
  id: MoodId;
  label: string;
  description: string;
  swatch: string;
}

export const MOODS: MoodDefinition[] = [
  {
    id: 'romantic',
    label: 'Romantic',
    description: 'Soft pinks, delicate blooms, and a little love.',
    swatch: '#D47B8E',
  },
  {
    id: 'sunny',
    label: 'Sunny',
    description: 'Bright colours and happy flowers.',
    swatch: '#ECC973',
  },
  {
    id: 'dreamy',
    label: 'Dreamy',
    description: 'Pastel shades and gentle little details.',
    swatch: '#C5B3DF',
  },
  {
    id: 'wildflower',
    label: 'Wildflower',
    description: 'Loose, natural, garden-inspired.',
    swatch: '#86AA8B',
  },
  {
    id: 'midnight',
    label: 'Midnight Garden',
    description: 'Deep colours and mysterious elegance.',
    swatch: '#362D2A',
  },
];
