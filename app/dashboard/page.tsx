import Link from "next/link";
import TransactionTagger from "@/components/TransactionTagger";
import { getBankProvider } from "@/lib/bank";
import { formatCurrency } from "@/lib/summary";

// Server component: pulls data from the bank provider (mock today, Plaid
// later) and hands it to the interactive client tagger.
export default async function DashboardPage() {
  const bank = getBankProvider();
  const [accounts, transactions] = await Promise.all([
    bank.getAccounts(),
    bank.getTransactions(),
  ]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Your transactions</h1>
          <p className="mt-1 text-slate-600">
            One question per transaction: business or personal? Confirm the
            suggestion or change it.
          </p>
        </div>
        <Link
          href="/onboarding"
          className="text-sm font-medium text-brand-600 hover:underline"
        >
          ← Back to guided setup
        </Link>
      </div>

      <div className="mt-6 mb-8 flex flex-wrap gap-3">
        {accounts.map((a) => (
          <div
            key={a.id}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
          >
            <div className="font-medium">
              {a.name}{" "}
              <span className="text-slate-400">•••• {a.mask}</span>
            </div>
            <div className="text-slate-500">
              {a.institution} · {formatCurrency(a.balance)}
            </div>
          </div>
        ))}
        <div className="rounded-xl border border-dashed border-slate-300 px-4 py-3 text-sm text-slate-500">
          Connected via {bank.name}
        </div>
      </div>

      <TransactionTagger initial={transactions} />
    </div>
  );
}
