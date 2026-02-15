import { saveAs } from 'file-saver';
import { useBannerStore } from '@/stores/useBannerStore';
import { BannerConfig, OVERRIDABLE_KEYS, isBannerModified } from '@/types';

interface BannerOverride {
  variantId: string;
  imageOffsetX: number;
  imageOffsetY: number;
  customHighlightColor?: string;
  configOverrides?: Partial<BannerConfig>;
}

interface ExportedConfig {
  version: 2;
  config: BannerConfig;
  bannerOverrides: BannerOverride[];
}

const DETAIL_KEYS = [
  'mainTextFontSize', 'subTextFontSize', 'originPriceFontSize',
  'salePriceFontSize', 'percentageFontSize', 'highlightHeight', 'highlightOffsetY',
] as const;

function computeConfigOverrides(banner: { config: BannerConfig; baseConfig: BannerConfig }): Partial<BannerConfig> | undefined {
  const overrides: Record<string, unknown> = {};
  let hasOverrides = false;

  for (const key of OVERRIDABLE_KEYS) {
    if (banner.config[key] !== banner.baseConfig[key]) {
      overrides[key] = banner.config[key];
      hasOverrides = true;
    }
  }

  for (const key of DETAIL_KEYS) {
    if (banner.config[key] !== banner.baseConfig[key]) {
      overrides[key] = banner.config[key];
      hasOverrides = true;
    }
  }

  return hasOverrides ? (overrides as Partial<BannerConfig>) : undefined;
}

export function exportBannerConfig(): void {
  const state = useBannerStore.getState();

  const bannerOverrides: BannerOverride[] = state.generatedBanners
    .filter((banner) => isBannerModified(banner))
    .map((banner) => ({
      variantId: banner.variant.id,
      imageOffsetX: banner.config.imageOffsetX,
      imageOffsetY: banner.config.imageOffsetY,
      customHighlightColor: banner.customHighlightColor,
      configOverrides: computeConfigOverrides(banner),
    }));

  const { image: _img, collectionImages: _col, ...configWithoutImages } = state.config;
  const exportData: ExportedConfig = {
    version: 2,
    config: { ...configWithoutImages, image: null, collectionImages: [] } as BannerConfig,
    bannerOverrides,
  };

  const blob = new Blob([JSON.stringify(exportData, null, 2)], {
    type: 'application/json',
  });

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
  saveAs(blob, `banner-config-${timestamp}.json`);
}

export function importBannerConfig(file: File): Promise<void> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const raw = JSON.parse(content);

        if (!raw.config || typeof raw.config !== 'object') {
          throw new Error('Invalid config format: missing or invalid config object');
        }
        if (!Array.isArray(raw.bannerOverrides)) {
          throw new Error('Invalid config format: bannerOverrides must be an array');
        }

        const store = useBannerStore.getState();
        store.updateConfig(raw.config);
        store.generate();

        const isV2 = raw.version === 2;

        setTimeout(() => {
          const currentStore = useBannerStore.getState();
          (raw.bannerOverrides as BannerOverride[]).forEach((override) => {
            currentStore.updateBannerImageOffset(
              override.variantId,
              override.imageOffsetX,
              override.imageOffsetY
            );

            if (override.customHighlightColor) {
              currentStore.updateBannerHighlight(override.variantId, override.customHighlightColor);
            }

            if (isV2 && override.configOverrides) {
              currentStore.updateBannerConfig(override.variantId, override.configOverrides);
            }
          });

          resolve();
        }, 600);
      } catch (error) {
        reject(error instanceof Error ? error : new Error('Failed to parse config file'));
      }
    };

    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };

    reader.readAsText(file);
  });
}
