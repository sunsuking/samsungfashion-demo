import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { BannerConfig, GeneratedBanner } from '@/types';
import { DEFAULT_CONFIG, ALL_BANNER_VARIANTS } from '@/lib/constants';

interface BannerStore {
  config: BannerConfig;
  generatedBanners: GeneratedBanner[];
  isGenerating: boolean;
  selectedCount: number;
  updateConfig: (partial: Partial<BannerConfig>) => void;
  setImage: (dataUrl: string | null) => void;
  addCollectionImage: (dataUrl: string) => void;
  removeCollectionImage: (index: number) => void;
  generate: () => void;
  toggleBannerSelection: (id: string) => void;
  selectAll: () => void;
  deselectAll: () => void;
  updateBannerImageOffset: (id: string, x: number, y: number) => void;
  updateBannerHighlight: (id: string, color: string) => void;
  updateBannerConfig: (id: string, partial: Partial<BannerConfig>) => void;
  resetBannerConfig: (id: string) => void;
  reset: () => void;
}

export const useBannerStore = create<BannerStore>()(
  persist(
    (set, get) => ({
      config: DEFAULT_CONFIG,
      generatedBanners: [],
      isGenerating: false,
      selectedCount: 0,

      updateConfig: (partial) =>
        set((state) => ({
          config: { ...state.config, ...partial },
        })),

      setImage: (dataUrl) =>
        set((state) => ({
          config: { ...state.config, image: dataUrl },
        })),

      addCollectionImage: (dataUrl) =>
        set((state) => ({
          config: {
            ...state.config,
            collectionImages: [...state.config.collectionImages, dataUrl],
          },
        })),

      removeCollectionImage: (index) =>
        set((state) => ({
          config: {
            ...state.config,
            collectionImages: state.config.collectionImages.filter((_, i) => i !== index),
          },
        })),

      generate: () => {
        set({ isGenerating: true });

        setTimeout(() => {
          const currentConfig = get().config;
          const banners: GeneratedBanner[] = ALL_BANNER_VARIANTS.map((variant) => {
            const bannerConfig = { ...currentConfig, imageOffsetX: 0, imageOffsetY: 0 };
            const sectionColor = currentConfig.sectionAccentColors[variant.subType] || '#CCFF00';

            switch (variant.subType) {
              case 'A1':
                bannerConfig.percentageColor = sectionColor;
                break;
              case 'A2':
                bannerConfig.salePriceColor = sectionColor;
                break;
              case 'A3':
                bannerConfig.mainTextColor = sectionColor;
                break;
              case 'A4':
                bannerConfig.percentageColor = sectionColor;
                bannerConfig.salePriceColor = sectionColor;
                break;
            }

            return {
              variant,
              config: bannerConfig,
              baseConfig: { ...bannerConfig },
              selected: false,
              thumbnailUrl: undefined,
              customHighlightColor: undefined,
            };
          });

          set({
            generatedBanners: banners,
            isGenerating: false,
            selectedCount: 0,
          });
        }, 500);
      },

      toggleBannerSelection: (id) =>
        set((state) => {
          const banners = state.generatedBanners.map((banner) =>
            banner.variant.id === id
              ? { ...banner, selected: !banner.selected }
              : banner
          );
          const selectedCount = banners.filter((b) => b.selected).length;
          return { generatedBanners: banners, selectedCount };
        }),

      selectAll: () =>
        set((state) => ({
          generatedBanners: state.generatedBanners.map((banner) => ({
            ...banner,
            selected: true,
          })),
          selectedCount: state.generatedBanners.length,
        })),

      deselectAll: () =>
        set((state) => ({
          generatedBanners: state.generatedBanners.map((banner) => ({
            ...banner,
            selected: false,
          })),
          selectedCount: 0,
        })),

      updateBannerImageOffset: (id, x, y) =>
        set((state) => ({
          generatedBanners: state.generatedBanners.map((banner) =>
            banner.variant.id === id
              ? { ...banner, config: { ...banner.config, imageOffsetX: x, imageOffsetY: y } }
              : banner
          ),
        })),

      updateBannerHighlight: (id, color) =>
        set((state) => ({
          generatedBanners: state.generatedBanners.map((banner) => {
            if (banner.variant.id !== id) return banner;
            const subType = banner.variant.subType;
            const updatedConfig = {
              ...banner.config,
              sectionAccentColors: { ...banner.config.sectionAccentColors, [subType]: color },
              percentageColor: subType === 'A1' || subType === 'A4' ? color : banner.config.percentageColor,
              salePriceColor: subType === 'A2' || subType === 'A4' ? color : banner.config.salePriceColor,
              mainTextColor: subType === 'A3' ? color : banner.config.mainTextColor,
            };
            return { ...banner, customHighlightColor: color, config: updatedConfig };
          }),
        })),

      updateBannerConfig: (id, partial) =>
        set((state) => ({
          generatedBanners: state.generatedBanners.map((banner) =>
            banner.variant.id === id
              ? { ...banner, config: { ...banner.config, ...partial } }
              : banner
          ),
        })),

      resetBannerConfig: (id) =>
        set((state) => ({
          generatedBanners: state.generatedBanners.map((banner) =>
            banner.variant.id === id
              ? { ...banner, config: { ...banner.baseConfig }, customHighlightColor: undefined }
              : banner
          ),
        })),

      reset: () =>
        set({
          config: DEFAULT_CONFIG,
          generatedBanners: [],
          isGenerating: false,
          selectedCount: 0,
        }),
    }),
    {
      name: 'banner-store',
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({
        config: { ...state.config, image: null, collectionImages: [] },
        generatedBanners: state.generatedBanners.map((b) => ({
          ...b,
          config: { ...b.config, image: null, collectionImages: [] },
          baseConfig: { ...b.baseConfig, image: null, collectionImages: [] },
        })),
        selectedCount: state.selectedCount,
      }),
    }
  )
);
