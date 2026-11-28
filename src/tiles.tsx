import React from "react";
import { Img, staticFile } from "remotion";
import { COLORS } from "./config";

export const HELV = '"Helvetica Neue", Helvetica, Arial, sans-serif';

const fill: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
};

/** thin hand-drawn wave used under the Sattel wordmark */
const Wavy: React.FC<{ color: string; width: number }> = ({ color, width }) => (
  <svg width={width} height={12} viewBox="0 0 120 12" fill="none">
    <path
      d="M1 7.5C6 1.5 11 1.5 16 7.5C21 13.5 26 13.5 31 7.5C36 1.5 41 1.5 46 7.5C51 13.5 56 13.5 61 7.5C66 1.5 71 1.5 76 7.5C81 13.5 86 13.5 91 7.5C96 1.5 101 1.5 106 7.5C109.5 11.5 114 11.8 118 8.6"
      stroke={color}
      strokeWidth={3}
      strokeLinecap="round"
    />
  </svg>
);

export const TypeNote: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div
    style={{
      ...fill,
      background: "#0b0b0b",
      color: "#f3f3ef",
      padding: 11,
      boxSizing: "border-box",
      fontFamily: HELV,
      fontSize: 6.4,
      lineHeight: 1.52,
      letterSpacing: "0.005em",
      textAlign: "left",
    }}
  >
    Grotesk No.7 is a versatile type family drawn for optical sizes. A quiet default
    for loud pages — tight spacing, sharp terminals, one slightly absurd curve on the
    R. Set it small, set it loud.
    <div style={{ opacity: 0.55, marginTop: 7, fontSize: 5.6 }}>Atelier Nord, 2026</div>
  </div>
);

export const EggTile: React.FC = () => (
  <div style={{ ...fill, background: COLORS.coral, overflow: "hidden" }}>
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        width: "48%",
        height: "60%",
        transform: "translate(-50%, -50%) rotate(-8deg)",
        borderRadius: "50% 50% 46% 54% / 58% 58% 42% 42%",
        background:
          "radial-gradient(120% 110% at 28% 18%, #fdf0dc 0%, #f7c9b4 26%, #e9a8b8 46%, #b9c9ef 64%, #eec6a4 80%, #d0553f 100%)",
        boxShadow: "0 10px 24px rgba(80, 10, 0, 0.28)",
        filter: "blur(0.3px)",
      }}
    />
  </div>
);

export const PortraitTile: React.FC = () => (
  <Img
    src={staticFile("portrait.jpg")}
    style={{
      ...fill,
      objectFit: "cover",
      objectPosition: "50% 42%",
      filter: "grayscale(1) contrast(1.08)",
    }}
  />
);

export const SilhouetteTile: React.FC = () => (
  <div style={{ ...fill, background: COLORS.mist, overflow: "hidden" }}>
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <path
        d="M61 8c9 4 14 13 13 23-1 7-4 12-8 16l3 7-7 3-4-8c-7 2-15-1-20-7-7-9-9-22-1-30 5-6 15-8 24-4z"
        fill="#0a0a0a"
      />
      <path d="M43 55c9 6 18 8 25 5l7 40H26l6-38c3 1 7 1 11-7z" fill="#0a0a0a" />
    </svg>
  </div>
);

export const OhTile: React.FC = () => (
  <div style={{ ...fill, background: COLORS.ohRed, overflow: "hidden" }}>
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        transform: "translate(-50%, -50%) rotate(90deg)",
        fontFamily: HELV,
        fontWeight: 700,
        fontSize: 116,
        lineHeight: 0.78,
        letterSpacing: "-0.07em",
        color: "#f7f6f2",
        whiteSpace: "nowrap",
      }}
    >
      ÖH
    </div>
  </div>
);

