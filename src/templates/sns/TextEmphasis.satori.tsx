import React from "react";
import { BannerConfig } from "@/types/banner";

interface Props {
  config: BannerConfig;
  variantIndex: number;
}

/**
 * A-3. 문구 강조형 배너 템플릿 (1080×1080) - Satori Compatible
 *
 * variantIndex 0: Type1 상품형 – 3-section layout with product image
 * variantIndex 1: Type2 화보형 – Fullbleed editorial image with dark overlay
 * variantIndex 2: Type3 이미지삽입형_1 – Side text layout with arch top (light blue)
 * variantIndex 3: Type3 이미지삽입형_2 – Side text layout with rectangle image
 * variantIndex 4: Type3 이미지삽입형_3 – Side text layout with arch top (beige)
 */
const TextEmphasisSatori: React.FC<Props> = ({ config, variantIndex }) => {
  const imgPos = `${50 + (config.imageOffsetX ?? 0)}% ${50 + (config.imageOffsetY ?? 0)}%`;

  const DEFAULTS = { main: '#FFFFFF', sub: 'rgba(255,255,255,0.6)' };
  const isDark = variantIndex === 1;
  const tc = {
    main: config.mainTextColor === DEFAULTS.main ? (isDark ? '#FFFFFF' : '#111111') : config.mainTextColor,
    sub: config.subTextColor === DEFAULTS.sub ? (isDark ? 'rgba(255,255,255,0.7)' : '#3D3D3D') : config.subTextColor,
  };

  if (variantIndex === 0) {
    return (
      <div
        style={{
          display: "flex",
          width: 1080,
          height: 1080,
          position: "relative",
          backgroundColor: "#ECECEC",
          border: "3px solid #1C1C1C",
          fontFamily: "Pretendard",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1080,
            height: 83,
            backgroundColor: "#F4F4F4",
            borderBottom: "3px solid #C8C8C8",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontSize: 41,
              fontWeight: 400,
              color: "#444444",
              letterSpacing: "0.02em",
              fontFamily: "Pretendard",
            }}
          >
            {config.brand || "SSF SHOP"}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            position: "absolute",
            top: 83,
            left: 0,
            width: 1080,
            height: 654,
            overflow: "hidden",
          }}
        >
          {config.image ? (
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
          ) : (
            <div
              style={{
                width: "100%",
                height: "100%",
                backgroundColor: "#DDDDDD",
              }}
            />
          )}
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: 1080,
            height: 343,
            backgroundColor: "#EFEFEF",
            borderTop: "3px solid #C8C8C8",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.08,
              color: tc.main,
              textAlign: "center",
              whiteSpace: "pre-wrap",
              marginBottom: 16,
              fontFamily: "Pretendard",
              maxWidth: 572,
            }}
          >
            {config.mainText}
          </div>
          <div
            style={{
              fontSize: 51,
              fontWeight: 400,
              color: tc.sub,
              fontFamily: "Pretendard",
            }}
          >
            {config.subText}
          </div>
        </div>
      </div>
    );
  }

  if (variantIndex === 1) {
    return (
      <div
        style={{
          display: "flex",
          width: 1080,
          height: 1080,
          position: "relative",
          backgroundColor: "#BDAA92",
          border: "3px solid #1C1C1C",
          fontFamily: "Pretendard",
        }}
      >
        <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
          <div style={{ display: "flex", position: "absolute", inset: 0 }}>
          {config.image ? (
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
          ) : (
            <div
              style={{
                width: "100%",
                height: "100%",
                backgroundColor: "#888888",
              }}
            />
          )}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1080,
            height: 83,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 2,
          }}
        >
          <div
            style={{
              fontSize: 41,
              fontWeight: 400,
              color: "#FFFFFF",
              letterSpacing: "0.02em",
              fontFamily: "Pretendard",
            }}
          >
            {config.brand || "SSF SHOP"}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: 1080,
            height: 343,
            backgroundColor: "rgba(0,0,0,0.45)",
            borderTop: "3px solid #C8C8C8",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1,
          }}
        >
          <div
            style={{
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.1,
              color: tc.main,
              textAlign: "center",
              whiteSpace: "pre-wrap",
              marginBottom: 16,
              fontFamily: "Pretendard",
              maxWidth: 673,
            }}
          >
            {config.mainText}
          </div>
          <div
            style={{
              fontSize: 51,
              fontWeight: 400,
              color: tc.sub,
              fontFamily: "Pretendard",
            }}
          >
            {config.subText}
          </div>
        </div>
      </div>
    );
  }

  if (variantIndex >= 2 && variantIndex <= 4) {
    // ── Type3 Design Specs (참조: SNS광고배너_guide_0524) ──
    // 이미지삽입형_1: 쿨 라이트 그레이 배경, 아치형 이미지
    // 이미지삽입형_2: 뉴트럴 라이트 그레이 배경, 사각 이미지
    // 이미지삽입형_3: 웜 골드 베이지 배경, 돔형 이미지
    let cardBg = "#000000";
    let topPanelBg = "#CCD3DB";
    let lineColor = "#AEB5BE";
    let cornerRadius = "432px 432px 0 0";
    let headlineFontSize = 73;
    let headlineWidth = 540;

    if (variantIndex === 3) {
      cardBg = "#000000";
      topPanelBg = "#ECECEC";
      lineColor = "#BFBFBF";
      cornerRadius = "0";
      headlineFontSize = 73;
    } else if (variantIndex === 4) {
      cardBg = "#000000";
      topPanelBg = "#D6D1C7";
      lineColor = "#B8B0A2";
      cornerRadius = "432px 432px 0 0";
      headlineFontSize = 70;
      headlineWidth = 680;
    }

    const finalCardBg = config.backgroundColor || cardBg;

    return (
      <div
        style={{
          display: "flex",
          width: 1080,
          height: 1080,
          position: "relative",
          backgroundColor: finalCardBg,
          border: `3px solid ${lineColor}`,
          fontFamily: "Pretendard",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 76,
            top: 0,
            width: 1,
            height: 1080,
            backgroundColor: lineColor,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 79,
            top: 0,
            width: 1,
            height: 1080,
            backgroundColor: lineColor,
          }}
        />

        <div
          style={{
            position: "absolute",
            left: 76,
            top: 0,
            width: 928,
            height: 324,
            backgroundColor: topPanelBg,
            border: `3px solid ${lineColor}`,
            borderTop: "none",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontSize: headlineFontSize,
              fontWeight: 700,
              lineHeight: 1.08,
              color: tc.main,
              textAlign: "center",
              whiteSpace: "pre-wrap",
              marginBottom: 12,
              fontFamily: "Pretendard",
              maxWidth: headlineWidth,
            }}
          >
            {config.mainText}
          </div>
          <div
            style={{
              fontSize: 51,
              fontWeight: 400,
              color: tc.sub,
              fontFamily: "Pretendard",
            }}
          >
            {config.subText}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            position: "absolute",
            left: 76,
            top: 324,
            width: 928,
            height: 756,
            borderTopLeftRadius: cornerRadius.split(" ")[0],
            borderTopRightRadius: cornerRadius.split(" ")[1],
            overflow: "hidden",
            borderTop: `3px solid ${lineColor}`,
            borderLeft: `3px solid ${lineColor}`,
            borderRight: `3px solid ${lineColor}`,
            backgroundColor: "rgba(0,0,0,0.02)",
          }}
        >
          {config.image ? (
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
          ) : (
            <div
              style={{
                width: "100%",
                height: "100%",
                backgroundColor: "#CCCCCC",
              }}
            />
          )}
        </div>

        <div
          style={{
            position: "absolute",
            left: 38,
            bottom: 406,
            width: 1,
            height: 1,
            fontSize: 38,
            fontWeight: 500,
            color: "#5A5A5A",
            letterSpacing: "0.04em",
            transform: "rotate(-90deg)",
            transformOrigin: "0 0",
            fontFamily: "Pretendard",
          }}
        >
          {config.brand || "SSF SHOP"}
        </div>

        <div
          style={{
            position: "absolute",
            right: 25,
            bottom: 406,
            width: 1,
            height: 1,
            fontSize: 32,
            fontWeight: 500,
            color: "#5A5A5A",
            letterSpacing: "0.06em",
            transform: "rotate(90deg)",
            transformOrigin: "100% 0",
            fontFamily: "Pretendard",
          }}
        >
          MAISON KITSUNE
        </div>
      </div>
    );
  }

  return null;
};

export default TextEmphasisSatori;
