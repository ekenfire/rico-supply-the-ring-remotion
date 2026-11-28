import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import {
  BEAT_DEG,
  BEAT_FRAMES,
  COLORS,
  RING,
  VIDEO,
  depthForAngle,
  scaleForAngle,
} from "./config";
import {
  BadgeTile,
  DotTile,
  DriverTile,
  EggTile,
  GogglesTile,
  GrayTile,
  HandTile,
  HELV,
  LimeTile,
  MicroMark,
  MicroNote,
  OhTile,
  OrangeTile,
  PortraitTile,
  SattelTile,
  ShadesTile,
  SilhouetteTile,
  SpecimenTile,
  SssTile,
  TypeNote,
  YepTile,
} from "./tiles";

type TileSpec = {
  id: string;
  angle: number;
  radius?: number;
  w: number;
  h: number;
  z: number;
  tilt?: number;
  render: () => React.ReactNode;
};

/**
 * The ring is a hand-composed moodboard, not a uniform carousel: tiles sit at
 * irregular angles, at slightly different radii, and overlap heavily on the
 * near side. Angles are clockwise from 3 o'clock at frame 0.
 */
const TILES: TileSpec[] = [
  { id: "lime", angle: 45, radius: 236, w: 100, h: 100, z: 4, render: () => <LimeTile /> },
  { id: "hand", angle: 62, radius: 230, w: 94, h: 94, z: 1, render: () => <HandTile /> },
  { id: "sssiii", angle: 80, radius: 240, w: 106, h: 86, z: 2, render: () => <SssTile /> },
  { id: "yep", angle: 98, radius: 232, w: 94, h: 104, z: 6, render: () => <YepTile /> },
  { id: "shades", angle: 116, radius: 244, w: 108, h: 108, z: 2, render: () => <ShadesTile /> },
  { id: "micro-note", angle: 133, radius: 246, w: 46, h: 36, z: 1, render: () => <MicroNote /> },
  { id: "micro-mark", angle: 147, radius: 247, w: 34, h: 30, z: 1, render: () => <MicroMark /> },
  { id: "dot", angle: 160, radius: 246, w: 14, h: 14, z: 1, render: () => <DotTile /> },
  { id: "badge", angle: 174, radius: 244, w: 30, h: 30, z: 1, render: () => <BadgeTile /> },
  { id: "note", angle: 195, radius: 240, w: 116, h: 86, z: 0, render: () => <TypeNote w={116} h={86} /> },
  { id: "oh", angle: 224, radius: 234, w: 112, h: 118, z: 6, render: () => <OhTile /> },
  { id: "sattel", angle: 270, radius: 238, w: 158, h: 110, z: 14, render: () => <SattelTile /> },
  { id: "goggles", angle: 289, radius: 228, w: 116, h: 116, z: 5, render: () => <GogglesTile /> },
  { id: "orange", angle: 306, radius: 232, w: 102, h: 102, z: 4, render: () => <OrangeTile /> },
  { id: "egg", angle: 319, radius: 222, w: 98, h: 98, z: 2, render: () => <EggTile /> },
  { id: "portrait", angle: 327, radius: 216, w: 116, h: 116, z: 1, render: () => <PortraitTile /> },
  { id: "specimen", angle: 332, radius: 250, w: 126, h: 156, z: 8, render: () => <SpecimenTile /> },
  { id: "driver", angle: 355, radius: 236, w: 118, h: 180, z: 12, render: () => <DriverTile /> },
  { id: "gray", angle: 18, radius: 242, w: 92, h: 92, z: 3, render: () => <GrayTile /> },
];

const ease = Easing.bezier(0.62, 0.02, 0.36, 1);

export const TheRing: React.FC = () => {
  const frame = useCurrentFrame();

  const beat = Math.floor(frame / BEAT_FRAMES);
  const local = frame - beat * BEAT_FRAMES;
  const eased = ease(Math.min(1, local / RING.moveFrames));
  const spin = (beat + eased) * BEAT_DEG;

  return (
    <AbsoluteFill style={{ background: COLORS.paper, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          fontFamily: HELV,
          WebkitFontSmoothing: "antialiased",
        }}
      >
        {TILES.map((tile) => {
          const phi = (((tile.angle + spin) % 360) + 360) % 360;
          const rad = (phi * Math.PI) / 180;
          const r = tile.radius ?? RING.radius;
          const x = RING.cx + r * Math.cos(rad);
          const y = RING.cy + r * Math.sin(rad);
          const scale = scaleForAngle(phi);
          const depth = depthForAngle(phi);
          const z = 60 + tile.z * 6 + Math.round(depth * 40);

          return (
            <div
              key={tile.id}
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: tile.w,
                height: tile.h,
                transform: `translate(${x - tile.w / 2}px, ${
                  y - tile.h / 2
                }px) scale(${scale}) rotate(${tile.tilt ?? 0}deg)`,
                transformOrigin: "50% 50%",
                zIndex: z,
                borderRadius: 2,
                overflow: "hidden",
                boxShadow:
                  scale > 0.35 ? "0 8px 22px rgba(0,0,0,0.07)" : undefined,
              }}
            >
              {tile.render()}
            </div>
          );
        })}

        <div
          style={{
            position: "absolute",
            left: RING.cx,
            top: RING.cy,
            transform: "translate(-50%, -50%)",
            fontFamily: HELV,
            fontSize: 51,
            fontWeight: 500,
            letterSpacing: "-0.005em",
            color: COLORS.ink,
            lineHeight: 1,
            zIndex: 900,
            whiteSpace: "nowrap",
          }}
        >
          Push
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const RING_META = { ...VIDEO, tiles: TILES.length };
