"use client";

import { useState } from "react";

type Step = "workflow" | "email" | "done";

const STORAGE_KEY = "swiftship.waitlist.v1";

export default function WaitlistForm() {
  const [step, setStep] = useState<Step>("workflow");
  const [workflow, setWorkflow] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleWorkflowSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (workflow.trim().length < 4) {
      setError("Tell us a few words about your current setup.");
      return;
    }
    setError(null);
    setStep("email");
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!ok) {
      setError("That email doesn't look right.");
      return;
    }
    setError(null);
    try {
      const existing: Array<{ workflow: string; email: string; ts: number }> =
        JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      existing.push({ workflow: workflow.trim(), email: email.trim(), ts: Date.now() });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
    } catch {
      // localStorage unavailable; proceed silently
    }
    setStep("done");
  };

  if (step === "done") {
    return (
      <div className="rounded-xl border border-black/10 bg-white px-5 py-4 text-[15px] text-ink">
        <div className="font-semibold">You're in.</div>
        <div className="text-black/60 mt-1">
          We'll email the aggregated answers when 200 senior iOS devs have
          responded. No marketing list, no upsells.
        </div>
      </div>
    );
  }

  if (step === "workflow") {
    return (
      <form onSubmit={handleWorkflowSubmit} className="w-full max-w-[520px]">
        <label
          htmlFor="workflow"
          className="block text-[12px] font-medium uppercase tracking-[0.14em] text-black/55 mb-2"
        >
          Step 1 of 2 · Your current Swift workflow
        </label>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            id="workflow"
            type="text"
            value={workflow}
            onChange={(e) => setWorkflow(e.target.value)}
            placeholder="e.g. Neovim + xcodebuild + xcrun simctl"
            className="flex-1 rounded-lg border border-black/15 bg-white px-4 py-3 text-[15px] text-ink placeholder-black/35 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition"
            autoComplete="off"
          />
          <button
            type="submit"
            className="cursor-pointer rounded-lg bg-accent px-5 py-3 text-[15px] font-semibold text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-accent/40 transition-colors"
          >
            Continue
          </button>
        </div>
        {error && <div className="text-[13px] text-red-600 mt-2">{error}</div>}
        <div className="text-[12px] text-black/45 mt-2">
          Editor, build command, simulator tool. One line. We aggregate the answers.
        </div>
      </form>
    );
  }

  return (
    <form onSubmit={handleEmailSubmit} className="w-full max-w-[520px]">
      <label
        htmlFor="email"
        className="block text-[12px] font-medium uppercase tracking-[0.14em] text-black/55 mb-2"
      >
        Step 2 of 2 · Where do we send the results?
      </label>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@domain.com"
          className="flex-1 rounded-lg border border-black/15 bg-white px-4 py-3 text-[15px] text-ink placeholder-black/35 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition"
          autoComplete="email"
          autoFocus
        />
        <button
          type="submit"
          className="cursor-pointer rounded-lg bg-accent px-5 py-3 text-[15px] font-semibold text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-accent/40 transition-colors"
        >
          Email me the results
        </button>
      </div>
      {error && <div className="text-[13px] text-red-600 mt-2">{error}</div>}
      <div className="text-[12px] text-black/45 mt-2">
        Saved your workflow:{" "}
        <span className="text-black/70">{workflow}</span>
        {" · "}
        <button
          type="button"
          onClick={() => setStep("workflow")}
          className="cursor-pointer underline decoration-dotted underline-offset-2 hover:text-black/80"
        >
          edit
        </button>
      </div>
    </form>
  );
}
