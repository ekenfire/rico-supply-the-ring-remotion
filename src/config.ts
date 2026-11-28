export const VIDEO = {
  width: 720,
  height: 900,
  fps: 30,
  durationInFrames: 270,
};

/** Ring geometry */
export const RING = {
  cx: 360,
  cy: 450,
  radius: 232,
  /** number of eased rotations in one loop (360 / 17 = 21.176deg per beat) */
  beats: 17,
  /** the front of the carousel, measured clockwise from 3 o'clock */
  frontAngle: 10,
  /** frames spent easing into each new beat (rest is a hold) */
  moveFrames: 10.4,
};

export const BEAT_DEG = 360 / RING.beats;
export const BEAT_FRAMES = VIDEO.durationInFrames / RING.beats;

/** depth -> scale mapping: big at the front, thumbnail-small at the back */
export const scaleForAngle = (angleDeg: number) => {
  const depth = (Math.cos(((angleDeg - RING.frontAngle) * Math.PI) / 180) + 1) / 2;
  return 0.2 + 0.8 * Math.pow(depth, 0.65);
};

export const depthForAngle = (angleDeg: number) => {
  const depth = (Math.cos(((angleDeg - RING.frontAngle) * Math.PI) / 180) + 1) / 2;
  return depth;
};

export const COLORS = {
  paper: "#eeeeee",
  ink: "#0a0a0a",
  red: "#e2231a",
  ohRed: "#e4002b",
  lime: "#c9fa5f",
  blue: "#141c9b",
  badgeBlue: "#2b49d8",
  warm: "#e6e5de",
  gray: "#9b9b9b",
  mist: "#a8bed1",
  coral: "#e9563f",
};
