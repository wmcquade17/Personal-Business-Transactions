import Link from "next/link";

const steps = [
  {
    title: "Connect your accounts",
    body: "Securely link the accounts you actually use — even if business and personal share one checking account. We'll walk you through it.",
  },
  {
    title: "Tag as you go",
    body: "Each transaction gets one question: business or personal? Tandem suggests an answer; you confirm in a tap. No spreadsheets.",
  },
  {
    title: "Stay ready for taxes",
    body: "See your deductible business spend add up in real time, and get nudges — like buying needed equipment before year-end.",
  },
];

const problems = [
  "One debit card pays for groceries and inventory.",
  "Receipts pile up and nobody remembers what was for the business.",
  "At tax time it's a frantic scramble to sort it all out.",
  "Real deductions get missed — which means overpaying.",
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-brand-50 to-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-20 text-center">
          <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-sm font-medium text-brand-700">
            For people just starting a business
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            Keep business and personal money{" "}
            <span className="text-brand-600">separate</span> — without the
            headache.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
            Tandem guides first-time business owners step by step: connect your
            accounts, tag each transaction as business or personal, and walk
            into tax season already organized.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/onboarding"
              className="rounded-xl bg-brand-500 px-6 py-3 font-medium text-white shadow-sm hover:bg-brand-600"
            >
              Start the guided setup
            </Link>
            <Link
              href="/dashboard"
              className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-medium text-slate-700 hover:bg-slate-50"
            >
              Try the tagging demo
            </Link>
          </div>
          <p className="mt-4 text-sm text-slate-500">
            No sign-up. Uses simulated data so you can explore safely.
          </p>
        </div>
      </section>

      {/* Problem */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold">Sound familiar?</h2>
            <p className="mt-3 text-slate-600">
              When everything runs through the same account, the line between
              &ldquo;the business&rdquo; and &ldquo;you&rdquo; disappears. That
              makes bookkeeping painful and taxes risky.
            </p>
            <ul className="mt-6 space-y-3">
              {problems.map((p) => (
                <li key={p} className="flex gap-3 text-slate-700">
                  <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-red-100 text-xs text-red-600">
                    !
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Tandem turns that into
            </p>
            <p className="mt-2 text-3xl font-bold text-brand-600">
              One clear question, one tap.
            </p>
            <p className="mt-3 text-slate-600">
              Business or personal? Confirm the suggestion and move on. By the
              end you have clean books and a running total of deductible spend.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center text-2xl font-bold">How Tandem works</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <div
                key={s.title}
                className="rounded-2xl border border-slate-200 p-6"
              >
                <div className="grid h-9 w-9 place-items-center rounded-lg bg-brand-500 font-semibold text-white">
                  {i + 1}
                </div>
                <h3 className="mt-4 font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{s.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/onboarding"
              className="rounded-xl bg-brand-500 px-6 py-3 font-medium text-white hover:bg-brand-600"
            >
              Walk me through it
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
