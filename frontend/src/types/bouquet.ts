export type FlowerCategory = 'Flowers' | 'Foliage' | 'Extras';

export interface FlowerVariant {
  name: string;
  color: string;
  spritePath: string;
}

export interface CatalogItem {
  id: string;
  name: string;
  category: FlowerCategory;
  description: string;
  role: 'focal' | 'secondary' | 'tall' | 'foliage' | 'extra';
  defaultScale: number;
  variants: FlowerVariant[];
}

export interface BouquetItem {
  uid: string;
  catalogId: string;
  variantIndex: number;
  /** X offset relative to bouquet center (in canvas coordinate units, ~ -160..160) */
  x: number;
  /** Y offset relative to bouquet center (in canvas coordinate units, ~ -210..80) */
  y: number;
  /** Rotation in degrees (-180..180) */
  rotation: number;
  /** Scale multiplier (0.5..2.0, where 1.0 = 100%) */
  scale: number;
  /** Stacking order (higher = in front) */
  zIndex: number;
}

export type WrappingStyleId =
  | 'blush'
  | 'kraft'
  | 'lavender'
  | 'cream'
  | 'vintage'
  | 'mint';

export interface WrappingStyle {
  id: WrappingStyleId;
  label: string;
  swatch: string;
  paperMain: string;
  paperInner: string;
  paperFold: string;
  paperShadow: string;
  stroke: string;
}

export type RibbonColorId =
  | 'rose'
  | 'cream'
  | 'sage'
  | 'lavender'
  | 'honey'
  | 'espresso';

export interface RibbonColor {
  id: RibbonColorId;
  label: string;
  main: string;
  dark: string;
  light: string;
}

export type BowStyleId = 'satin' | 'gingham' | 'striped' | 'simple';

export interface DecorationsState {
  sparkles: boolean;
  butterflies: boolean;
  hearts: boolean;
  extraFoliage: boolean;
  babysBreath: boolean;
  stars: boolean;
}

export type MoodId =
  | 'romantic'
  | 'sunny'
  | 'dreamy'
  | 'wildflower'
  | 'midnight';

export interface BouquetState {
  id: string;
  name: string;
  theme: string;
  items: BouquetItem[];
  wrapping: WrappingStyleId;
  ribbonColor: RibbonColorId;
  bowStyle: BowStyleId;
  decorations: DecorationsState;
  note?: string;
  updatedAt: number;
}