export const SattelTile: React.FC = () => (
  <div
    style={{
      ...fill,
      background: COLORS.warm,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <div
      style={{
        fontFamily: HELV,
        fontSize: 46,
        fontWeight: 400,
        letterSpacing: "-0.04em",
        color: "#111",
        marginTop: 2,
      }}
    >
      Sattel
    </div>
    <div style={{ marginTop: 1 }}>
      <Wavy color="#e2543f" width={128} />
    </div>
  </div>
);

export const GogglesTile: React.FC = () => (
  <Img src={staticFile("goggles.jpg")} style={{ ...fill, objectFit: "cover" }} />
);

export const HandTile: React.FC = () => (
  <Img
    src={staticFile("goggles.jpg")}
    style={{
      ...fill,
      objectFit: "cover",
      objectPosition: "62% 46%",
      transform: "scale(2.1)",
      filter: "brightness(0.72) contrast(1.15)",
    }}
  />
);

export const OrangeTile: React.FC = () => (
  <Img
    src={staticFile("orange.jpg")}
    style={{ ...fill, objectFit: "cover", objectPosition: "50% 34%" }}
  />
);

export const DriverTile: React.FC = () => (
  <Img
    src={staticFile("driver.jpg")}
    style={{
      ...fill,
      objectFit: "cover",
      objectPosition: "50% 44%",
      transform: "scale(1.18)",
      transformOrigin: "50% 40%",
    }}
  />
);

export const ShadesTile: React.FC = () => (
  <Img src={staticFile("shades.jpg")} style={{ ...fill, objectFit: "cover" }} />
);

export const SpecimenTile: React.FC = () => (
  <div style={{ ...fill, background: "#080808", overflow: "hidden", color: "#f6f6f2" }}>
    <div
      style={{
        position: "absolute",
        left: 10,
        top: 9,
        fontFamily: HELV,
        fontSize: 6.2,
        lineHeight: 1.45,
        opacity: 0.85,
        letterSpacing: "0.01em",
      }}
    >
      Grotesk
      <br />
      Soft
    </div>
    <div
      style={{
        position: "absolute",
        right: 9,
        top: 9,
        fontFamily: HELV,
        fontSize: 7,
        opacity: 0.85,
      }}
    >
      Aa
    </div>
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "42%",
        transform: "translate(-50%, -50%)",
        fontFamily: HELV,
        fontSize: 150,
        lineHeight: 0.72,
        fontWeight: 400,
        letterSpacing: "-0.02em",
      }}
    >
      a
    </div>
  </div>
);

export const LimeTile: React.FC = () => (
  <div style={{ ...fill, background: COLORS.lime }}>
    <svg viewBox="0 0 120 120" width="100%" height="100%" fill="none">
      <g stroke="#0a0a0a" strokeWidth="2.4" strokeLinecap="round">
        <ellipse cx="52" cy="62" rx="26" ry="10" transform="rotate(-18 52 62)" />
        <ellipse cx="64" cy="58" rx="20" ry="9" transform="rotate(14 64 58)" />
        <ellipse cx="58" cy="68" rx="15" ry="12" transform="rotate(-4 58 68)" />
      </g>
    </svg>
  </div>
);

export const GrayTile: React.FC = () => (
  <div style={{ ...fill, background: COLORS.gray }}>
    <svg viewBox="0 0 120 120" width="100%" height="100%" fill="none">
      <g stroke="#0a0a0a" strokeWidth="2.6" strokeLinecap="round">
        <ellipse cx="60" cy="60" rx="34" ry="13" />
        <ellipse cx="60" cy="60" rx="29" ry="19" transform="rotate(8 60 60)" />
        <ellipse cx="60" cy="61" rx="21" ry="25" transform="rotate(-6 60 60)" />
        <ellipse cx="60" cy="62" rx="12" ry="30" transform="rotate(3 60 60)" />
      </g>
    </svg>
  </div>
);

export const SssTile: React.FC = () => (
  <div
    style={{
      ...fill,
      background: COLORS.blue,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#f7f7f3",
      fontFamily: HELV,
      fontWeight: 700,
      fontSize: 38,
      letterSpacing: "-0.03em",
    }}
  >
    sssiii
  </div>
);

export const YepTile: React.FC = () => (
  <div
    style={{
      ...fill,
      background: "#f8f8f5",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
    }}
  >
    <div
      style={{
        fontFamily: HELV,
        fontWeight: 900,
        fontSize: 46,
        letterSpacing: "-0.055em",
        color: COLORS.red,
        transform: "scaleX(0.84) rotate(-4deg)",
        lineHeight: 0.9,
      }}
    >
      YEP.
    </div>
  </div>
);

export const MicroMark: React.FC = () => (
  <div
    style={{
      ...fill,
      background: "#ecece6",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: HELV,
      fontSize: 17,
      color: "#111",
    }}
  >
    ✳
  </div>
);

export const MicroNote: React.FC = () => (
  <div style={{ ...fill, background: "#0b0b0b", padding: 5, boxSizing: "border-box" }}>
    {[100, 72, 88, 54].map((w, i) => (
      <div
        key={i}
        style={{
          height: 1.4,
          width: `${w}%`,
          background: "#f2f2ee",
          opacity: 0.62,
          marginBottom: 3,
        }}
      />
    ))}
  </div>
);

export const BadgeTile: React.FC = () => (
  <div
    style={{
      ...fill,
      background: COLORS.badgeBlue,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#fff",
      fontFamily: HELV,
      fontSize: 17,
      fontWeight: 500,
    }}
  >
    a
  </div>
);

export const DotTile: React.FC = () => (
  <div style={{ ...fill, background: COLORS.red }} />
);
