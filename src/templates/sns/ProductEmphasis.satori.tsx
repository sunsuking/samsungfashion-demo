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

const HERO_HEIGHT = 724;
const THUMB_HEIGHT = 356;
const DIVIDER_Y = 718;
const DIVIDER_HEIGHT = 6;

const CollectionGrid: React.FC<{ images: string[] }> = ({ images }) => {
  const cellWidths = [359, 362, 359];
  const cellPositions = [0, 359, 721];
  const separatorPositions = [356, 718];
  const padding = 19;

  return (
    <>
      {Array.from({ length: 3 }).map((_, i) => {
        const img = images[i];
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: cellPositions[i],
              top: HERO_HEIGHT,
              width: cellWidths[i],
              height: THUMB_HEIGHT,
              backgroundColor: '#DCDCDC',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: padding,
            }}
          >
            {img && (
              <img
                src={img}
                alt=""
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            )}
          </div>
        );
      })}

      {separatorPositions.map((x, i) => (
        <div
          key={`sep-${i}`}
          style={{
            position: 'absolute',
            left: x,
            top: HERO_HEIGHT,
            width: 6,
            height: THUMB_HEIGHT,
            backgroundColor: '#FFFFFF',
          }}
        />
      ))}

      <div
        style={{
          position: 'absolute',
          left: 0,
          top: DIVIDER_Y,
          width: 1080,
          height: DIVIDER_HEIGHT,
          backgroundColor: '#FFFFFF',
        }}
      />
    </>
  );
};

