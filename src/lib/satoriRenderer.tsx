import satori, { SatoriOptions } from 'satori';
import { initWasm, Resvg } from '@resvg/resvg-wasm';
import { BannerConfig } from '@/types';
import React from 'react';
import DiscountEmphasis from '@/templates/sns/DiscountEmphasis.satori';
import PriceEmphasis from '@/templates/sns/PriceEmphasis.satori';
import TextEmphasis from '@/templates/sns/TextEmphasis.satori';
import ProductEmphasis from '@/templates/sns/ProductEmphasis.satori';

let wasmInitialized = false;

async function initializeWasm() {
  if (!wasmInitialized) {
    await initWasm(
      fetch('https://unpkg.com/@resvg/resvg-wasm/index_bg.wasm')
    );
    wasmInitialized = true;
  }
}

let cachedFonts: SatoriOptions['fonts'] | null = null;

async function fetchFontBuffer(url: string): Promise<ArrayBuffer> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Font fetch failed: ${res.status} ${res.statusText} for ${url}`);
  }
  const contentType = res.headers.get('content-type') ?? '';
  if (contentType.includes('text/html')) {
    throw new Error(`Font URL returned HTML instead of font data: ${url}`);
  }
  return res.arrayBuffer();
}

async function loadFonts(): Promise<SatoriOptions['fonts']> {
  if (cachedFonts) return cachedFonts;

  const [regular, medium, bold, extraBold] = await Promise.all([
    fetchFontBuffer('/fonts/Pretendard-Regular.woff'),
    fetchFontBuffer('/fonts/Pretendard-Medium.woff'),
    fetchFontBuffer('/fonts/Pretendard-Bold.woff'),
    fetchFontBuffer('/fonts/Pretendard-ExtraBold.woff'),
  ]);

  cachedFonts = [
    { name: 'Pretendard', data: regular, weight: 400, style: 'normal' as const },
    { name: 'Pretendard', data: medium, weight: 500, style: 'normal' as const },
    { name: 'Pretendard', data: bold, weight: 700, style: 'normal' as const },
    { name: 'Pretendard', data: extraBold, weight: 800, style: 'normal' as const },
  ];
  return cachedFonts;
}

export async function generateBannerImage(
  config: BannerConfig,
  variantIndex: number
): Promise<Blob> {
  await initializeWasm();
  const fonts = await loadFonts();

  let template;
  if (config.subType === 'A4') {
    template = React.createElement(ProductEmphasis, { config, variantIndex });
  } else if (config.subType === 'A3') {
    template = React.createElement(TextEmphasis, { config, variantIndex });
  } else if (config.subType === 'A2') {
    template = React.createElement(PriceEmphasis, { config, variantIndex });
  } else {
    template = React.createElement(DiscountEmphasis, { config, variantIndex });
  }

  const svg = await satori(template, {
    width: 1080,
    height: 1080,
    fonts,
  });

  const resvg = new Resvg(svg, {
    fitTo: {
      mode: 'width',
      value: 1080,
    },
  });

  const pngData = resvg.render();
  const pngBuffer = pngData.asPng();

  return new Blob([pngBuffer], { type: 'image/png' });
}
