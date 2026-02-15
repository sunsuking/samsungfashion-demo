import ReactDOM from 'react-dom/client';
import { GeneratedBanner } from '@/types';
import BannerRenderer from '@/components/matrix/BannerRenderer';

export async function renderBannerToElement(
  banner: GeneratedBanner
): Promise<{ element: HTMLElement; cleanup: () => void }> {
  return new Promise((resolve) => {
    const container = document.createElement('div');
    container.style.position = 'absolute';
    container.style.left = '-9999px';
    container.style.top = '-9999px';
    document.body.appendChild(container);

    const wrapper = document.createElement('div');
    wrapper.style.width = `${banner.variant.size.width}px`;
    wrapper.style.height = `${banner.variant.size.height}px`;
    container.appendChild(wrapper);

    const root = ReactDOM.createRoot(wrapper);
    root.render(
      <BannerRenderer variant={banner.variant} config={banner.config} />
    );

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        resolve({
          element: wrapper,
          cleanup: () => {
            root.unmount();
            document.body.removeChild(container);
          },
        });
      });
    });
  });
}

export async function renderBannersForExport(
  banners: GeneratedBanner[],
  onEachBanner: (element: HTMLElement, banner: GeneratedBanner) => Promise<void>,
  onProgress?: (current: number, total: number) => void
): Promise<void> {
  for (let i = 0; i < banners.length; i++) {
    const banner = banners[i];

    if (onProgress) {
      onProgress(i + 1, banners.length);
    }

    const { element, cleanup } = await renderBannerToElement(banner);

    try {
      await onEachBanner(element, banner);
    } finally {
      cleanup();
    }

    await new Promise((resolve) => setTimeout(resolve, 50));
  }
}
