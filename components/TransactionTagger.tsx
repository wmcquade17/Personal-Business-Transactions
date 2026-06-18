"use client";

import { useMemo, useState } from "react";
import type { Transaction, TxCategory } from "@/lib/types";
import { summarize, formatCurrency, formatDate } from "@/lib/summary";

type Filter = "all" | "untagged" | "business" | "personal";

const filters: { key: Filter; label: string }[] = [
  { key: "untagged", label: "Needs review" },
  { key: "all", label: "All" },
  { key: "business", label: "Business" },
  { key: "personal", label: "Personal" },
];

export default function TransactionTagger({
  initial,
  compact = false,
}: {
  initial: Transaction[];
  /** Hide the summary/filters for the slimmed-down onboarding teaser. */
  compact?: boolean;
}) {
  const [txns, setTxns] = useState<Transaction[]>(initial);
  const [filter, setFilter] = useState<Filter>(compact ? "all" : "untagged");

  const summary = useMemo(() => summarize(txns), [txns]);

  function setCategory(id: string, category: TxCategory) {
    setTxns((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, category: t.category === category ? "untagged" : category }
          : t,
      ),
    );
  }

  function applySuggestions() {
    setTxns((prev) =>
      prev.map((t) =>
        t.category === "untagged" && t.suggested !== "untagged"
          ? { ...t, category: t.suggested }
          : t,
      ),
    );
  }

  const visible = txns.filter((t) =>
    filter === "all" ? true : t.category === filter,
  );

  return (
    <div>
      {!compact && (
        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <SummaryCard
            label="Tagged"
            value={`${summary.tagged} / ${summary.total}`}
            tone="neutral"
          />
          <SummaryCard
            label="Business spend"
            value={formatCurrency(summary.businessSpend)}
            tone="brand"
          />
          <SummaryCard
            label="Potential deductions"
            value={formatCurrency(summary.potentialDeductions)}
            tone="amber"
            hint="Business expenses that often reduce your taxes."
          />
        </div>
      )}

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        {!compact ? (
          <div className="flex flex-wrap gap-1">
            {filters.map((f) => {
              const count =
                f.key === "all"
                  ? txns.length
                  : txns.filter((t) => t.category === f.key).length;
              return (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
                    filter === f.key
                      ? "bg-ink text-white"
                      : "bg-white text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {f.label}
                  <span className="ml-1.5 opacity-60">{count}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <span />
        )}
        <button
          onClick={applySuggestions}
          className="rounded-lg border border-brand-300 bg-brand-50 px-3 py-1.5 text-sm font-medium text-brand-700 hover:bg-brand-100"
        >
          ✨ Accept all suggestions
        </button>
      </div>

      <ul className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {visible.length === 0 && (
          <li className="px-4 py-10 text-center text-sm text-slate-500">
            Nothing here — nice work. 🎉
          </li>
        )}
        {visible.map((tx) => (
          <li key={tx.id} className="px-4 py-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{tx.merchant}</span>
                  {tx.category === "untagged" &&
                    tx.suggested !== "untagged" && (
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500">
                        suggested: {tx.suggested}
                      </span>
                    )}
                </div>
                <div className="text-sm text-slate-500">
                  {formatDate(tx.date)} · {tx.description}
                </div>
                {tx.deductionHint && tx.category !== "personal" && (
                  <div className="mt-1 text-xs text-amber-700">
                    💡 {tx.deductionHint}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-4">
                <span
                  className={`tabular-nums font-medium ${
                    tx.amount < 0 ? "text-slate-900" : "text-brand-600"
                  }`}
                >
                  {tx.amount < 0 ? "" : "+"}
                  {formatCurrency(tx.amount)}
                </span>
                <div className="flex overflow-hidden rounded-lg border border-slate-300">
                  <TagButton
                    active={tx.category === "business"}
                    color="brand"
                    onClick={() => setCategory(tx.id, "business")}
                  >
                    Business
                  </TagButton>
                  <TagButton
                    active={tx.category === "personal"}
                    color="slate"
                    onClick={() => setCategory(tx.id, "personal")}
                  >
                    Personal
                  </TagButton>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TagButton({
  active,
  color,
  onClick,
  children,
}: {
  active: boolean;
  color: "brand" | "slate";
  onClick: () => void;
  children: React.ReactNode;
}) {
  const activeClass =
    color === "brand"
      ? "bg-brand-500 text-white"
      : "bg-slate-700 text-white";
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 text-sm font-medium transition ${
        active ? activeClass : "bg-white text-slate-600 hover:bg-slate-50"
      }`}
    >
      {children}
    </button>
  );
}

function SummaryCard({
  label,
  value,
  tone,
  hint,
}: {
  label: string;
  value: string;
  tone: "neutral" | "brand" | "amber";
  hint?: string;
}) {
  const tones = {
    neutral: "border-slate-200 bg-white",
    brand: "border-brand-200 bg-brand-50",
    amber: "border-amber-200 bg-amber-50",
  };
  return (
    <div className={`rounded-2xl border p-4 ${tones[tone]}`}>
      <div className="text-sm text-slate-500">{label}</div>
      <div className="mt-1 text-2xl font-bold tabular-nums">{value}</div>
      {hint && <div className="mt-1 text-xs text-slate-500">{hint}</div>}
    </div>
  );
}
