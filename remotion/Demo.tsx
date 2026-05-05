import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const TERMINAL_LINES: { delay: number; prefix: string; text: string; color?: string }[] = [
  { delay: 0, prefix: "$", text: "swiftship build --release" },
  { delay: 18, prefix: ">", text: "resolving package graph", color: "#9ca3af" },
  { delay: 32, prefix: ">", text: "compiling 142 swift files", color: "#9ca3af" },
  { delay: 56, prefix: ">", text: "actool: compiled asset catalog", color: "#9ca3af" },
  { delay: 76, prefix: ">", text: "codesign: provisioning fetched via ASC api", color: "#9ca3af" },
  { delay: 96, prefix: "✓", text: "build succeeded in 11.3s", color: "#22c55e" },
  { delay: 110, prefix: "$", text: "swiftship sim boot --device 'iPhone 15 Pro'" },
  { delay: 128, prefix: ">", text: "lldb attached on :3490", color: "#9ca3af" },
  { delay: 144, prefix: "✓", text: "app installed and running", color: "#22c55e" },
];

const ProgressBar: React.FC<{ progress: number }> = ({ progress }) => (
  <div className="h-[6px] w-full rounded-full bg-white/10 overflow-hidden">
    <div
      style={{
        width: `${Math.min(100, Math.max(0, progress * 100))}%`,
        transition: "width 0.05s linear",
      }}
      className="h-full bg-emerald-400"
    />
  </div>
);

const TypedLine: React.FC<{
  frame: number;
  startFrame: number;
  prefix: string;
  text: string;
  color?: string;
}> = ({ frame, startFrame, prefix, text, color }) => {
  const elapsed = frame - startFrame;
  if (elapsed < 0) return null;
  const charsPerFrame = 1.2;
  const visibleChars = Math.min(text.length, Math.floor(elapsed * charsPerFrame));
  const opacity = interpolate(elapsed, [0, 4], [0, 1], { extrapolateRight: "clamp" });
  return (
    <div
      style={{ opacity }}
      className="font-mono text-[14px] leading-[22px] tracking-tight flex gap-3"
    >
      <span style={{ color: prefix === "$" ? "#a78bfa" : color || "#e5e7eb" }}>
        {prefix}
      </span>
      <span style={{ color: color || "#e5e7eb" }}>
        {text.slice(0, visibleChars)}
        {visibleChars < text.length && elapsed % 12 < 6 ? (
          <span className="opacity-70">▍</span>
        ) : null}
      </span>
    </div>
  );
};

const Phone: React.FC<{ frame: number }> = ({ frame }) => {
  const { fps } = useVideoConfig();
  const bootStart = 100;
  const appearStart = 140;
  const bootProgress = interpolate(frame, [bootStart, bootStart + 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const appAppear = spring({
    frame: frame - appearStart,
    fps,
    config: { damping: 18, stiffness: 110, mass: 0.8 },
  });
  const showApp = frame >= appearStart;

  return (
    <div className="relative">
      <div
        className="rounded-[44px] p-[10px] bg-[#1a1a1f] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.06)]"
        style={{ width: 270, height: 555 }}
      >
        <div className="rounded-[36px] overflow-hidden h-full bg-gradient-to-b from-[#f5f5f7] to-[#e5e7eb] relative">
          <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 h-[22px] w-[92px] rounded-full bg-black" />

          <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-7 pt-2 text-[11px] font-semibold text-black">
            <span>9:41</span>
            <span className="opacity-0">.</span>
          </div>

          {!showApp && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black">
              <svg
                width="60"
                height="60"
                viewBox="0 0 24 24"
                fill="none"
                className="mb-6"
              >
                <path
                  d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"
                  fill="white"
                />
              </svg>
              <div className="w-32">
                <ProgressBar progress={bootProgress} />
              </div>
            </div>
          )}

          {showApp && (
            <div
              className="absolute inset-0 flex flex-col"
              style={{
                opacity: appAppear,
                transform: `scale(${0.95 + 0.05 * appAppear})`,
              }}
            >
              <div className="pt-12 px-6">
                <div className="text-[11px] uppercase tracking-[0.18em] text-neutral-500">
                  Today
                </div>
                <div className="text-[28px] font-bold text-neutral-900 leading-[1.1] mt-1">
                  Hello, World.
                </div>
                <div className="text-[13px] text-neutral-500 mt-2">
                  Built and signed without Xcode.
                </div>
              </div>

              <div className="mt-6 mx-5 rounded-2xl bg-white/85 backdrop-blur p-4 shadow-sm border border-black/5">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600" />
                  <div>
                    <div className="text-[13px] font-semibold text-neutral-900">
                      Build #248
                    </div>
                    <div className="text-[11px] text-neutral-500">
                      11.3s · TestFlight ready
                    </div>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                  {[
                    { k: "Compile", v: "9.1s" },
                    { k: "Sign", v: "0.4s" },
                    { k: "Boot", v: "1.8s" },
                  ].map((m) => (
                    <div key={m.k} className="rounded-lg bg-neutral-100 py-2">
                      <div className="text-[10px] uppercase tracking-wider text-neutral-500">
                        {m.k}
                      </div>
                      <div className="text-[12px] font-semibold text-neutral-900">
                        {m.v}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-auto mx-5 mb-4 rounded-2xl bg-emerald-500/95 text-white p-3 flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12l5 5L20 7"
                    stroke="white"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-[13px] font-medium">
                  Uploaded to TestFlight
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const Demo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const fadeIn = spring({ frame, fps, config: { damping: 200 } });

  const overallProgress = Math.min(1, frame / 96);

  return (
    <AbsoluteFill className="bg-[#0B0B0F]">
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 30% 20%, rgba(79, 70, 229, 0.18) 0%, transparent 55%), radial-gradient(circle at 80% 80%, rgba(34, 197, 94, 0.10) 0%, transparent 50%)",
        }}
      />

      <AbsoluteFill
        className="flex items-center justify-center px-12"
        style={{ opacity: fadeIn }}
      >
        <div className="flex items-center gap-10 w-full max-w-[1200px]">
          <div className="flex-1 rounded-2xl bg-[#0f1117] border border-white/[0.06] shadow-2xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06]">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 text-[11px] text-white/40 font-mono">
                ~/projects/heer-app — swiftship
              </span>
            </div>
            <div className="p-6 min-h-[420px] flex flex-col">
              <div className="space-y-2 flex-1">
                {TERMINAL_LINES.map((line, i) => (
                  <TypedLine
                    key={i}
                    frame={frame}
                    startFrame={line.delay}
                    prefix={line.prefix}
                    text={line.text}
                    color={line.color}
                  />
                ))}
              </div>
              <div className="mt-6">
                <div className="flex items-center justify-between text-[11px] text-white/50 font-mono mb-2">
                  <span>swiftship pipeline</span>
                  <span>{Math.round(overallProgress * 100)}%</span>
                </div>
                <ProgressBar progress={overallProgress} />
              </div>
            </div>
          </div>

          <Phone frame={frame} />
        </div>
      </AbsoluteFill>

      <AbsoluteFill className="pointer-events-none">
        <div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[11px] tracking-[0.25em] uppercase text-white/40"
          style={{
            opacity: interpolate(
              frame,
              [durationInFrames - 30, durationInFrames - 10],
              [1, 0.4],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            ),
          }}
        >
          one command · zero xcode windows
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
