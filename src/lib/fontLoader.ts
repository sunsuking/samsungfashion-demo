type FontOptions = {
  name: string;
  data: ArrayBuffer;
  weight: 400 | 700;
  style: 'normal';
};

let cachedFonts: FontOptions[] | null = null;

const FONT_URLS = {
  regular: 'https://cdn.jsdelivr.net/gh/fonts-archive/NotoSansKR@main/NotoSansKR-Regular.woff2',
  bold: 'https://cdn.jsdelivr.net/gh/fonts-archive/NotoSansKR@main/NotoSansKR-Bold.woff2',
};

async function fetchFont(url: string, weight: 400 | 700): Promise<FontOptions> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch font: ${response.statusText}`);
  }
  const data = await response.arrayBuffer();
  return {
    name: 'Noto Sans KR',
    data,
    weight,
    style: 'normal',
  };
}

export async function loadFonts(): Promise<FontOptions[]> {
  if (cachedFonts) {
    return cachedFonts;
  }

  const [regular, bold] = await Promise.all([
    fetchFont(FONT_URLS.regular, 400),
    fetchFont(FONT_URLS.bold, 700),
  ]);

  cachedFonts = [regular, bold];
  return cachedFonts;
}
