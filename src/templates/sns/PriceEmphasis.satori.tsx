import React from 'react';
import { BannerConfig } from '@/types/banner';

interface Props {
  config: BannerConfig;
  variantIndex: number;
}

const formatPrice = (price: string) => {
  const num = parseInt(price);
  if (isNaN(num)) return price;
  return num.toLocaleString('ko-KR');
};

/**
 * A-2. 가격 강조형 배너 템플릿 (1080×1080) - Satori Compatible
 *
 * variantIndex 0: Type1 상품형 – 밝은 배경 + 상품 이미지 + 하이라이트 바
 * variantIndex 1: Type2 화보형 – 풀블리드 이미지 + 다크 텍스트 (NO 하이라이트 바)
 * variantIndex 2: Type3 이미지삽입형 – 밝은 배경 + 라운드 이미지 + 원형 가격 뱃지
 */
const PriceEmphasisSatori: React.FC<Props> = ({ config, variantIndex }) => {
  const imgPos = `${50 + (config.imageOffsetX ?? 0)}% ${50 + (config.imageOffsetY ?? 0)}%`;
  const highlightColor = config.sectionAccentColors?.A2 ?? config.salePriceColor ?? '#CBF13D';

  const DEFAULTS = { main: '#FFFFFF', sub: 'rgba(255,255,255,0.6)', pct: '#CCFF00', sale: '#CCFF00' };
  const isDark = variantIndex === 1;
  const tc = {
    main: config.mainTextColor === DEFAULTS.main ? (isDark ? '#FFFFFF' : '#111111') : config.mainTextColor,
    sub: config.subTextColor === DEFAULTS.sub ? (isDark ? 'rgba(255,255,255,0.7)' : '#242424') : config.subTextColor,
    sale: config.salePriceColor === DEFAULTS.sale ? (isDark ? '#FFFFFF' : '#111111') : config.salePriceColor,
  };

  if (variantIndex === 0) {
    return (
      <div
        style={{
          display: 'flex',
          width: 1080,
          height: 1080,
          position: 'relative',
          backgroundColor: '#ECECEC',
          border: '3px solid #1C1C1C',
          fontFamily: 'Pretendard',
        }}
      >
        {config.image && (
          <img
            src={config.image}
            alt=""
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 1080,
              height: 1080,
              objectFit: 'cover',
              objectPosition: imgPos,
            }}
          />
        )}

        <div
          style={{
            position: 'absolute',
            left: 64,
            top: 57,
            width: 603,
            fontSize: 76,
            fontWeight: 700,
            lineHeight: 1.08,
            color: tc.main,
            whiteSpace: 'pre-wrap',
            fontFamily: 'Pretendard',
          }}
        >
          {config.mainText}
        </div>

        <div
          style={{
            position: 'absolute',
            left: 64,
            top: 248,
            fontSize: 57,
            fontWeight: 500,
            color: tc.sub,
            fontFamily: 'Pretendard',
          }}
        >
          {config.subText}
        </div>

        <div
          style={{
            position: 'absolute',
            left: 64,
            top: 760,
            fontSize: 44,
            fontWeight: 500,
            letterSpacing: -0.6,
            color: config.originPriceColor ?? '#8A8A8A',
            textDecoration: 'line-through',
            fontFamily: 'Pretendard',
          }}
        >
          {formatPrice(config.originPrice)}원
        </div>

        <div
          style={{
            position: 'absolute',
            left: 64,
            top: 935,
            width: 508,
            height: 51,
            backgroundColor: highlightColor,
          }}
        />

        <div
          style={{
            position: 'absolute',
            left: 64,
            top: 845,
            fontSize: 146,
            fontWeight: 800,
            letterSpacing: -2.5,
            lineHeight: 0.98,
            color: tc.sale,
            fontFamily: 'Pretendard',
          }}
        >
          {formatPrice(config.salePrice)}원
        </div>

        <div
          style={{
            position: 'absolute',
            left: 819,
            top: 981,
            fontSize: 51,
            fontWeight: 'normal',
            color: '#A7A7A7',
            fontFamily: 'Pretendard',
          }}
        >
          SSF SHOP
        </div>
      </div>
    );
  }

  if (variantIndex === 1) {
    return (
      <div
        style={{
          display: 'flex',
          width: 1080,
          height: 1080,
          position: 'relative',
          backgroundColor: '#C4B39B',
          fontFamily: 'Pretendard',
        }}
      >
        {config.image && (
          <img
            src={config.image}
            alt=""
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 1080,
              height: 1080,
              objectFit: 'cover',
              objectPosition: imgPos,
            }}
          />
        )}

        <div
          style={{
            position: 'absolute',
            left: 64,
            top: 57,
            width: 603,
            fontSize: 76,
            fontWeight: 700,
            lineHeight: 1.08,
            color: tc.main,
            whiteSpace: 'pre-wrap',
            fontFamily: 'Pretendard',
          }}
        >
          {config.mainText}
        </div>

        <div
          style={{
            position: 'absolute',
            left: 64,
            top: 248,
            fontSize: 57,
            fontWeight: 500,
            color: tc.sub,
            fontFamily: 'Pretendard',
          }}
        >
          {config.subText}
        </div>

        <div
          style={{
            position: 'absolute',
            left: 64,
            top: 760,
            fontSize: 44,
            fontWeight: 500,
            letterSpacing: -0.6,
            color: config.originPriceColor ?? '#8A8A8A',
            textDecoration: 'line-through',
            fontFamily: 'Pretendard',
          }}
        >
          {formatPrice(config.originPrice)}원
        </div>

        <div
          style={{
            position: 'absolute',
            left: 64,
            top: 845,
            fontSize: 146,
            fontWeight: 800,
            letterSpacing: -2.5,
            lineHeight: 0.98,
            color: tc.sale,
            fontFamily: 'Pretendard',
          }}
        >
          {formatPrice(config.salePrice)}원
        </div>

        <div
          style={{
            position: 'absolute',
            left: 819,
            top: 981,
            fontSize: 51,
            fontWeight: 'normal',
            color: '#A7A7A7',
            fontFamily: 'Pretendard',
          }}
        >
          SSF SHOP
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'flex',
        width: 1080,
        height: 1080,
        position: 'relative',
        backgroundColor: '#ECECEC',
        border: '3px solid #1C1C1C',
        fontFamily: 'Pretendard',
      }}
    >
      {config.image && (
        <div
          style={{
            display: 'flex',
            position: 'absolute',
            left: 286,
            top: 273,
            width: 870,
            height: 877,
            overflow: 'hidden',
            borderTopLeftRadius: 438,
          }}
        >
          <img
            src={config.image}
            alt=""
            style={{
              width: 870,
              height: 877,
              objectFit: 'cover',
              objectPosition: imgPos,
            }}
          />
        </div>
      )}

      <div
        style={{
          position: 'absolute',
          left: 64,
          top: 57,
          width: 953,
          fontSize: 76,
          fontWeight: 700,
          lineHeight: 1.08,
          letterSpacing: -0.6,
          textAlign: 'center',
          color: config.mainTextColor !== '#FFFFFF' ? config.mainTextColor : '#111111',
          whiteSpace: 'pre-wrap',
          fontFamily: 'Pretendard',
        }}
      >
        {config.mainText}
      </div>

      <div
        style={{
          position: 'absolute',
          left: 64,
          top: 248,
          width: 953,
          fontSize: 57,
          fontWeight: 500,
          letterSpacing: -0.3,
          textAlign: 'center',
          color: config.subTextColor !== 'rgba(255,255,255,0.6)' ? config.subTextColor : '#242424',
          fontFamily: 'Pretendard',
        }}
      >
        {config.subText}
      </div>

      <div
        style={{
          position: 'absolute',
          left: 64,
          top: 555,
          width: 388,
          height: 388,
          borderRadius: 194,
          backgroundColor: '#F7F7F7',
          border: '3px solid #C9C9C9',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            fontSize: 41,
            fontWeight: 500,
            color: config.originPriceColor ?? '#8A8A8A',
            textDecoration: 'line-through',
            marginBottom: 22,
            fontFamily: 'Pretendard',
          }}
        >
          {formatPrice(config.originPrice)}원
        </div>
        <div
          style={{
            fontSize: 57,
            fontWeight: 800,
            letterSpacing: -1.3,
            lineHeight: 0.98,
            color: tc.sale,
            fontFamily: 'Pretendard',
          }}
        >
          {formatPrice(config.salePrice)}원
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: 819,
          top: 981,
          fontSize: 51,
          fontWeight: 'normal',
          color: '#A7A7A7',
          fontFamily: 'Pretendard',
        }}
      >
        SSF SHOP
      </div>
    </div>
  );
};

export default PriceEmphasisSatori;
