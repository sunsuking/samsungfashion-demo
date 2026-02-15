import { toPng } from 'html-to-image';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { GeneratedBanner } from '@/types';
import { renderBannersForExport } from './exportRenderer';
import { generateBannerImage } from './satoriRenderer';

export async function exportSingleBanner(
  element: HTMLElement,
  filename: string,
  format: 'png' | 'jpeg' = 'png'
): Promise<void> {
  const dataUrl = await toPng(element, {
    quality: 1.0,
    pixelRatio: 2,
    cacheBust: true,
  });

  const response = await fetch(dataUrl);
  const blob = await response.blob();
  saveAs(blob, `${filename}.${format}`);
}

export async function exportSelectedBanners(
  banners: GeneratedBanner[],
  onProgress?: (current: number, total: number) => void
): Promise<void> {
  const selectedBanners = banners.filter((b) => b.selected);

  if (selectedBanners.length === 0) {
    throw new Error('선택된 배너가 없습니다.');
  }

  const zip = new JSZip();

  await renderBannersForExport(
    selectedBanners,
    async (element, banner) => {
      let blob: Blob;

      // Use Satori renderer for A1, A2, A3, A4 variants (all migrated)
      const useSatori = ['A1', 'A2', 'A3', 'A4'].includes(banner.variant.subType);
      if (useSatori) {
        blob = await generateBannerImage(banner.config, banner.variant.variantIndex);
      } else {
        // Use html-to-image for all other banners
        const dataUrl = await toPng(element, {
          quality: 1.0,
          pixelRatio: 2,
          cacheBust: true,
        });

        const response = await fetch(dataUrl);
        blob = await response.blob();
      }

      const folderPath = `sns/${banner.variant.subType}`;
      const date = new Date().toISOString().split('T')[0].replace(/-/g, '');
      const filename = `${banner.config.brand}_${banner.variant.subType}_v${banner.variant.variantIndex}_${banner.variant.size.label}_${date}.png`;

      zip.folder(folderPath)?.file(filename, blob);
    },
    onProgress
  );

  const zipBlob = await zip.generateAsync({ type: 'blob' });
  const date = new Date().toISOString().split('T')[0].replace(/-/g, '');
  saveAs(zipBlob, `SSF_배너_${date}.zip`);
}

export function getEstimatedSize(width: number, height: number): string {
  const pixels = width * height;
  const bytes = pixels * 3.5;

  if (bytes < 1024) return `${bytes.toFixed(0)} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
