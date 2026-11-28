import React from "react";
import { Composition } from "remotion";
import { TheRing } from "./TheRing";
import { VIDEO } from "./config";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="TheRing"
    component={TheRing}
    durationInFrames={VIDEO.durationInFrames}
    fps={VIDEO.fps}
    width={VIDEO.width}
    height={VIDEO.height}
  />
);
