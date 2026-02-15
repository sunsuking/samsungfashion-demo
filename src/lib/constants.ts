import { BrandInfo, BannerVariant, BannerConfig, CharLimits } from '@/types';

export const BRANDS: BrandInfo[] = [
  { code: 'BP', name: '빈폴', nameEn: 'BEANPOLE', mainColor: '#006141', subColor: '#004d33', textColor: '#FFFFFF', category: 'premium' },
  { code: 'BPA', name: '빈폴 액세서리', nameEn: 'BEANPOLE ACCESSORY', mainColor: '#006141', subColor: '#004d33', textColor: '#FFFFFF', category: 'accessory' },
  { code: 'BPL', name: '빈폴 레이디스', nameEn: 'BEANPOLE LADIES', mainColor: '#B5838D', subColor: '#9a6d77', textColor: '#FFFFFF', category: 'ladies' },
  { code: 'GH', name: '구호', nameEn: 'KUHO', mainColor: '#000000', subColor: '#1a1a1a', textColor: '#FFFFFF', category: 'premium' },
  { code: 'GHP', name: '구호플러스', nameEn: 'KUHO PLUS', mainColor: '#333333', subColor: '#4d4d4d', textColor: '#FFFFFF', category: 'plus' },
  { code: 'EL', name: '에잇세컨즈', nameEn: '8SECONDS', mainColor: '#FF4444', subColor: '#cc3636', textColor: '#FFFFFF', category: 'casual' },
  { code: 'GA', name: '갤럭시', nameEn: 'GALAXY', mainColor: '#1A1A2E', subColor: '#0f0f17', textColor: '#FFFFFF', category: 'modern' },
  { code: 'RS', name: '르베이지', nameEn: 'LEVAGE', mainColor: '#C9B99A', subColor: '#b5a587', textColor: '#333333', category: 'elegant' },
  { code: 'EM', name: '엠비오', nameEn: 'MVIO', mainColor: '#2D3436', subColor: '#1e2122', textColor: '#FFFFFF', category: 'contemporary' },
  { code: 'SSF', name: 'SSF SHOP', nameEn: 'SSF SHOP', mainColor: '#000000', subColor: '#1a1a1a', textColor: '#FFFFFF', category: 'multi' },
];

export const SNS_SECTIONS = [
  {
    code: 'A1',
    name: '할인율 강조형',
    sectionNumber: 1,
    variants: [
      { index: 1, typeLabel: 'type1_상품형' },
      { index: 2, typeLabel: 'type_2_화보이미지형' },
      { index: 3, typeLabel: 'type_3_이미지삽입형_1' },
      { index: 4, typeLabel: 'type_3_이미지삽입형_2' },
      { index: 5, typeLabel: 'type_3_이미지삽입형_3' },
    ],
    charLimits: {
      brandNameEn: '영문 17자',
      mainTextKr: '한글 18자',
      mainTextEn: '영문 22자',
      subTextKr: '한글 13자',
      subTextEn: '영문 16자',
    } as CharLimits,
  },
  {
    code: 'A2',
    name: '가격 강조형',
    sectionNumber: 2,
    variants: [
      { index: 1, typeLabel: 'type1_상품형' },
      { index: 2, typeLabel: 'type2_화보형' },
      { index: 3, typeLabel: 'type3_이미지삽입형' },
    ],
    charLimits: {
      brandNameEn: '영문 17자',
      mainTextKr: '한글 18자',
      mainTextEn: '영문 22자',
      subTextKr: '한글 13자',
      subTextEn: '영문 16자',
    } as CharLimits,
  },
  {
    code: 'A3',
    name: '문구 강조형',
    sectionNumber: 3,
    variants: [
      { index: 1, typeLabel: 'type1_상품형' },
      { index: 2, typeLabel: 'type 2 화보_2' },
      { index: 3, typeLabel: 'type_3_이미지삽입형_1' },
      { index: 4, typeLabel: 'type_3_이미지삽입형_2' },
      { index: 5, typeLabel: 'type_3_이미지삽입형_3' },
    ],
    charLimits: {
      brandNameEn: '영문 30자',
      mainTextKr: '한글 24자',
      mainTextEn: '영문 32자',
      subTextKr: '한글 22자',
      subTextEn: '영문 28자',
    } as CharLimits,
  },
  {
    code: 'A4',
    name: '제품 컬렉션형',
    sectionNumber: 4,
    variants: [
      { index: 1, typeLabel: 'type1_상품형' },
      { index: 2, typeLabel: 'type2_화보형' },
      { index: 3, typeLabel: 'type3_이미지삽입형' },
    ],
    charLimits: {
      brandNameEn: '영문 17자',
      mainTextKr: '한글 18자',
      mainTextEn: '영문 22자',
      subTextKr: '한글 13자',
      subTextEn: '영문 16자',
    } as CharLimits,
  },
];

export const ALL_BANNER_VARIANTS: BannerVariant[] = (() => {
  const variants: BannerVariant[] = [];

  SNS_SECTIONS.forEach((section) => {
    section.variants.forEach((v) => {
      variants.push({
        id: `sns-${section.code}-v${v.index}`,
        name: `${section.sectionNumber}.${section.name} - ${v.typeLabel}`,
        category: 'sns',
        subType: section.code,
        size: { width: 1080, height: 1080, label: '1080x1080', code: section.code },
        variantIndex: v.index,
        variantName: v.typeLabel,
        typeLabel: v.typeLabel,
        charLimits: section.charLimits,
      });
    });
  });

  return variants;
})();

export const PRESET_COLORS = [
  '#FFFFFF', '#000000', '#1A1A1A', '#333333', '#666666',
  '#CCFF00', '#FF0000', '#FF4444', '#FF8400', '#FFD700',
  '#7B3FF2', '#0066FF', '#00D9FF', '#00FF88', '#006141',
  '#B5838D', '#C9B99A', '#F5F5F5',
];

export const DEFAULT_CONFIG: BannerConfig = {
  image: null,
  brand: 'SSF',
  mainText: '23 SPRING\nCOLLECTION',
  subText: '단 2일간의 혜택',
  percentage: '30',
  originPrice: '199900',
  salePrice: '79000',
  collectionImages: [],
  backgroundColor: '#000000',
  textColor: '#FFFFFF',
  mainTextColor: '#FFFFFF',
  subTextColor: 'rgba(255,255,255,0.6)',
  sectionAccentColors: {
    A1: '#CCFF00',
    A2: '#FF8400',
    A3: '#00D9FF',
    A4: '#FFD700',
  },
  percentageColor: '#CCFF00',
  originPriceColor: '#999999',
  salePriceColor: '#CCFF00',
  outline: false,
  outlineColor: '#000000',
  imageOffsetX: 0,
  imageOffsetY: 0,
  subType: 'discount-emphasis',
};
