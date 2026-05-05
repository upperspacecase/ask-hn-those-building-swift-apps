import dynamic from "next/dynamic";
import WaitlistForm from "@/components/WaitlistForm";
import LogoStrip from "@/components/LogoStrip";

const DemoPlayer = dynamic(() => import("@/components/DemoPlayer"), {
  ssr: false,
  loading: () => (
    <div
      className="w-full rounded-2xl bg-[#0B0B0F]"
      style={{ aspectRatio: "16 / 9" }}
      aria-hidden
    />
  ),
});

export default function Page() {
  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-[1120px] px-6 sm:px-10 pt-16 sm:pt-24 pb-12">
        <header className="max-w-[820px]">
          <h1 className="font-extrabold tracking-tightest leading-[1.02] text-[44px] sm:text-[64px] lg:text-[76px]">
            Build, sign, and ship iOS apps without opening Xcode.
          </h1>
          <p className="mt-6 text-[18px] sm:text-[20px] leading-[1.45] text-black/65 max-w-[640px]">
            For senior iOS developers who already live in Neovim, Cursor, or
            VSCode — and want their Swift work to feel the same.
          </p>
          <div className="mt-10">
            <WaitlistForm />
          </div>
        </header>

        <section
          aria-label="Product demo"
          className="mt-16 sm:mt-20 rounded-2xl bg-[#0B0B0F] p-3 sm:p-5 shadow-[0_30px_80px_-30px_rgba(11,11,15,0.5)]"
        >
          <DemoPlayer />
        </section>

        <LogoStrip />

        <footer className="border-t border-black/10 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[14px] text-black/55">
          <div>
            <span className="font-semibold text-ink">swiftship</span>
            <span className="mx-2 text-black/25">·</span>
            <span>An experiment in Swift workflows without Xcode.</span>
          </div>
          <nav className="flex items-center gap-6">
            <a
              href="#privacy"
              className="cursor-pointer hover:text-ink transition-colors"
            >
              Privacy
            </a>
            <a
              href="#terms"
              className="cursor-pointer hover:text-ink transition-colors"
            >
              Terms
            </a>
            <a
              href="mailto:hello@example.com"
              className="cursor-pointer hover:text-ink transition-colors"
            >
              Contact
            </a>
            <a
              href="https://github.com"
              className="cursor-pointer hover:text-ink transition-colors"
              rel="noopener noreferrer"
              target="_blank"
            >
              GitHub
            </a>
          </nav>
        </footer>
      </div>
    </main>
  );
}
