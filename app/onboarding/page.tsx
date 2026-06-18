"use client";

import { useState } from "react";
import Link from "next/link";
import TransactionTagger from "@/components/TransactionTagger";
import { sampleAccounts, sampleTransactions } from "@/lib/sampleData";
import { formatCurrency } from "@/lib/summary";

const STEPS = ["Welcome", "Connect", "Your business", "Tag it", "Tax-ready"];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      {/* Progress */}
      <ol className="mb-8 flex items-center gap-2">
        {STEPS.map((label, i) => (
          <li key={label} className="flex flex-1 items-center gap-2">
            <div
              className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-semibold ${
                i < step
                  ? "bg-brand-500 text-white"
                  : i === step
                    ? "bg-ink text-white"
                    : "bg-slate-200 text-slate-500"
              }`}
            >
              {i < step ? "✓" : i + 1}
            </div>
            <span
              className={`hidden text-xs sm:block ${
                i === step ? "font-medium text-ink" : "text-slate-400"
              }`}
            >
              {label}
            </span>
            {i < STEPS.length - 1 && (
              <div className="h-px flex-1 bg-slate-200" />
            )}
          </li>
        ))}
      </ol>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        {step === 0 && <Welcome onNext={next} />}
        {step === 1 && <Connect onNext={next} onBack={back} />}
        {step === 2 && <BusinessProfile onNext={next} onBack={back} />}
        {step === 3 && <LearnTagging onNext={next} onBack={back} />}
        {step === 4 && <TaxReady onBack={back} />}
      </div>
    </div>
  );
}

function StepNav({
  onNext,
  onBack,
  nextLabel = "Continue",
}: {
  onNext?: () => void;
  onBack?: () => void;
  nextLabel?: string;
}) {
  return (
    <div className="mt-8 flex items-center justify-between">
      {onBack ? (
        <button
          onClick={onBack}
          className="rounded-lg px-4 py-2 text-sm font-medium text-slate-500 hover:bg-slate-100"
        >
          Back
        </button>
      ) : (
        <span />
      )}
      {onNext && (
        <button
          onClick={onNext}
          className="rounded-xl bg-brand-500 px-5 py-2.5 font-medium text-white hover:bg-brand-600"
        >
          {nextLabel}
        </button>
      )}
    </div>
  );
}

function Welcome({ onNext }: { onNext: () => void }) {
  return (
    <div>
      <h1 className="text-2xl font-bold">Let&rsquo;s get your money organized</h1>
      <p className="mt-3 text-slate-600">
        Starting a business while life keeps going is messy — especially when
        the same account pays for both. We&rsquo;ll take it one small step at a
        time. This whole setup takes about 3 minutes and uses{" "}
        <strong>simulated data</strong>, so nothing here is real or risky.
      </p>
      <ul className="mt-6 space-y-3 text-sm">
        {[
          "Connect (a pretend) bank account",
          "Tell us a little about your business",
          "Practice tagging transactions",
          "See how it sets you up for tax time",
        ].map((t, i) => (
          <li key={t} className="flex items-center gap-3">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-100 text-xs font-semibold text-brand-700">
              {i + 1}
            </span>
            {t}
          </li>
        ))}
      </ul>
      <StepNav onNext={onNext} nextLabel="Let's go" />
    </div>
  );
}

function Connect({
  onNext,
  onBack,
}: {
  onNext: () => void;
  onBack: () => void;
}) {
  const [status, setStatus] = useState<"idle" | "linking" | "linked">("idle");

  function connect() {
    setStatus("linking");
    // Stand-in for opening Plaid Link and exchanging a public token.
    setTimeout(() => setStatus("linked"), 1200);
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Connect your accounts</h1>
      <p className="mt-3 text-slate-600">
        In the real app this securely links your bank in a few taps. The key
        idea: <strong>even if business and personal share one account</strong>,
        Tandem can still separate them — you tag each transaction.
      </p>

      {status !== "linked" ? (
        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-6 text-center">
          <p className="text-sm text-slate-500">First Community Bank</p>
          <button
            onClick={connect}
            disabled={status === "linking"}
            className="mt-3 rounded-xl bg-ink px-5 py-2.5 font-medium text-white hover:opacity-90 disabled:opacity-60"
          >
            {status === "linking" ? "Connecting…" : "🔒 Securely connect bank"}
          </button>
          <p className="mt-3 text-xs text-slate-400">
            Simulated — no real bank, no credentials.
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          <div className="rounded-xl border border-brand-200 bg-brand-50 px-4 py-3 text-sm font-medium text-brand-700">
            ✓ Connected! Found {sampleAccounts.length} accounts.
          </div>
          {sampleAccounts.map((a) => (
            <div
              key={a.id}
              className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3"
            >
              <div>
                <div className="font-medium">
                  {a.name}{" "}
                  <span className="text-slate-400">•••• {a.mask}</span>
                </div>
                <div className="text-sm text-slate-500">{a.institution}</div>
              </div>
              <div className="tabular-nums font-medium">
                {formatCurrency(a.balance)}
              </div>
            </div>
          ))}
        </div>
      )}

      <StepNav
        onBack={onBack}
        onNext={status === "linked" ? onNext : undefined}
      />
      {status !== "linked" && (
        <p className="mt-3 text-right text-xs text-slate-400">
          Connect an account to continue.
        </p>
      )}
    </div>
  );
}

function BusinessProfile({
  onNext,
  onBack,
}: {
  onNext: () => void;
  onBack: () => void;
}) {
  const [name, setName] = useState("");
  const [type, setType] = useState("");

  const types = [
    "Freelance / services",
    "Online store / e-commerce",
    "Trades & contracting",
    "Food / catering",
    "Something else",
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold">Tell us about your business</h1>
      <p className="mt-3 text-slate-600">
        This helps Tandem make smarter suggestions about which expenses are
        likely deductible.
      </p>

      <label className="mt-6 block text-sm font-medium">Business name</label>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="e.g. Maple Lane Woodworks"
        className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-2.5 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
      />

      <p className="mt-6 text-sm font-medium">What kind of business is it?</p>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {types.map((t) => (
          <button
            key={t}
            onClick={() => setType(t)}
            className={`rounded-xl border px-4 py-3 text-left text-sm ${
              type === t
                ? "border-brand-400 bg-brand-50 font-medium text-brand-700"
                : "border-slate-300 hover:bg-slate-50"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <StepNav onBack={onBack} onNext={onNext} />
    </div>
  );
}

function LearnTagging({
  onNext,
  onBack,
}: {
  onNext: () => void;
  onBack: () => void;
}) {
  return (
    <div>
      <h1 className="text-2xl font-bold">Now the important habit: tag it</h1>
      <p className="mt-3 text-slate-600">
        Here are a few real-looking transactions from that shared account. For
        each one, ask: <em>was this for the business or for me?</em> Try tagging
        a couple below — this is the daily habit that keeps your books clean.
      </p>

      <div className="mt-6">
        <TransactionTagger initial={sampleTransactions.slice(0, 5)} compact />
      </div>

      <div className="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
        Tip: when a receipt is mixed (groceries <em>and</em> a folding table for
        your booth), tag the part that&rsquo;s for the business. Splitting
        receipts is something Tandem will help automate later.
      </div>

      <StepNav onBack={onBack} onNext={onNext} nextLabel="I've got it" />
    </div>
  );
}

function TaxReady({ onBack }: { onBack: () => void }) {
  return (
    <div>
      <h1 className="text-2xl font-bold">You&rsquo;re set up for tax time</h1>
      <p className="mt-3 text-slate-600">
        Because you tag as you go, there&rsquo;s no year-end scramble. Tandem
        keeps a running total of your deductible business spending and watches
        for ways to save.
      </p>

      <div className="mt-6 space-y-3">
        <Insight
          emoji="💡"
          title="Year-end purchase nudge"
          body="It's June. If you'll need a new laptop or equipment for the business this year, buying before Dec 31 may let you deduct it on this year's taxes — worth planning for."
        />
        <Insight
          emoji="🧾"
          title="Separate, not commingled"
          body="Consider opening a dedicated business checking account. Tandem still works with one shared account, but a separate account makes everything cleaner — and protects you legally."
        />
        <Insight
          emoji="📊"
          title="Two sets of books, automatically"
          body="Every tag sorts spending into your personal and business picture, so both your personal and business taxes get easier."
        />
      </div>

      <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl bg-brand-50 p-6 text-center">
        <p className="font-medium">Ready to see it all together?</p>
        <Link
          href="/dashboard"
          className="rounded-xl bg-brand-500 px-6 py-3 font-medium text-white hover:bg-brand-600"
        >
          Open your dashboard
        </Link>
      </div>

      <StepNav onBack={onBack} />
    </div>
  );
}

function Insight({
  emoji,
  title,
  body,
}: {
  emoji: string;
  title: string;
  body: string;
}) {
  return (
    <div className="flex gap-3 rounded-xl border border-slate-200 p-4">
      <span className="text-xl">{emoji}</span>
      <div>
        <div className="font-medium">{title}</div>
        <p className="mt-1 text-sm text-slate-600">{body}</p>
      </div>
    </div>
  );
}
