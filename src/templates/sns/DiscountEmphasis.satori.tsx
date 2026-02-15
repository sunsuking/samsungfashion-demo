import React from "react";
import { BannerConfig } from "@/types/banner";

interface Props {
  config: BannerConfig;
  variantIndex: number;
}

/**
 * A-1. 할인율 강조형 배너 템플릿 (1080×1080) - Satori Compatible
 *
 * variantIndex 0: Type1 상품형 – 밝은 배경 + 상품 이미지 fullbleed
 * variantIndex 1: Type2 화보형 – 풀블리드 이미지 배경
 * variantIndex 2: Type3 이미지삽입형_1 – 흰 배경 + 좌상단 라운드 이미지
 * variantIndex 3: Type3 이미지삽입형_2 – 흰 배경 + 사각 이미지
 * variantIndex 4: Type3 이미지삽입형_3 – 흰 배경 + 돔(아치)형 이미지
 */
const DiscountEmphasisSatori: React.FC<Props> = ({ config, variantIndex }) => {
  // 하이라이트 바 색상 (accent color — NOT used for text)
  const highlightColor =
    config.sectionAccentColors?.A1 ?? config.percentageColor ?? "#CBF13D";

  // 이미지 objectPosition
  const imgPos = `${50 + (config.imageOffsetX ?? 0)}% ${50 + (config.imageOffsetY ?? 0)}%`;

  // ── 텍스트 색상 해석: global default → variant-aware black/white ──
  const DEFAULTS = { main: '#FFFFFF', sub: 'rgba(255,255,255,0.6)', pct: '#CCFF00', sale: '#CCFF00' };
  const isDark = variantIndex === 1;
  const tc = {
    main: config.mainTextColor === DEFAULTS.main ? (isDark ? '#FFFFFF' : '#111111') : config.mainTextColor,
    sub: config.subTextColor === DEFAULTS.sub ? (isDark ? 'rgba(255,255,255,0.7)' : '#242424') : config.subTextColor,
    pct: config.percentageColor === DEFAULTS.pct ? (isDark ? '#FFFFFF' : '#111111') : config.percentageColor,
  };

  // ════════════════════════════════════════════════════════════
  // Type1: 상품형 (variantIndex 0)
  // ════════════════════════════════════════════════════════════
  if (variantIndex === 0) {
    const bgColor = (() => {
      const bg = config.backgroundColor;
      if (bg === "#000000" || bg === "#1A1A1A" || bg === "#1a1a1a")
        return "#ECECEC";
      return bg;
    })();

    return (
      <div
        style={{
          display: "flex",
          width: 1080,
          height: 1080,
          position: "relative",
          backgroundColor: bgColor,
          fontFamily: "Pretendard",
        }}
      >
        <div
          style={{
            display: "flex",
            position: "absolute",
            left: -70,
            top: -25,
            width: 1232,
            height: 1112,
            zIndex: 0,
          }}
        >
          {config.image && (
            <img
              src={config.image}
              alt=""
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: imgPos,
              }}
            />
          )}
        </div>

        {/* 메인 텍스트 */}
        <div
          style={{
            position: "absolute",
            left: 64,
            top: 76,
            maxWidth: 667,
            fontSize: 89,
            fontWeight: 700,
            lineHeight: 1.03,
            color: tc.main,
            whiteSpace: "pre-wrap",
            fontFamily: "Pretendard",
            zIndex: 1,
          }}
        >
          {config.mainText}
        </div>

        <div
          style={{
            position: "absolute",
            left: 64,
            top: 286,
            fontSize: 57,
            fontWeight: 500,
            color: tc.sub,
            fontFamily: "Pretendard",
            zIndex: 1,
          }}
        >
          {config.subText}
        </div>

      <div
        style={{
          position: "absolute",
          left: 51,
          top: 794,
          display: "flex",
          alignItems: "baseline",
          zIndex: 2,
        }}
      >
        <div
          style={{
            fontSize: 83,
            fontWeight: 700,
            color: tc.pct,
            fontFamily: "Pretendard",
            lineHeight: 1,
          }}
        >
          ~
        </div>
        <div
          style={{
            fontSize: 194,
            fontWeight: 800,
            color: tc.pct,
            fontFamily: "Pretendard",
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
            fontFamily: "Pretendard",
            lineHeight: 1,
          }}
        >
          %
        </div>
      </div>

        <div
          style={{
            position: "absolute",
            left: 64,
            top: 925,
            width: 407,
            height: 64,
            backgroundColor: highlightColor,
            zIndex: 1,
          }}
        />

        <div
          style={{
            position: "absolute",
            left: 813,
            top: 978,
            fontSize: 44,
            fontWeight: "normal",
            color: "#A6A6A6",
            fontFamily: "Pretendard",
            zIndex: 1,
          }}
        >
          SSF SHOP
        </div>
      </div>
    );
  }

  if (variantIndex === 1) {
    const bgColor = (() => {
      const bg = config.backgroundColor;
      if (bg === "#000000" || bg === "#1A1A1A" || bg === "#1a1a1a")
        return "#D9D0C4";
      return bg;
    })();

    return (
      <div
        style={{
          display: "flex",
          width: 1080,
          height: 1080,
          position: "relative",
          backgroundColor: bgColor,
          fontFamily: "Pretendard",
        }}
      >
        <div
          style={{
            display: "flex",
            position: "absolute",
            left: -121,
            top: -19,
            width: 1366,
            height: 1143,
            zIndex: 0,
          }}
        >
          {config.image && (
            <img
              src={config.image}
              alt=""
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: imgPos,
              }}
            />
          )}
        </div>

        <div
          style={{
            position: "absolute",
            left: 64,
            top: 76,
            maxWidth: 667,
            fontSize: 89,
            fontWeight: 700,
            lineHeight: 1.03,
            color: tc.main,
            whiteSpace: "pre-wrap",
            fontFamily: "Pretendard",
            zIndex: 1,
          }}
        >
          {config.mainText}
        </div>

        <div
          style={{
            position: "absolute",
            left: 64,
            top: 286,
            fontSize: 57,
            fontWeight: 500,
            color: tc.sub,
            fontFamily: "Pretendard",
            zIndex: 1,
          }}
        >
          {config.subText}
        </div>

        <div
          style={{
            position: "absolute",
            left: 51,
            top: 794,
            display: "flex",
            alignItems: "baseline",
            zIndex: 2,
          }}
        >
          <div
            style={{
              fontSize: 83,
              fontWeight: 700,
              color: tc.pct,
              fontFamily: "Pretendard",
              lineHeight: 1,
            }}
          >
            ~
          </div>
          <div
            style={{
              fontSize: 194,
              fontWeight: 800,
              color: tc.pct,
              fontFamily: "Pretendard",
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
              fontFamily: "Pretendard",
              lineHeight: 1,
            }}
          >
            %
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: 64,
            top: 925,
            width: 407,
            height: 64,
            backgroundColor: highlightColor,
            zIndex: 1,
          }}
        />

        <div
          style={{
            position: "absolute",
            left: 813,
            top: 978,
            fontSize: 44,
            fontWeight: "normal",
            color: "#A6A6A6",
            fontFamily: "Pretendard",
            zIndex: 1,
          }}
        >
          SSF SHOP
        </div>
      </div>
    );
  }

  // Type3: 이미지삽입형 (variantIndex 2, 3, 4)
  // 흰 배경 + 삽입 이미지 + 하이라이트 바 + 할인율
  // ════════════════════════════════════════════════════════════

  // 이미지 영역 스타일 결정
  let imageStyle: React.CSSProperties;
  if (variantIndex === 2) {
    // Type3_1: 좌상단 라운드
    imageStyle = {
      position: "absolute",
      left: 191,
      top: 165,
      width: 889,
      height: 927,
      borderRadius: "267px 0 0 0",
      overflow: "hidden",
      zIndex: 0,
    };
  } else if (variantIndex === 3) {
    // Type3_2: 사각
    imageStyle = {
      position: "absolute",
      left: 143,
      top: 159,
      width: 937,
      height: 953,
      overflow: "hidden",
      zIndex: 0,
    };
  } else {
    // Type3_3: 돔/아치형 (variantIndex 4 or default)
    imageStyle = {
      position: "absolute",
      left: 213,
      top: 165,
      width: 867,
      height: 915,
      borderRadius: "540px 540px 0 0",
      overflow: "hidden",
      zIndex: 0,
    };
  }

  return (
    <div
      style={{
        display: "flex",
        width: 1080,
        height: 1080,
        position: "relative",
        backgroundColor: "#FFFFFF",
        fontFamily: "Pretendard",
      }}
    >
      {/* 이미지 영역 */}
      <div style={{ ...imageStyle, display: "flex" }}>
        {config.image && (
          <img
            src={config.image}
            alt=""
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: imgPos,
            }}
          />
        )}
      </div>

      {/* 메인 텍스트 */}
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 76,
          maxWidth: 667,
          fontSize: 89,
          fontWeight: 700,
          lineHeight: 1.03,
          color: tc.main,
          whiteSpace: "pre-wrap",
          fontFamily: "Pretendard",
          zIndex: 1,
        }}
      >
        {config.mainText}
      </div>

      {/* 서브 텍스트 */}
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 286,
          fontSize: 57,
          fontWeight: 500,
          color: tc.sub,
          fontFamily: "Pretendard",
          zIndex: 1,
        }}
      >
        {config.subText}
      </div>

        {/* 할인율 섹션 */}
        <div
          style={{
            position: "absolute",
            left: 51,
            top: 794,
            display: "flex",
            alignItems: "baseline",
            zIndex: 2,
          }}
        >
          <div
            style={{
              fontSize: 83,
              fontWeight: 700,
              color: tc.pct,
            fontFamily: "Pretendard",
            lineHeight: 1,
          }}
        >
          ~
        </div>
        <div
          style={{
            fontSize: 194,
            fontWeight: 800,
            color: tc.pct,
            fontFamily: "Pretendard",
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
              fontFamily: "Pretendard",
              lineHeight: 1,
            }}
          >
            %
          </div>
        </div>

      {/* 하이라이트 바 */}
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 925,
          width: 407,
          height: 64,
          backgroundColor: highlightColor,
          zIndex: 1,
        }}
      />

      {/* SSF SHOP */}
      <div
        style={{
          position: "absolute",
          left: 813,
          top: 978,
          fontSize: 44,
          fontWeight: "normal",
          color: "#A6A6A6",
          fontFamily: "Pretendard",
          zIndex: 1,
        }}
      >
        SSF SHOP
      </div>
    </div>
  );
};

export default DiscountEmphasisSatori;
