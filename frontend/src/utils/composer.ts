import { CATALOG_BY_ID } from '../data/catalog';
import {
  BouquetItem,
  BouquetState,
  BowStyleId,
  DecorationsState,
  MoodId,
  RibbonColorId,
  WrappingStyleId,
} from '../types/bouquet';

let uidCounter = 1;
export function nextUid(prefix = 'stem'): string {
  uidCounter += 1;
  return `${prefix}_${Date.now().toString(36)}_${uidCounter}`;
}

function randRange(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Compute a natural dome/triangular bouquet position for a newly added item
 * based on its botanical role and existing stems in the bouquet.
 */
export function computeNaturalPlacement(
  catalogId: string,
  variantIndex: number,
  existingItems: BouquetItem[]
): BouquetItem {
  const spec = CATALOG_BY_ID[catalogId];
  const role = spec?.role ?? 'secondary';
  const count = existingItems.length;
  const maxZ = existingItems.reduce((m, it) => Math.max(m, it.zIndex), 0);

  if (role === 'extra') {
    const side = count % 2 === 0 ? -1 : 1;
    return {
      uid: nextUid(),
      catalogId,
      variantIndex,
      x: side * randRange(55, 118),
      y: randRange(-175, -55),
      rotation: randRange(-12, 12),
      scale: (spec?.defaultScale ?? 0.75) * randRange(0.9, 1.1),
      zIndex: maxZ + 1,
    };
  }

  // Golden-angle-inspired dome spread so stems never stack on a rigid grid
  const angle = (count * 2.39996 + randRange(-0.25, 0.25)) % (Math.PI * 2);
  const spreadX = Math.cos(angle);

  let x = 0;
  let y = -110;
  let rotation = 0;
  let zIndex = maxZ + 1;

  if (role === 'foliage') {
    const side = count % 2 === 0 ? -1 : 1;
    x = side * randRange(38, 86) + spreadX * 14;
    y = randRange(-155, -108);
    rotation = (x / 95) * 18 + randRange(-5, 5);
    // Foliage tends to frame from behind
    const minZ = existingItems.reduce((m, it) => Math.min(m, it.zIndex), 10);
    zIndex = Math.max(1, minZ - 1);
  } else if (role === 'tall') {
    x = spreadX * randRange(20, 74);
    y = randRange(-158, -118);
    rotation = (x / 90) * 14 + randRange(-4, 4);
    zIndex = Math.max(2, Math.floor(maxZ * 0.6));
  } else if (role === 'focal') {
    x = spreadX * randRange(8, 52);
    y = randRange(-118, -74);
    rotation = (x / 90) * 10 + randRange(-6, 6);
  } else {
    // secondary / filler blooms
    x = spreadX * randRange(18, 78);
    y = randRange(-138, -86);
    rotation = (x / 90) * 13 + randRange(-6, 6);
  }

  const baseScale = spec?.defaultScale ?? 1.05;
  return {
    uid: nextUid(),
    catalogId,
    variantIndex,
    x: Math.round(x),
    y: Math.round(y),
    rotation: Math.round(rotation),
    scale: Number((baseScale * randRange(0.92, 1.1)).toFixed(2)),
    zIndex,
  };
}

interface MoodRecipe {
  titles: { name: string; subtitle: string }[];
  wrappings: WrappingStyleId[];
  ribbons: RibbonColorId[];
  bows: BowStyleId[];
  decorations: DecorationsState[];
  focal: { id: string; variant: number }[];
  tall: { id: string; variant: number }[];
  secondary: { id: string; variant: number }[];
  foliage: { id: string; variant: number }[];
}

const MOOD_RECIPES: Record<MoodId, MoodRecipe> = {
  romantic: {
    titles: [
      { name: 'Blush Romance', subtitle: 'Garden roses, cherry blossom & baby’s breath' },
      { name: 'Velvet Peony', subtitle: 'Dusty roses, blush lilies & satin ribbon' },
      { name: 'Love Letter', subtitle: 'Soft pink tulips, sakura & silver eucalyptus' },
    ],
    wrappings: ['blush', 'cream', 'vintage'],
    ribbons: ['rose', 'cream', 'espresso'],
    bows: ['satin', 'striped'],
    decorations: [
      { sparkles: true, butterflies: false, hearts: true, extraFoliage: false, babysBreath: true, stars: false },
      { sparkles: false, butterflies: true, hearts: true, extraFoliage: true, babysBreath: true, stars: false },
    ],
    focal: [
      { id: 'garden_rose', variant: 0 },
      { id: 'garden_rose', variant: 3 },
      { id: 'star_lily', variant: 1 },
    ],
    tall: [
      { id: 'lavender_sprig', variant: 0 },
      { id: 'babys_breath', variant: 1 },
    ],
    secondary: [
      { id: 'cherry_blossom', variant: 0 },
      { id: 'spring_tulip', variant: 1 },
      { id: 'meadow_daisy', variant: 1 },
    ],
    foliage: [
      { id: 'silver_eucalyptus', variant: 0 },
      { id: 'woodland_fern', variant: 0 },
    ],
  },
  sunny: {
    titles: [
      { name: 'Morning Sunbeam', subtitle: 'Golden sunflowers, daisies & warm apricot tulips' },
      { name: 'Honey Meadow', subtitle: 'Sunbeams, buttercream daisies & kraft wrap' },
      { name: 'Citrus Garden', subtitle: 'Apricot tulips, golden lilies & fresh fern' },
    ],
    wrappings: ['kraft', 'cream', 'mint'],
    ribbons: ['honey', 'cream', 'sage'],
    bows: ['gingham', 'simple', 'satin'],
    decorations: [
      { sparkles: true, butterflies: true, hearts: false, extraFoliage: true, babysBreath: false, stars: false },
      { sparkles: false, butterflies: true, hearts: false, extraFoliage: false, babysBreath: true, stars: true },
    ],
    focal: [
      { id: 'sunbeam', variant: 0 },
      { id: 'star_lily', variant: 2 },
      { id: 'garden_rose', variant: 1 },
    ],
    tall: [
      { id: 'babys_breath', variant: 0 },
      { id: 'lavender_sprig', variant: 1 },
    ],
    secondary: [
      { id: 'meadow_daisy', variant: 0 },
      { id: 'spring_tulip', variant: 0 },
      { id: 'star_lily', variant: 0 },
    ],
    foliage: [
      { id: 'woodland_fern', variant: 0 },
      { id: 'silver_eucalyptus', variant: 1 },
    ],
  },
  dreamy: {
    titles: [
      { name: 'Dreamy Pastel', subtitle: 'Sakura, lavender sprigs & lilac rose' },
      { name: 'Cloud Garden', subtitle: 'Periwinkle lavender, ivory lily & baby’s breath' },
      { name: 'Starlight Waltz', subtitle: 'Soft violet tulips, sakura & pixie sparkles' },
    ],
    wrappings: ['lavender', 'blush', 'cream'],
    ribbons: ['lavender', 'cream', 'rose'],
    bows: ['satin', 'striped'],
    decorations: [
      { sparkles: true, butterflies: true, hearts: false, extraFoliage: false, babysBreath: true, stars: true },
      { sparkles: true, butterflies: false, hearts: true, extraFoliage: false, babysBreath: true, stars: true },
    ],
    focal: [
      { id: 'garden_rose', variant: 2 },
      { id: 'star_lily', variant: 0 },
      { id: 'garden_rose', variant: 3 },
    ],
    tall: [
      { id: 'lavender_sprig', variant: 0 },
      { id: 'lavender_sprig', variant: 1 },
    ],
    secondary: [
      { id: 'cherry_blossom', variant: 0 },
      { id: 'spring_tulip', variant: 2 },
      { id: 'babys_breath', variant: 0 },
    ],
    foliage: [
      { id: 'silver_eucalyptus', variant: 1 },
      { id: 'silver_eucalyptus', variant: 0 },
    ],
  },
  wildflower: {
    titles: [
      { name: 'Meadow Walk', subtitle: 'Daisies, woodland fern & lavender sprigs' },
      { name: 'Botanical Sketch', subtitle: 'Eucalyptus, baby’s breath & spring tulips' },
      { name: 'Cottage Pick', subtitle: 'Wild daisies, coral roses & kraft paper' },
    ],
    wrappings: ['kraft', 'mint', 'vintage'],
    ribbons: ['sage', 'espresso', 'cream'],
    bows: ['gingham', 'simple'],
    decorations: [
      { sparkles: false, butterflies: true, hearts: false, extraFoliage: true, babysBreath: true, stars: false },
      { sparkles: true, butterflies: true, hearts: false, extraFoliage: true, babysBreath: false, stars: false },
    ],
    focal: [
      { id: 'garden_rose', variant: 1 },
      { id: 'sunbeam', variant: 0 },
      { id: 'star_lily', variant: 0 },
    ],
    tall: [
      { id: 'lavender_sprig', variant: 0 },
      { id: 'lavender_sprig', variant: 1 },
    ],
    secondary: [
      { id: 'meadow_daisy', variant: 0 },
      { id: 'meadow_daisy', variant: 1 },
      { id: 'spring_tulip', variant: 0 },
      { id: 'babys_breath', variant: 0 },
    ],
    foliage: [
      { id: 'woodland_fern', variant: 0 },
      { id: 'silver_eucalyptus', variant: 0 },
    ],
  },
  midnight: {
    titles: [
      { name: 'Midnight Velvet', subtitle: 'Deep roses, violet tulips & espresso ribbon' },
      { name: 'Moonlit Conservatory', subtitle: 'Lilac roses, lavender & silver eucalyptus' },
      { name: 'Nocturne Bloom', subtitle: 'Dusty rose, ivory star lily & starlight' },
    ],
    wrappings: ['vintage', 'lavender', 'kraft'],
    ribbons: ['espresso', 'lavender', 'rose'],
    bows: ['satin', 'striped'],
    decorations: [
      { sparkles: true, butterflies: false, hearts: false, extraFoliage: true, babysBreath: false, stars: true },
      { sparkles: true, butterflies: true, hearts: false, extraFoliage: true, babysBreath: true, stars: true },
    ],
    focal: [
      { id: 'garden_rose', variant: 0 },
      { id: 'garden_rose', variant: 2 },
      { id: 'star_lily', variant: 0 },
    ],
    tall: [
      { id: 'lavender_sprig', variant: 0 },
      { id: 'lavender_sprig', variant: 1 },
    ],
    secondary: [
      { id: 'spring_tulip', variant: 2 },
      { id: 'spring_tulip', variant: 1 },
      { id: 'babys_breath', variant: 1 },
    ],
    foliage: [
      { id: 'silver_eucalyptus', variant: 0 },
      { id: 'woodland_fern', variant: 0 },
    ],
  },
};

/**
 * Generate a balanced, dome-shaped bouquet composition for a given mood.
 */
export function generateMoodBouquet(mood: MoodId): {
  title: string;
  subtitle: string;
  theme: string;
  items: BouquetItem[];
  wrapping: WrappingStyleId;
  ribbonColor: RibbonColorId;
  bowStyle: BowStyleId;
  decorations: DecorationsState;
} {
  const recipe = MOOD_RECIPES[mood];
  const titleObj = pick(recipe.titles);
  const items: BouquetItem[] = [];
  let z = 1;

  // 1. Back foliage layer (3-4 stems fanning out)
  const foliageAngles = [-54, -22, 22, 54];
  foliageAngles.forEach((xBase, idx) => {
    const f = recipe.foliage[idx % recipe.foliage.length];
    items.push({
      uid: nextUid(),
      catalogId: f.id,
      variantIndex: f.variant,
      x: Math.round(xBase + randRange(-8, 8)),
      y: Math.round(randRange(-158, -128)),
      rotation: Math.round((xBase / 55) * 16 + randRange(-4, 4)),
      scale: Number(randRange(1.12, 1.28).toFixed(2)),
      zIndex: z++,
    });
  });

  // 2. Tall stems in upper-back dome (2-3 stems)
  const tallSlots = [-38, 0, 38];
  tallSlots.forEach((xBase, idx) => {
    if (idx === 1 && Math.random() < 0.35) return;
    const t = pick(recipe.tall);
    items.push({
      uid: nextUid(),
      catalogId: t.id,
      variantIndex: t.variant,
      x: Math.round(xBase + randRange(-8, 8)),
      y: Math.round(randRange(-152, -124)),
      rotation: Math.round((xBase / 50) * 11 + randRange(-4, 4)),
      scale: Number(randRange(1.04, 1.18).toFixed(2)),
      zIndex: z++,
    });
  });

  // 3. Supporting secondary blooms framing the sides and mid-crown (3-4 stems)
  const sideSlots = [-56, -24, 24, 56];
  sideSlots.forEach((xBase) => {
    const s = pick(recipe.secondary);
    items.push({
      uid: nextUid(),
      catalogId: s.id,
      variantIndex: s.variant,
      x: Math.round(xBase + randRange(-7, 7)),
      y: Math.round(randRange(-124, -92)),
      rotation: Math.round((xBase / 60) * 13 + randRange(-5, 5)),
      scale: Number(randRange(0.95, 1.12).toFixed(2)),
      zIndex: z++,
    });
  });

  // 4. Focal blooms in the heart of the bouquet (3 stems)
  const focalSlots = [
    { x: -28, y: -88 },
    { x: 28, y: -86 },
    { x: 0, y: -102 },
  ];
  focalSlots.forEach((slot) => {
    const f = pick(recipe.focal);
    const spec = CATALOG_BY_ID[f.id];
    items.push({
      uid: nextUid(),
      catalogId: f.id,
      variantIndex: f.variant,
      x: Math.round(slot.x + randRange(-6, 6)),
      y: Math.round(slot.y + randRange(-6, 6)),
      rotation: Math.round((slot.x / 50) * 8 + randRange(-5, 5)),
      scale: Number(((spec?.defaultScale ?? 1.12) * randRange(0.98, 1.12)).toFixed(2)),
      zIndex: z++,
    });
  });

  return {
    title: titleObj.name,
    subtitle: titleObj.subtitle,
    theme: titleObj.name,
    items,
    wrapping: pick(recipe.wrappings),
    ribbonColor: pick(recipe.ribbons),
    bowStyle: pick(recipe.bows),
    decorations: { ...pick(recipe.decorations) },
  };
}

/**
 * Create the initial default bouquet matching the studio aesthetic.
 */
export function createInitialBouquet(): BouquetState {
  const items: BouquetItem[] = [
    // Back greenery forms a gentle frame instead of crowding the flower heads.
    { uid: nextUid(), catalogId: 'silver_eucalyptus', variantIndex: 0, x: -72, y: -132, rotation: -22, scale: 1.08, zIndex: 1 },
    { uid: nextUid(), catalogId: 'woodland_fern', variantIndex: 0, x: 70, y: -132, rotation: 21, scale: 1.10, zIndex: 2 },
    { uid: nextUid(), catalogId: 'silver_eucalyptus', variantIndex: 0, x: 0, y: -151, rotation: 2, scale: 1.12, zIndex: 3 },
    // Tall blooms sit behind the focal flowers.
    { uid: nextUid(), catalogId: 'lavender_sprig', variantIndex: 0, x: -38, y: -133, rotation: -10, scale: 1.03, zIndex: 4 },
    { uid: nextUid(), catalogId: 'lavender_sprig', variantIndex: 0, x: 39, y: -130, rotation: 9, scale: 1.03, zIndex: 5 },
    // Supporting blooms create a soft dome.
    { uid: nextUid(), catalogId: 'meadow_daisy', variantIndex: 0, x: -58, y: -103, rotation: -12, scale: 0.98, zIndex: 6 },
    { uid: nextUid(), catalogId: 'spring_tulip', variantIndex: 0, x: 0, y: -116, rotation: 0, scale: 1.04, zIndex: 7 },
    { uid: nextUid(), catalogId: 'meadow_daisy', variantIndex: 0, x: 57, y: -102, rotation: 11, scale: 0.98, zIndex: 8 },
    { uid: nextUid(), catalogId: 'garden_rose', variantIndex: 0, x: -28, y: -91, rotation: -5, scale: 1.13, zIndex: 9 },
    { uid: nextUid(), catalogId: 'garden_rose', variantIndex: 0, x: 27, y: -88, rotation: 5, scale: 1.13, zIndex: 10 },
  { uid: nextUid(), catalogId: 'cherry_blossom', variantIndex: 0, x: 0, y: -99, rotation: 1, scale: 0.92, zIndex: 11 },
  ];

  return {
    id: 'default_bouquet',
    name: 'My Bouquet',
    theme: 'Pastel Garden',
    items,
    wrapping: 'blush',
    ribbonColor: 'rose',
    bowStyle: 'satin',
    decorations: {
      sparkles: true,
      butterflies: false,
      hearts: false,
      extraFoliage: false,
      babysBreath: true,
      stars: false,
    },
    note: '',
    updatedAt: Date.now(),
  };
}
