type Logo = { name: string; node: React.ReactNode };

const wordmark = (text: string, opts?: { weight?: number; tracking?: string; italic?: boolean }) => (
  <span
    style={{
      fontWeight: opts?.weight ?? 700,
      letterSpacing: opts?.tracking ?? "-0.02em",
      fontStyle: opts?.italic ? "italic" : "normal",
      fontSize: 22,
      lineHeight: 1,
    }}
  >
    {text}
  </span>
);

const LOGOS: Logo[] = [
  {
    name: "Neovim",
    node: (
      <span className="flex items-center gap-2">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M2 6 L7 2 L7 18 L2 22 Z" fill="currentColor" />
          <path d="M22 18 L17 22 L17 6 L22 2 Z" fill="currentColor" />
          <path d="M7 2 L17 22" stroke="currentColor" strokeWidth="2" />
        </svg>
        {wordmark("neovim", { weight: 600 })}
      </span>
    ),
  },
  {
    name: "Cursor",
    node: (
      <span className="flex items-center gap-2">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M3 3 L21 12 L12 13 L13 21 Z"
            fill="currentColor"
          />
        </svg>
        {wordmark("Cursor", { weight: 700, tracking: "-0.03em" })}
      </span>
    ),
  },
  {
    name: "VSCode",
    node: (
      <span className="flex items-center gap-2">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M17 2 L22 5 L22 19 L17 22 L7 14 L3 17 L2 16 L2 8 L3 7 L7 10 Z M17 7 L9 12 L17 17 Z"
            fill="currentColor"
          />
        </svg>
        {wordmark("VS Code", { weight: 600 })}
      </span>
    ),
  },
  {
    name: "Zed",
    node: (
      <span className="flex items-center gap-2">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="3" y="3" width="18" height="18" rx="3" fill="currentColor" />
          <path
            d="M8 8 H16 L8 16 H16"
            stroke="#F7F7F5"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
        {wordmark("Zed", { weight: 700 })}
      </span>
    ),
  },
  {
    name: "fastlane",
    node: <span>{wordmark("fastlane", { weight: 700, italic: true })}</span>,
  },
  {
    name: "Tuist",
    node: (
      <span className="flex items-center gap-2">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="6" cy="12" r="3.2" fill="currentColor" />
          <circle cx="18" cy="6" r="3.2" fill="currentColor" />
          <circle cx="18" cy="18" r="3.2" fill="currentColor" />
          <path
            d="M9 12 L18 6 M9 12 L18 18"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
        {wordmark("Tuist", { weight: 600 })}
      </span>
    ),
  },
  {
    name: "sourcekit-lsp",
    node: <span>{wordmark("sourcekit-lsp", { weight: 600 })}</span>,
  },
];

export default function LogoStrip() {
  return (
    <section
      aria-label="Tools and editors this is designed to work alongside"
      className="border-t border-black/10 pt-12 pb-12"
    >
      <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-black/50 mb-6">
        Designed to live alongside the tools you already trust
      </p>
      <div className="flex flex-wrap items-center gap-x-10 gap-y-6 text-ink/75">
        {LOGOS.map((logo) => (
          <div
            key={logo.name}
            className="opacity-70 hover:opacity-100 transition-opacity duration-200"
            aria-label={logo.name}
          >
            {logo.node}
          </div>
        ))}
      </div>
    </section>
  );
}
