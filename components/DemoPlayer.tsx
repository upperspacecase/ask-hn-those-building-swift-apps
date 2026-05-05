"use client";

import { Player } from "@remotion/player";
import { Demo } from "@/remotion/Demo";

export default function DemoPlayer() {
  return (
    <div className="w-full">
      <Player
        component={Demo}
        durationInFrames={180}
        compositionWidth={1600}
        compositionHeight={900}
        fps={30}
        autoPlay
        loop
        controls={false}
        style={{
          width: "100%",
          height: "auto",
          aspectRatio: "16 / 9",
          display: "block",
          borderRadius: 16,
          overflow: "hidden",
        }}
      />
    </div>
  );
}