const ProductEmphasisSatori: React.FC<Props> = ({ config, variantIndex }) => {
  const DEFAULTS = { main: '#FFFFFF', sub: 'rgba(255,255,255,0.6)', pct: '#CCFF00', sale: '#CCFF00' };
  const isDark = variantIndex === 1;
  const tc = {
    main: config.mainTextColor === DEFAULTS.main ? (isDark ? '#FFFFFF' : '#111111') : config.mainTextColor,
    sub: config.subTextColor === DEFAULTS.sub ? (isDark ? 'rgba(255,255,255,0.7)' : '#2B2B2B') : config.subTextColor,
    pct: config.percentageColor === DEFAULTS.pct ? (isDark ? '#FFFFFF' : '#111111') : config.percentageColor,
    sale: config.salePriceColor === DEFAULTS.sale ? (isDark ? '#FFFFFF' : '#111111') : config.salePriceColor,
  };

  const base: React.CSSProperties = {
    width: 1080,
    height: 1080,
    position: 'relative',
    overflow: 'hidden',
    fontFamily: 'Pretendard',
  };

  const cols = config.collectionImages || [];
  const imgPos = `${50 + (config.imageOffsetX ?? 0)}% ${50 + (config.imageOffsetY ?? 0)}%`;

  if (variantIndex === 0) {
    const hero = cols[0] || null;
    const thumbs = cols.slice(1, 4);

    return (
      <div
        style={{
          ...base,
          backgroundColor: '#EDEDED',
          border: '1px solid #1C1C1C',
        }}
      >
        <div
          style={{
            display: 'flex',
            position: 'absolute',
            left: 0,
            top: 0,
            width: 1080,
            height: HERO_HEIGHT,
            overflow: 'hidden',
          }}
        >
          {hero && (
            <div
              style={{
                position: 'absolute',
                left: 470,
                top: 0,
                width: 610,
                height: HERO_HEIGHT,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <img
                src={hero}
                alt=""
                style={{
                  maxWidth: '100%',
                  maxHeight: '100%',
                  objectFit: 'contain',
                }}
              />
            </div>
          )}

          <div
            style={{
              position: 'absolute',
              left: 64,
              top: 70,
              fontSize: 48,
              fontWeight: 500,
              color: '#B8B8B8',
              letterSpacing: '0.15em',
              fontFamily: 'Pretendard',
            }}
          >
            SSF SHOP
          </div>

          <div
            style={{
              position: 'absolute',
              left: 64,
              top: 152,
              width: 540,
              fontSize: 70,
              fontWeight: 700,
              lineHeight: 1.1,
              color: tc.main,
              whiteSpace: 'pre-line',
              wordBreak: 'keep-all',
              fontFamily: 'Pretendard',
            }}
          >
            {config.mainText}
          </div>

          <div
            style={{
              position: 'absolute',
              left: 64,
              top: 330,
              fontSize: 48,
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
              left: 57,
              top: 489,
              fontSize: 210,
              fontWeight: 800,
              lineHeight: 0.9,
                color: tc.pct,
              fontFamily: 'Pretendard',
            }}
          >
            {config.percentage}
          </div>

          <div
            style={{
              position: 'absolute',
              left: 295,
              top: 524,
              width: 152,
              height: 57,
              backgroundColor: '#111111',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span
              style={{
                fontSize: 35,
                fontWeight: 700,
                color: '#FFFFFF',
                letterSpacing: '0.03em',
                fontFamily: 'Pretendard',
              }}
            >
              UP TO
            </span>
          </div>

          <div
            style={{
              position: 'absolute',
              left: 308,
              top: 578,
              fontSize: 159,
              fontWeight: 800,
              lineHeight: 0.9,
                color: tc.pct,
              fontFamily: 'Pretendard',
            }}
          >
            %
          </div>
        </div>

        <CollectionGrid images={thumbs} />
      </div>
    );
  }

  if (variantIndex === 1) {
    const thumbs = cols.slice(0, 3);
    const highlightColor = config.sectionAccentColors?.A4 ?? '#CBF13D';

    return (
      <div
        style={{
          ...base,
          backgroundColor: '#D4D8DF',
          border: '1px solid #1C1C1C',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: 1080,
            height: HERO_HEIGHT,
            overflow: 'hidden',
          }}
        >
          {config.image && (
            <img
              src={config.image}
              alt=""
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: imgPos,
              }}
            />
          )}

          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 1080,
              height: HERO_HEIGHT,
              backgroundColor: 'rgba(0, 0, 0, 0.2)',
            }}
          />

          <div
            style={{
              position: 'absolute',
              left: 64,
              top: 70,
              fontSize: 48,
              fontWeight: 500,
              color: '#E4E4E4',
              letterSpacing: '0.15em',
              zIndex: 1,
              fontFamily: 'Pretendard',
            }}
          >
            SSF SHOP
          </div>

          <div
            style={{
              position: 'absolute',
              left: 64,
              top: 153,
              width: 540,
              fontSize: 70,
              fontWeight: 700,
              lineHeight: 1.1,
              color: tc.main,
              whiteSpace: 'pre-line',
              wordBreak: 'keep-all',
              zIndex: 1,
              fontFamily: 'Pretendard',
            }}
          >
            {config.mainText}
          </div>

          <div
            style={{
              position: 'absolute',
              left: 64,
              top: 330,
              fontSize: 48,
              fontWeight: 500,
              color: tc.sub,
              zIndex: 1,
              fontFamily: 'Pretendard',
            }}
          >
            {config.subText}
          </div>

          <div
            style={{
              position: 'absolute',
              left: 51,
              top: 489,
              display: 'flex',
              alignItems: 'baseline',
              zIndex: 2,
            }}
          >
            <div
              style={{
                fontSize: 83,
                fontWeight: 700,
                color: tc.pct,
                fontFamily: 'Pretendard',
                lineHeight: 1,
              }}
            >
              ~
            </div>
            <div
              style={{
                fontSize: 216,
                fontWeight: 800,
                color: tc.pct,
                fontFamily: 'Pretendard',
                letterSpacing: -1.9,
                lineHeight: 1,
              }}
            >
              {config.percentage}
            </div>
            <div
              style={{
                fontSize: 95,
                fontWeight: 800,
                color: tc.pct,
                fontFamily: 'Pretendard',
                lineHeight: 1,
              }}
            >
              %
            </div>
          </div>

          <div
            style={{
              position: 'absolute',
              left: 64,
              top: 625,
              width: 407,
              height: 48,
              backgroundColor: highlightColor,
              zIndex: 1,
            }}
          />
        </div>

        <CollectionGrid images={thumbs} />
      </div>
    );
  }

  const thumbs = cols.slice(0, 3);

  return (
    <div
      style={{
        ...base,
        backgroundColor: '#EEF2F8',
        border: '1px solid #1C1C1C',
      }}
    >
      <div
        style={{
          display: 'flex',
          position: 'absolute',
          left: 0,
          top: 0,
          width: 1080,
          height: HERO_HEIGHT,
          overflow: 'hidden',
        }}
      >
        {config.image && (
          <div
            style={{
              position: 'absolute',
              left: 476,
              top: 0,
              width: 603,
              height: HERO_HEIGHT,
              overflow: 'hidden',
            }}
          >
            <img
              src={config.image}
              alt=""
              style={{
                width: '100%',
                height: '100%',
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
            top: 70,
            fontSize: 48,
            fontWeight: 500,
            color: '#B8B8B8',
            letterSpacing: '0.15em',
            fontFamily: 'Pretendard',
          }}
        >
          SSF SHOP
        </div>

        <div
          style={{
            position: 'absolute',
            left: 64,
            top: 153,
            width: 540,
            fontSize: 70,
            fontWeight: 700,
            lineHeight: 1.1,
            color: tc.main,
            whiteSpace: 'pre-line',
            wordBreak: 'keep-all',
            fontFamily: 'Pretendard',
          }}
        >
          {config.mainText}
        </div>

        <div
          style={{
            position: 'absolute',
            left: 64,
            top: 330,
            fontSize: 48,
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
            top: 476,
            fontSize: 51,
            fontWeight: 500,
            color: '#8B8B8B',
            fontFamily: 'Pretendard',
          }}
        >
          {formatPrice(config.originPrice)}원
        </div>

        <div
          style={{
            position: 'absolute',
            left: 64,
            top: 508,
            width: 241,
            height: 6,
            backgroundColor: '#8B8B8B',
          }}
        />

        <div
          style={{
            position: 'absolute',
            left: 64,
            top: 540,
            fontSize: 146,
            fontWeight: 800,
            lineHeight: 0.9,
            color: '#111111',
            fontFamily: 'Pretendard',
          }}
        >
          {formatPrice(config.salePrice)}원
        </div>
      </div>

      <CollectionGrid images={thumbs} />
    </div>
  );
};

export default ProductEmphasisSatori;
