export type BannerCategory = 'sns';

export interface BannerSize {
  width: number;
  height: number;
  label: string;
  code: string;
}

export interface CharLimits {
  brandNameKr?: string;
  brandNameEn: string;
  mainTextKr: string;
  mainTextEn: string;
  subTextKr: string;
  subTextEn: string;
}

export interface BannerVariant {
  id: string;
  name: string;
  category: BannerCategory;
  subType: string;
  size: BannerSize;
  variantIndex: number;
  variantName: string;
  typeLabel: string;
  charLimits: CharLimits;
}

export interface BannerConfig {
  image: string | null;
  brand: string;
  mainText: string;
  subText: string;
  percentage: string;
  originPrice: string;
  salePrice: string;
  collectionImages: string[];
  backgroundColor: string;
  textColor: string;
  mainTextColor: string;
  subTextColor: string;
  sectionAccentColors: Record<string, string>;
  percentageColor: string;
  originPriceColor: string;
  salePriceColor: string;
  outline: boolean;
  outlineColor: string;
  imageOffsetX: number;
  imageOffsetY: number;
  subType: string;

  // Detail styling overrides (optional per-banner fine-tuning)
  mainTextFontSize?: number;
  subTextFontSize?: number;
  originPriceFontSize?: number;
  salePriceFontSize?: number;
  percentageFontSize?: number;
  highlightHeight?: number;
  highlightOffsetY?: number;
}

export interface GeneratedBanner {
  variant: BannerVariant;
  config: BannerConfig;
  /** Snapshot of the config at generation time, used to detect per-banner modifications */
  baseConfig: BannerConfig;
  selected: boolean;
  thumbnailUrl?: string;
  customHighlightColor?: string;
}

export const OVERRIDABLE_KEYS = [
  'mainText', 'subText', 'brand', 'percentage', 'originPrice', 'salePrice',
  'backgroundColor', 'mainTextColor', 'subTextColor',
  'percentageColor', 'originPriceColor', 'salePriceColor',
  'imageOffsetX', 'imageOffsetY',
] as const;

export type OverridableKey = (typeof OVERRIDABLE_KEYS)[number];

export function isBannerModified(banner: GeneratedBanner): boolean {
  if (banner.customHighlightColor !== undefined) return true;
  for (const key of OVERRIDABLE_KEYS) {
    if (banner.config[key] !== banner.baseConfig[key]) return true;
  }
  return false;
}
